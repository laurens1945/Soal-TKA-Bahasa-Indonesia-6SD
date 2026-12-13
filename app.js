/**
 * Mesin Interaktif Worksheet TKA Bahasa Indonesia SD Kelas 6
 * Fitur: Mode Belajar (cek per soal), Mode Tryout (nilai akhir), Filter Modul,
 * Simpan Otomatis (localStorage), dan Evaluasi Detail per Modul.
 */

(function () {
  const STORAGE_KEY = 'tka_bindo_sd6_v1';
  const LETTERS = ['A', 'B', 'C', 'D'];
  const TYPE_LABELS = {
    mcq: { text: 'Pilihan Ganda', cls: '' },
    mcma: { text: 'Pilihan Ganda Kompleks', cls: 'type-mcma' },
    tf: { text: 'Benar / Salah (Kategori)', cls: 'type-tf' },
    match: { text: 'Menjodohkan', cls: 'type-match' }
  };

  let state = {
    mode: 'learn', // 'learn' | 'exam'
    filter: 'all', // 'all' | '1'..'5'
    studentName: '',
    studentClass: '',
    answers: {}, // { [qId]: number | number[] | { [rowIdx]: string } }
    checked: {}, // { [qId]: boolean }
    submittedAll: false
  };

  const els = {
    container: document.getElementById('worksheetContainer'),
    resultPanel: document.getElementById('resultPanel'),
    answeredCount: document.getElementById('answeredCount'),
    progressFill: document.getElementById('progressFill'),
    liveScoreBadge: document.getElementById('liveScoreBadge'),
    liveScoreVal: document.getElementById('liveScoreVal'),
    studentName: document.getElementById('studentName'),
    studentClass: document.getElementById('studentClass'),
    btnModeLearn: document.getElementById('btnModeLearn'),
    btnModeExam: document.getElementById('btnModeExam'),
    modulePills: document.getElementById('modulePills'),
    btnSubmitAll: document.getElementById('btnSubmitAll'),
    btnPrint: document.getElementById('btnPrint'),
    btnReset: document.getElementById('btnReset')
  };

  function getAllQuestions() {
    const list = [];
    window.TKA_DATA.modules.forEach((mod) => {
      mod.questions.forEach((q) => list.push({ ...q, moduleId: mod.id }));
    });
    return list;
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        state = { ...state, ...parsed };
      }
    } catch (e) {
      // Abaikan jika localStorage diblokir
    }
    els.studentName.value = state.studentName || '';
    els.studentClass.value = state.studentClass || '';
    updateModeButtons();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Abaikan
    }
  }

  function isQuestionAnswered(q) {
    const ans = state.answers[q.id];
    if (q.type === 'mcq') return typeof ans === 'number';
    if (q.type === 'mcma') return Array.isArray(ans) && ans.length === q.selectCount;
    if (q.type === 'tf') {
      if (!ans || typeof ans !== 'object') return false;
      return q.statements.every((_, idx) => Boolean(ans[idx]));
    }
    if (q.type === 'match') {
      if (!ans || typeof ans !== 'object') return false;
      return q.pairs.every((_, idx) => Boolean(ans[idx]));
    }
    return false;
  }

  function evaluateQuestion(q) {
    const ans = state.answers[q.id];
    if (!isQuestionAnswered(q)) return { correct: false, earned: 0 };

    if (q.type === 'mcq') {
      const ok = ans === q.correct;
      return { correct: ok, earned: ok ? q.points : 0 };
    }
    if (q.type === 'mcma') {
      const sortedAns = [...ans].sort((a, b) => a - b);
      const sortedKey = [...q.correct].sort((a, b) => a - b);
      const ok =
        sortedAns.length === sortedKey.length &&
        sortedAns.every((v, i) => v === sortedKey[i]);
      return { correct: ok, earned: ok ? q.points : 0 };
    }
    if (q.type === 'tf') {
      const ok = q.statements.every((st, idx) => ans[idx] === st.answer);
      return { correct: ok, earned: ok ? q.points : 0 };
    }
    if (q.type === 'match') {
      const ok = q.pairs.every((p, idx) => ans[idx] === p.answer);
      return { correct: ok, earned: ok ? q.points : 0 };
    }
    return { correct: false, earned: 0 };
  }

  function updateProgress() {
    const allQ = getAllQuestions();
    const answered = allQ.filter(isQuestionAnswered).length;
    els.answeredCount.textContent = answered;
    els.progressFill.style.width = `${Math.round((answered / allQ.length) * 100)}%`;

    const anyChecked = state.submittedAll || Object.keys(state.checked).length > 0;
    if (anyChecked) {
      let score = 0;
      allQ.forEach((q) => {
        if (state.submittedAll || state.checked[q.id]) {
          score += evaluateQuestion(q).earned;
        }
      });
      els.liveScoreVal.textContent = score;
      els.liveScoreBadge.classList.remove('hidden');
    } else {
      els.liveScoreBadge.classList.add('hidden');
    }
  }

  function updateModeButtons() {
    els.btnModeLearn.classList.toggle('active', state.mode === 'learn');
    els.btnModeExam.classList.toggle('active', state.mode === 'exam');
  }

  function renderResultPanel() {
    if (!state.submittedAll) {
      els.resultPanel.classList.add('hidden');
      els.resultPanel.innerHTML = '';
      return;
    }

    let totalScore = 0;
    let totalCorrect = 0;
    const modStats = window.TKA_DATA.modules.map((mod) => {
      let modCorrect = 0;
      let modScore = 0;
      const modMax = mod.questions.reduce((acc, q) => acc + q.points, 0);
      mod.questions.forEach((q) => {
        const res = evaluateQuestion(q);
        if (res.correct) {
          modCorrect++;
          totalCorrect++;
        }
        modScore += res.earned;
        totalScore += res.earned;
      });
      return { id: mod.id, title: mod.title, modCorrect, count: mod.questions.length, modScore, modMax };
    });

    let remark = 'Terus berlatih ya! Baca lagi kotak "Pahami Dulu!" di modul yang nilainya masih rendah.';
    if (totalScore >= 90) remark = 'Luar biasa! Pemahaman materi Bahasa Indonesia Kelas 6 kamu sudah sangat matang!';
    else if (totalScore >= 75) remark = 'Bagus sekali! Kamu sudah menguasai sebagian besar materi inti TKA Bahasa Indonesia.';
    else if (totalScore >= 60) remark = 'Cukup baik! Periksa kembali pembahasan pada soal yang masih keliru agar makin paham.';

    const studentInfo = state.studentName
      ? `${escapeHtml(state.studentName)}${state.studentClass ? ' (' + escapeHtml(state.studentClass) + ')' : ''}`
      : 'Peserta Latihan TKA';

    els.resultPanel.classList.remove('hidden');
    els.resultPanel.innerHTML = `
      <div class="result-top">
        <div>
          <span class="module-tag">Hasil Evaluasi Tryout</span>
          <h2>${studentInfo}</h2>
          <p style="color: var(--ink-muted); margin-top: 4px;">${remark}</p>
          <p style="font-size: 0.88rem; margin-top: 6px;">Benar: <strong>${totalCorrect}</strong> dari 25 soal</p>
        </div>
        <div class="score-circle">
          <div class="big-score">${totalScore}</div>
          <div class="sub-score">Skor Maks. 100</div>
        </div>
      </div>
      <div class="breakdown-grid">
        ${modStats
          .map(
            (m) => `
          <div class="breakdown-card">
            <span>Modul ${m.id}</span>
            <strong>${m.modCorrect}/${m.count} Benar (${m.modScore} poin)</strong>
            <span style="color: var(--ink-muted); font-size: 0.76rem;">${m.title}</span>
          </div>`
          )
          .join('')}
      </div>
    `;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderQuestionBody(q, showResult) {
    const ans = state.answers[q.id];

    if (q.type === 'mcq') {
      return `
        <div class="options-grid">
          ${q.options
            .map((opt, idx) => {
              const selected = ans === idx;
              let cls = 'option-btn';
              if (selected) cls += ' selected';
              if (showResult) {
                if (idx === q.correct) cls += ' opt-correct';
                else if (selected && idx !== q.correct) cls += ' opt-wrong';
              }
              return `
                <button type="button" class="${cls}" data-action="mcq" data-qid="${q.id}" data-idx="${idx}">
                  <span class="opt-key">${LETTERS[idx]}</span>
                  <span>${opt}</span>
                </button>`;
            })
            .join('')}
        </div>`;
    }

    if (q.type === 'mcma') {
      const selectedArr = Array.isArray(ans) ? ans : [];
      return `
        <p class="q-hint">Pilih tepat <strong>${q.selectCount} jawaban</strong> (${selectedArr.length}/${q.selectCount} dipilih).</p>
        <div class="options-grid">
          ${q.options
            .map((opt, idx) => {
              const selected = selectedArr.includes(idx);
              const isKey = q.correct.includes(idx);
              let cls = 'option-btn';
              if (selected) cls += ' selected';
              if (showResult) {
                if (isKey) cls += ' opt-correct';
                else if (selected && !isKey) cls += ' opt-wrong';
              }
              return `
                <button type="button" class="${cls}" data-action="mcma" data-qid="${q.id}" data-idx="${idx}">
                  <span class="opt-key">${selected ? '✓' : LETTERS[idx]}</span>
                  <span>${opt}</span>
                </button>`;
            })
            .join('')}
        </div>`;
    }

    if (q.type === 'tf') {
      const ansObj = ans && typeof ans === 'object' ? ans : {};
      return `
        <div class="tf-list">
          ${q.statements
            .map((st, idx) => {
              const chosen = ansObj[idx] || '';
              let rowCls = 'tf-row';
              if (showResult) {
                rowCls += chosen === st.answer ? ' row-correct' : ' row-wrong';
              }
              return `
                <div class="${rowCls}">
                  <div class="tf-statement">${st.text}</div>
                  <div class="tf-buttons">
                    ${q.labels
                      .map((lbl) => {
                        const isSel = chosen === lbl;
                        return `
                          <button type="button" class="tf-choice ${isSel ? 'selected' : ''}"
                            data-action="tf" data-qid="${q.id}" data-row="${idx}" data-val="${lbl}">
                            ${lbl}
                          </button>`;
                      })
                      .join('')}
                  </div>
                </div>`;
            })
            .join('')}
        </div>`;
    }

    if (q.type === 'match') {
      const ansObj = ans && typeof ans === 'object' ? ans : {};
      return `
        <div class="match-list">
          ${q.pairs
            .map((pair, idx) => {
              const chosen = ansObj[idx] || '';
              let rowCls = 'match-row';
              if (showResult) {
                rowCls += chosen === pair.answer ? ' row-correct' : ' row-wrong';
              }
              return `
                <div class="${rowCls}">
                  <div class="match-left">${pair.left}</div>
                  <div class="match-arrow">→</div>
                  <div>
                    <select class="match-select" data-action="match" data-qid="${q.id}" data-row="${idx}" aria-label="Pilih pasangan untuk ${pair.left}">
                      <option value="">-- Pilih pasangan yang sesuai --</option>
                      ${q.choices
                        .map(
                          (ch) =>
                            `<option value="${ch.key}" ${chosen === ch.key ? 'selected' : ''}>${ch.key}. ${ch.text}</option>`
                        )
                        .join('')}
                    </select>
                  </div>
                </div>`;
            })
            .join('')}
        </div>`;
    }
    return '';
  }

  function renderWorksheet() {
    const html = window.TKA_DATA.modules
      .filter((mod) => state.filter === 'all' || String(mod.id) === String(state.filter))
      .map((mod) => {
        const questionsHtml = mod.questions
          .map((q) => {
            const showResult = state.submittedAll || (state.mode === 'learn' && Boolean(state.checked[q.id]));
            const evalRes = showResult ? evaluateQuestion(q) : null;
            const cardState = showResult ? (evalRes.correct ? 'state-correct' : 'state-wrong') : '';
            const typeInfo = TYPE_LABELS[q.type];

            const stimulusHtml = q.stimulus
              ? `<div class="stimulus-box">
                  ${q.stimulusLabel ? `<span class="stimulus-label">${q.stimulusLabel}</span>` : ''}
                  <div>${q.stimulus}</div>
                </div>`
              : '';

            const checkBtnHtml =
              state.mode === 'learn' && !state.submittedAll
                ? `<div class="q-footer no-print">
                    <button type="button" class="btn-check-one" data-action="check-one" data-qid="${q.id}">
                      ${state.checked[q.id] ? 'Periksa Ulang' : 'Cek Jawaban'}
                    </button>
                  </div>`
                : '';

            const feedbackHtml = showResult
              ? `<div class="feedback-box ${evalRes.correct ? 'fb-correct' : 'fb-wrong'}">
                  <div class="feedback-title">
                    ${evalRes.correct ? '✓ Benar! (+' + q.points + ' poin)' : '✕ Belum tepat (0 poin)'}
                  </div>
                  <div><strong>Pembahasan:</strong> ${q.explanation}</div>
                </div>`
              : '';

            return `
              <article class="question-card ${cardState}" id="q-${q.id}">
                <div class="q-meta">
                  <div class="q-meta-left">
                    <span class="q-num">Soal ${q.id}</span>
                    <span class="q-type-badge ${typeInfo.cls}">${typeInfo.text}</span>
                    <span class="q-level">Level: ${q.level}</span>
                  </div>
                  <span class="q-points">${q.points} poin</span>
                </div>
                ${stimulusHtml}
                <div class="q-prompt">${q.prompt}</div>
                ${renderQuestionBody(q, showResult)}
                ${checkBtnHtml}
                ${feedbackHtml}
              </article>`;
          })
          .join('');

        return `
          <section class="module-section" data-module="${mod.id}">
            <div class="module-header">
              <div class="module-image-wrap">
                <img src="${mod.image}" alt="${mod.imageAlt}" loading="lazy">
              </div>
              <div class="module-info">
                <span class="module-tag">${mod.badge}</span>
                <h2>${mod.title}</h2>
                <div class="concept-box">
                  <div class="concept-box-title">Pahami Dulu! (Ringkasan Materi)</div>
                  <ul class="concept-list">
                    ${mod.concepts.map((c) => `<li>${c}</li>`).join('')}
                  </ul>
                </div>
              </div>
            </div>
            ${questionsHtml}
          </section>`;
      })
      .join('');

    els.container.innerHTML = html;
    updateProgress();
    renderResultPanel();
  }

  // Event Delegation untuk semua interaksi soal
  els.container.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const qid = Number(btn.dataset.qid);

    if (action === 'mcq') {
      state.answers[qid] = Number(btn.dataset.idx);
      if (state.mode === 'learn') delete state.checked[qid];
      saveState();
      renderWorksheet();
    } else if (action === 'mcma') {
      const idx = Number(btn.dataset.idx);
      const q = getAllQuestions().find((item) => item.id === qid);
      let arr = Array.isArray(state.answers[qid]) ? [...state.answers[qid]] : [];
      if (arr.includes(idx)) {
        arr = arr.filter((v) => v !== idx);
      } else if (arr.length < q.selectCount) {
        arr.push(idx);
      } else {
        // Ganti pilihan paling lama agar nyaman dipakai siswa
        arr.shift();
        arr.push(idx);
      }
      state.answers[qid] = arr;
      if (state.mode === 'learn') delete state.checked[qid];
      saveState();
      renderWorksheet();
    } else if (action === 'tf') {
      const row = Number(btn.dataset.row);
      const val = btn.dataset.val;
      if (!state.answers[qid] || typeof state.answers[qid] !== 'object') {
        state.answers[qid] = {};
      }
      state.answers[qid][row] = val;
      if (state.mode === 'learn') delete state.checked[qid];
      saveState();
      renderWorksheet();
    } else if (action === 'check-one') {
      const q = getAllQuestions().find((item) => item.id === qid);
      if (!isQuestionAnswered(q)) {
        alert('Lengkapi dulu jawabanmu pada Soal ' + qid + ' sebelum memeriksa!');
        return;
      }
      state.checked[qid] = true;
      saveState();
      renderWorksheet();
    }
  });

  els.container.addEventListener('change', (e) => {
    const sel = e.target.closest('select[data-action="match"]');
    if (!sel) return;
    const qid = Number(sel.dataset.qid);
    const row = Number(sel.dataset.row);
    if (!state.answers[qid] || typeof state.answers[qid] !== 'object') {
      state.answers[qid] = {};
    }
    state.answers[qid][row] = sel.value;
    if (state.mode === 'learn') delete state.checked[qid];
    saveState();
    renderWorksheet();
  });

  // Navigasi filter modul
  els.modulePills.addEventListener('click', (e) => {
    const pill = e.target.closest('button[data-filter]');
    if (!pill) return;
    state.filter = pill.dataset.filter;
    els.modulePills.querySelectorAll('.pill').forEach((p) => {
      p.classList.toggle('active', p === pill);
    });
    saveState();
    renderWorksheet();
    window.scrollTo({ top: 180, behavior: 'smooth' });
  });

  // Switch Mode Belajar vs Mode Tryout
  function setMode(mode) {
    state.mode = mode;
    updateModeButtons();
    saveState();
    renderWorksheet();
  }
  els.btnModeLearn.addEventListener('click', () => setMode('learn'));
  els.btnModeExam.addEventListener('click', () => setMode('exam'));

  // Identitas siswa
  els.studentName.addEventListener('input', (e) => {
    state.studentName = e.target.value;
    saveState();
  });
  els.studentClass.addEventListener('input', (e) => {
    state.studentClass = e.target.value;
    saveState();
  });

  // Submit semua soal & hitung nilai
  els.btnSubmitAll.addEventListener('click', () => {
    const allQ = getAllQuestions();
    const unanswered = allQ.filter((q) => !isQuestionAnswered(q)).length;
    if (unanswered > 0) {
      const ok = confirm(
        `Masih ada ${unanswered} soal yang belum lengkap dijawab. Tetap periksa semua dan hitung nilai sekarang?`
      );
      if (!ok) return;
    }
    state.submittedAll = true;
    state.filter = 'all';
    els.modulePills.querySelectorAll('.pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.filter === 'all');
    });
    saveState();
    renderWorksheet();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Print / PDF
  els.btnPrint.addEventListener('click', () => {
    window.print();
  });

  // Reset
  els.btnReset.addEventListener('click', () => {
    if (!confirm('Hapus semua jawaban dan mulai ulang dari awal?')) return;
    state.answers = {};
    state.checked = {};
    state.submittedAll = false;
    saveState();
    renderWorksheet();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Init
  loadState();
  renderWorksheet();
})();
