/**
 * GuruStudy Web: Subject-Wise 20-Question Mock Tests & Universal Mock Test Hub (100 Tests x 50 Questions)
 */
(function () {
  const UNIVERSAL_SCORES_KEY = 'gurustudy_universal_mock_scores';

  function getAllBankMcqs() {
    const pool = [];
    const subjects = (window.NCERT_CLASS10_DATA && Array.isArray(window.NCERT_CLASS10_DATA))
      ? window.NCERT_CLASS10_DATA
      : [];
    subjects.forEach((subj) => {
      (subj.books || []).forEach((book) => {
        (book.chapters || []).forEach((ch) => {
          (ch.mcqs || []).forEach((m) => {
            pool.push({
              subject: subj.name || 'Class 10',
              chapter: ch.title || 'NCERT',
              question: m.question,
              options: m.options || ['Option A', 'Option B', 'Option C', 'Option D'],
              correctIndex: Number(m.correctIndex || 0),
              explanation: m.explanation || 'Verified NCERT Class 10 concept.'
            });
          });
        });
      });
    });

    // Fallback questions if NCERT data hasn't loaded yet
    if (pool.length === 0) {
      const defaults = [
        ['Mathematics', 'Real Numbers', 'The HCF of 96 and 404 is:', ['4', '8', '12', '16'], 0],
        ['Science', 'Electricity', 'SI unit of electric resistance is:', ['Ohm', 'Volt', 'Ampere', 'Watt'], 0],
        ['Social Science', 'Nationalism in Europe', 'Who hosted the Congress of Vienna in 1815?', ['Duke Metternich', 'Giuseppe Mazzini', 'Otto von Bismarck', 'Napoleon'], 0],
        ['English', 'A Letter to God', 'Lencho hoped for a downpour because:', ['His crops needed rain', 'He wanted a holiday', 'The river was dry', 'He liked storms'], 0],
        ['Hindi', 'Surdas Ke Pad', 'सूरदास के पदों की भाषा क्या है?', ['ब्रजभाषा', 'अवधी', 'खड़ी बोली', 'मैथिली'], 0],
        ['AI (417)', 'AI Project Cycle', 'Which stage comes first in the AI Project Cycle?', ['Problem Scoping', 'Modelling', 'Evaluation', 'Deployment'], 0]
      ];
      defaults.forEach(([s, c, q, opts, ans]) => {
        pool.push({ subject: s, chapter: c, question: q, options: opts, correctIndex: ans, explanation: 'CBSE Class 10 NCERT Verified.' });
      });
    }
    return pool;
  }

  function seededShuffle(arr, seed) {
    const copy = arr.slice();
    let s = seed;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) % 4294967296;
      const j = s % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function generateQuestions(count, subjectFilter, seed) {
    const bank = getAllBankMcqs();
    const filtered = subjectFilter && subjectFilter !== 'Universal'
      ? bank.filter((q) => q.subject.toLowerCase().includes(subjectFilter.toLowerCase()))
      : bank;
    const base = filtered.length > 0 ? filtered : bank;
    const shuffled = seededShuffle(base, seed);
    const out = [];
    for (let i = 0; i < count; i++) {
      const item = shuffled[i % shuffled.length];
      out.push({
        ...item,
        question: i >= shuffled.length ? `${item.question} (Set #${Math.floor(i / shuffled.length) + 1})` : item.question
      });
    }
    return out;
  }

  function openExamRunner(title, questions, testKey) {
    let idx = 0;
    let score = 0;
    const modal = document.createElement('div');
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.92);z-index:10000;display:flex;align-items:center;justify-content:center;padding:14px;overflow-y:auto;';

    function renderQuestion() {
      if (idx >= questions.length) {
        const pct = Math.round((score / questions.length) * 100);
        if (testKey) {
          const saved = JSON.parse(localStorage.getItem(UNIVERSAL_SCORES_KEY) || '{}');
          saved[testKey] = { score, total: questions.length, pct };
          localStorage.setItem(UNIVERSAL_SCORES_KEY, JSON.stringify(saved));
        }
        modal.innerHTML = `
          <div style="background:#0F172A;border:1px solid #334155;border-radius:16px;padding:22px;max-width:460px;width:100%;color:#F8FAFC;text-align:center;font-family:Plus Jakarta Sans,system-ui,sans-serif;">
            <div style="font-size:2.2rem;">🏆</div>
            <h3 style="margin:8px 0;">${title} Completed!</h3>
            <p style="font-size:1.3rem;font-weight:800;color:#34D399;">Score: ${score} / ${questions.length} (${pct}%)</p>
            <button id="gs-mock-close" style="margin-top:14px;background:#2563EB;color:#fff;border:none;border-radius:10px;padding:10px 20px;font-weight:700;cursor:pointer;">Done</button>
          </div>
        `;
        modal.querySelector('#gs-mock-close').addEventListener('click', () => modal.remove());
        return;
      }

      const q = questions[idx];
      modal.innerHTML = `
        <div style="background:#0F172A;border:1px solid #334155;border-radius:16px;padding:18px;max-width:520px;width:100%;color:#F8FAFC;font-family:Plus Jakarta Sans,system-ui,sans-serif;max-height:90dvh;overflow-y:auto;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span style="font-size:12px;font-weight:700;color:#93C5FD;">${title} • Q${idx + 1}/${questions.length}</span>
            <button id="gs-mock-exit" style="background:#1E293B;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer;">✕</button>
          </div>
          <div style="font-size:11px;color:#34D399;margin-bottom:6px;">${q.subject} • ${q.chapter}</div>
          <div style="font-size:15px;font-weight:700;margin-bottom:14px;line-height:1.4;">${q.question}</div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${q.options.map((opt, oi) => `
              <button class="gs-opt-btn" data-idx="${oi}" style="text-align:left;background:#1E293B;color:#F8FAFC;border:1px solid #334155;border-radius:10px;padding:10px 12px;cursor:pointer;font-size:13.5px;">${String.fromCharCode(65 + oi)}. ${opt}</button>
            `).join('')}
          </div>
        </div>
      `;

      modal.querySelector('#gs-mock-exit').addEventListener('click', () => modal.remove());
      modal.querySelectorAll('.gs-opt-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (Number(btn.getAttribute('data-idx')) === q.correctIndex) score++;
          idx++;
          renderQuestion();
        });
      });
    }

    document.body.appendChild(modal);
    renderQuestion();
  }

  function openUniversalHub() {
    const saved = JSON.parse(localStorage.getItem(UNIVERSAL_SCORES_KEY) || '{}');
    const modal = document.createElement('div');
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.92);z-index:9999;display:flex;align-items:center;justify-content:center;padding:14px;';
    const cards = Array.from({ length: 100 }, (_, i) => {
      const n = i + 1;
      const rec = saved['u_' + n];
      return `
        <div style="background:#1E293B;border:1px solid #334155;border-radius:12px;padding:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <div style="min-width:0;">
            <div style="font-weight:700;font-size:13.5px;color:#fff;">Universal Mock Test #${n}</div>
            <div style="font-size:11px;color:#94A3B8;">50 Combined Questions (All Subjects)</div>
            ${rec ? `<div style="font-size:11px;color:#34D399;margin-top:2px;">✓ Score: ${rec.score}/50 (${rec.pct}%)</div>` : ''}
          </div>
          <button class="gs-start-uni" data-num="${n}" style="background:#10B981;color:#fff;border:none;border-radius:8px;padding:8px 12px;font-weight:700;font-size:12px;cursor:pointer;white-space:nowrap;">Start 50Q</button>
        </div>
      `;
    }).join('');

    modal.innerHTML = `
      <div style="background:#0F172A;border:1px solid #334155;border-radius:16px;padding:18px;max-width:560px;width:100%;max-height:88dvh;display:flex;flex-direction:column;color:#F8FAFC;font-family:Plus Jakarta Sans,system-ui,sans-serif;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <div>
            <div style="font-weight:800;font-size:16px;">🌐 Universal Mock Tests (100 Tests)</div>
            <div style="font-size:11.5px;color:#93C5FD;">Each test has 50 combined questions across all subjects</div>
          </div>
          <button id="gs-uni-close" style="background:#1E293B;color:#fff;border:none;border-radius:8px;padding:6px 10px;cursor:pointer;">✕</button>
        </div>
        <div style="overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding-right:4px;">
          ${cards}
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.querySelector('#gs-uni-close').addEventListener('click', () => modal.remove());
    modal.querySelectorAll('.gs-start-uni').forEach((b) => {
      b.addEventListener('click', () => {
        const num = Number(b.getAttribute('data-num'));
        modal.remove();
        openExamRunner(`Universal Mock #${num}`, generateQuestions(50, 'Universal', num * 7919), 'u_' + num);
      });
    });
  }

  function injectMockControls() {
    const examTab = document.getElementById('tab-exam') || document.getElementById('tab-practice');
    if (!examTab || document.getElementById('gs-subject-universal-hub')) return;

    const panel = document.createElement('div');
    panel.id = 'gs-subject-universal-hub';
    panel.className = 'glass-card';
    panel.style.cssText = 'padding:16px;margin-bottom:16px;border:1px solid rgba(59,130,246,0.35);';
    panel.innerHTML = `
      <div style="font-weight:800;font-size:1rem;color:#fff;margin-bottom:6px;">📝 20-Question Subject Mocks &amp; Universal 100-Test Series</div>
      <p style="font-size:0.78rem;color:#94A3B8;margin-bottom:12px;">Pick a subject for a 20-question mock test, or enter the Universal Mock Hub (100 tests × 50 combined questions).</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <button class="btn-secondary gs-subj-20" data-subj="Mathematics" style="font-size:12px;padding:7px 11px;">🧮 Maths (20Q)</button>
        <button class="btn-secondary gs-subj-20" data-subj="Science" style="font-size:12px;padding:7px 11px;">🔬 Science (20Q)</button>
        <button class="btn-secondary gs-subj-20" data-subj="Social" style="font-size:12px;padding:7px 11px;">🌍 SST (20Q)</button>
        <button class="btn-secondary gs-subj-20" data-subj="English" style="font-size:12px;padding:7px 11px;">📖 English (20Q)</button>
        <button class="btn-secondary gs-subj-20" data-subj="Hindi" style="font-size:12px;padding:7px 11px;">🇮🇳 Hindi (20Q)</button>
        <button class="btn-secondary gs-subj-20" data-subj="AI" style="font-size:12px;padding:7px 11px;">🤖 AI 417 (20Q)</button>
      </div>
      <button id="btn-open-universal-mock-hub" class="btn-primary" style="width:100%;justify-content:center;padding:11px;font-weight:800;">
        🌐 Universal Mock Test (100 Tests × 50 Combined Qs) →
      </button>
    `;

    examTab.insertBefore(panel, examTab.firstChild);

    panel.querySelectorAll('.gs-subj-20').forEach((btn) => {
      btn.addEventListener('click', () => {
        const subj = btn.getAttribute('data-subj');
        openExamRunner(`${subj} 20-Q Mock`, generateQuestions(20, subj, Date.now()), null);
      });
    });

    panel.querySelector('#btn-open-universal-mock-hub').addEventListener('click', openUniversalHub);
  }

  window.addEventListener('load', () => {
    setTimeout(injectMockControls, 600);
  });
})();
