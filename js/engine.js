/* ==========================================================================
   Analog Electronics Precision Lab · Quiz Engine, Persistence & Grading
   ========================================================================== */
(function () {
  const STORE_KEY = 'analog-review-v1';

  const defaultState = () => ({
    records: {},      // { [qid]: { attempts, correct, lastCorrect, lastAnswer, lastTime } }
    bookmarks: {},    // { [qid]: true }
    wrongBook: {},    // { [qid]: true }
    streak: 0,
    bestStreak: 0,
    examHistory: [],  // [{ date, score, total, durationSec, byChapter }]
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      if (!parsed || typeof parsed !== 'object') return base;
      return {
        records: parsed.records && typeof parsed.records === 'object' ? parsed.records : {},
        bookmarks: parsed.bookmarks && typeof parsed.bookmarks === 'object' ? parsed.bookmarks : {},
        wrongBook: parsed.wrongBook && typeof parsed.wrongBook === 'object' ? parsed.wrongBook : {},
        streak: Number.isFinite(parsed.streak) ? parsed.streak : 0,
        bestStreak: Number.isFinite(parsed.bestStreak) ? parsed.bestStreak : 0,
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      };
    } catch {
      return defaultState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {}
  }

  /* ---------- Smart Answer Normalizer & Grader ---------- */
  function normalizeText(str) {
    return String(str || '')
      .trim()
      .toLowerCase()
      .replace(/[−–—－]/g, '-')
      .replace(/[＋]/g, '+')
      .replace(/[．。]/g, '.')
      .replace(/[μµ]/g, 'u')
      .replace(/ω|Ω|ohm/gi, 'ohm')
      .replace(/\s+/g, '');
  }

  function parseNumericWithUnit(str) {
    const cleaned = String(str || '')
      .trim()
      .replace(/[−–—－]/g, '-')
      .replace(/[＋]/g, '+')
      .replace(/[×xX]\s*10\s*\^?\s*/g, 'e')
      .replace(/[μµ]/g, 'u')
      .replace(/ω|Ω|ohm/gi, 'ohm')
      .replace(/,/g, '')
      .replace(/\s+/g, '');
    // Reject bare 10^k (handled cleanly below) or parse leading numeric expression
    const powOnly = cleaned.match(/^([+-]?)10\^([+-]?\d+(?:\.\d+)?)([a-zA-Z%°℃]*)$/);
    if (powOnly) {
      const val = (powOnly[1] === '-' ? -1 : 1) * Math.pow(10, parseFloat(powOnly[2]));
      return Number.isFinite(val) ? { val, unit: powOnly[3] } : null;
    }
    const m = cleaned.match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)([a-zA-Z%°℃]*)$/i);
    if (!m) return null;
    const val = parseFloat(m[1]);
    return Number.isFinite(val) ? { val, unit: m[2] } : null;
  }

  function unitToScale(unitStr) {
    const u = String(unitStr || '').trim().replace(/[μµ]/g, 'u').replace(/ω|Ω|ohm/gi, 'ohm');
    if (!u) return null;
    // Match SI prefix + base unit (case-sensitive for M vs m)
    const map = [
      ['GOhm', ['ohm', 1e9]], ['Gohm', ['ohm', 1e9]],
      ['MOhm', ['ohm', 1e6]], ['Mohm', ['ohm', 1e6]],
      ['kOhm', ['ohm', 1e3]], ['kohm', ['ohm', 1e3]],
      ['ohm', ['ohm', 1]],
      ['MA', ['A', 1e6]], ['kA', ['A', 1e3]], ['mA', ['A', 1e-3]], ['uA', ['A', 1e-6]], ['nA', ['A', 1e-9]], ['A', ['A', 1]],
      ['MV', ['V', 1e6]], ['kV', ['V', 1e3]], ['mV', ['V', 1e-3]], ['uV', ['V', 1e-6]], ['V', ['V', 1]],
      ['GHz', ['Hz', 1e9]], ['MHz', ['Hz', 1e6]], ['kHz', ['Hz', 1e3]], ['Hz', ['Hz', 1]],
      ['ms', ['s', 1e-3]], ['us', ['s', 1e-6]], ['ns', ['s', 1e-9]], ['s', ['s', 1]],
      ['mF', ['F', 1e-3]], ['uF', ['F', 1e-6]], ['nF', ['F', 1e-9]], ['pF', ['F', 1e-12]], ['F', ['F', 1]],
      ['mS', ['S', 1e-3]], ['uS', ['S', 1e-6]], ['S', ['S', 1]],
      ['dB', ['dB', 1]], ['%', ['%', 1]],
    ];
    for (const [key, res] of map) {
      if (u === key || u.toLowerCase() === key.toLowerCase() && !['m','M'].includes(key[0])) {
        return { base: res[0], scale: res[1] };
      }
    }
    return null;
  }

  function gradeQuestion(q, userAnswer) {
    if (q.type === 'single') {
      return Number(userAnswer) === Number(q.answer);
    }
    if (q.type === 'judge') {
      return Boolean(userAnswer) === Boolean(q.answer);
    }
    if (q.type === 'multi') {
      if (!Array.isArray(userAnswer)) return false;
      const a = [...new Set(userAnswer.map(Number))].sort((x, y) => x - y);
      const b = [...new Set((q.answer || []).map(Number))].sort((x, y) => x - y);
      return a.length === b.length && a.every((v, i) => v === b[i]);
    }
    if (q.type === 'fill') {
      const raw = String(userAnswer || '').trim();
      if (!raw) return false;
      const ans = q.answer || {};
      const normUser = normalizeText(raw);

      // 1. Check aliases exact normalized match
      const aliases = Array.isArray(ans.aliases) ? ans.aliases.slice() : [];
      if (ans.display) aliases.push(ans.display);
      for (const al of aliases) {
        if (normalizeText(al) === normUser) return true;
      }

      // 2. Numeric match with tolerance (auto-converts matching SI unit prefixes; rejects mismatched units)
      if (typeof ans.numValue === 'number' && Number.isFinite(ans.numValue)) {
        const parsed = parseNumericWithUnit(raw);
        if (parsed !== null) {
          let userNum = parsed.val;
          if (parsed.unit && ans.unit) {
            const uMeta = unitToScale(parsed.unit);
            const aMeta = unitToScale(ans.unit);
            if (uMeta && aMeta) {
              if (uMeta.base !== aMeta.base) return false;
              userNum = parsed.val * (uMeta.scale / aMeta.scale);
            }
          }
          const tol = typeof ans.tolerance === 'number'
            ? ans.tolerance
            : Math.max(Math.abs(ans.numValue) * 0.035, 0.05);
          if (Math.abs(userNum - ans.numValue) <= tol) return true;
        }
      }
      return false;
    }
    return false;
  }

  function formatCorrectAnswer(q) {
    const letters = 'ABCDEFGH';
    if (q.type === 'single') {
      const idx = Number(q.answer);
      const opt = (q.options && q.options[idx]) || '';
      return `${letters[idx] || idx}. ${opt}`;
    }
    if (q.type === 'multi') {
      const arr = (q.answer || []).map(Number).sort((a, b) => a - b);
      return arr.map(i => letters[i] || i).join('、');
    }
    if (q.type === 'judge') {
      return q.answer ? '正确（√）' : '错误（×）';
    }
    if (q.type === 'fill') {
      return (q.answer && q.answer.display) || String(q.answer || '');
    }
    return '';
  }

  /* ---------- Analytics & Adaptive Priority ---------- */
  function computeStats(state, questions, coreProblems) {
    const total = questions.length;
    let attempted = 0;
    let correct = 0;
    let wrongCount = 0;
    const byChapter = {};

    for (let c = 1; c <= 7; c++) {
      byChapter[c] = { total: 0, attempted: 0, correct: 0, wrong: 0 };
    }

    for (const q of questions) {
      const ch = byChapter[q.chapter] || (byChapter[q.chapter] = { total: 0, attempted: 0, correct: 0, wrong: 0 });
      ch.total++;
      const rec = state.records[q.id];
      if (rec && rec.attempts > 0) {
        attempted++;
        ch.attempted++;
        if (rec.lastCorrect) {
          correct++;
          ch.correct++;
        }
      }
      if (state.wrongBook[q.id]) {
        wrongCount++;
        ch.wrong++;
      }
    }

    // Core problem mastery: a core problem is "mastered" if >=60% of its linked questions were last answered correctly
    let masteredCores = 0;
    const coreProgress = {};
    for (const cp of coreProblems) {
      const linked = questions.filter(q => q.sourceId === cp.id);
      const doneCorrect = linked.filter(q => state.records[q.id] && state.records[q.id].lastCorrect).length;
      const pct = linked.length ? Math.round((doneCorrect / linked.length) * 100) : 0;
      coreProgress[cp.id] = { total: linked.length, correct: doneCorrect, pct };
      if (linked.length > 0 && doneCorrect >= Math.ceil(linked.length * 0.6)) {
        masteredCores++;
      }
    }

    const accuracy = attempted ? Math.round((correct / attempted) * 100) : 0;
    return {
      total,
      attempted,
      correct,
      accuracy,
      wrongCount,
      bookmarkCount: Object.keys(state.bookmarks).length,
      masteredCores,
      totalCores: coreProblems.length,
      byChapter,
      coreProgress,
    };
  }

  function recordAttempt(state, q, userAnswer, isCorrect) {
    const prev = state.records[q.id] || { attempts: 0, correct: 0, lastCorrect: false };
    state.records[q.id] = {
      attempts: prev.attempts + 1,
      correct: prev.correct + (isCorrect ? 1 : 0),
      lastCorrect: isCorrect,
      lastAnswer: userAnswer,
      lastTime: Date.now(),
    };
    if (isCorrect) {
      state.streak = (state.streak || 0) + 1;
      state.bestStreak = Math.max(state.bestStreak || 0, state.streak);
    } else {
      state.streak = 0;
      state.wrongBook[q.id] = true;
    }
    saveState(state);
    return state;
  }

  /* ---------- Weighted Smart Sprint / Exam Generator ---------- */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildWeaknessSprint(state, questions, limit = 25) {
    // Prioritize: wrongBook > never attempted > low accuracy > oldest reviewed
    const scored = questions.map(q => {
      const rec = state.records[q.id];
      let priority = 0;
      if (state.wrongBook[q.id]) priority += 100;
      if (!rec || rec.attempts === 0) priority += 60;
      else if (!rec.lastCorrect) priority += 80;
      else priority += Math.max(0, 30 - rec.correct * 10);
      priority += (q.difficulty || 1) * 3 + Math.random() * 12;
      return { q, priority };
    });
    scored.sort((a, b) => b.priority - a.priority);
    return scored.slice(0, limit).map(x => x.q);
  }

  function generateExamPaper(questions, totalCount = 30, chaptersSelected = [1, 2, 3, 4, 5, 6, 7], homeworkOnly = false) {
    const pool = questions.filter(q => chaptersSelected.includes(q.chapter) && (!homeworkOnly || q.isHomeworkCore !== false));
    if (pool.length <= totalCount) return shuffle(pool);

    // Weighted selection: ~75% homework core (主), ~25% textbook supplements (辅) when both exist
    const hwPool = pool.filter(q => q.isHomeworkCore !== false);
    const suppPool = pool.filter(q => q.isHomeworkCore === false);
    const targetSupp = (!homeworkOnly && suppPool.length > 0) ? Math.min(suppPool.length, Math.round(totalCount * 0.25)) : 0;
    const targetHw = totalCount - targetSupp;

    function pickBalanced(subPool, count) {
      if (subPool.length <= count) return shuffle(subPool);
      const byCh = {};
      chaptersSelected.forEach(c => { byCh[c] = shuffle(subPool.filter(q => q.chapter === c)); });
      const res = [];
      const used = new Set();
      const perChBase = Math.max(1, Math.floor(count / chaptersSelected.length));
      for (const c of shuffle(chaptersSelected)) {
        const list = byCh[c] || [];
        const singles = list.filter(q => q.type === 'single');
        const fills = list.filter(q => q.type === 'fill');
        const multis = list.filter(q => q.type === 'multi');
        const judges = list.filter(q => q.type === 'judge');
        const interleaved = [];
        const maxLen = Math.max(singles.length, fills.length, multis.length, judges.length);
        for (let i = 0; i < maxLen; i++) {
          if (singles[i]) interleaved.push(singles[i]);
          if (fills[i]) interleaved.push(fills[i]);
          if (judges[i]) interleaved.push(judges[i]);
          if (multis[i]) interleaved.push(multis[i]);
        }
        for (const q of interleaved.slice(0, perChBase)) {
          if (!used.has(q.id) && res.length < count) {
            res.push(q);
            used.add(q.id);
          }
        }
      }
      for (const q of shuffle(subPool)) {
        if (res.length >= count) break;
        if (!used.has(q.id)) {
          res.push(q);
          used.add(q.id);
        }
      }
      return res;
    }

    const picked = pickBalanced(hwPool, targetHw).concat(pickBalanced(suppPool, targetSupp));

    // Order nicely: single -> judge -> multi -> fill (like real final exam!)
    const typeRank = { single: 1, judge: 2, multi: 3, fill: 4 };
    picked.sort((a, b) => (typeRank[a.type] || 9) - (typeRank[b.type] || 9) || a.chapter - b.chapter);
    return picked;
  }

  window.AnalogEngine = {
    loadState,
    saveState,
    defaultState,
    gradeQuestion,
    formatCorrectAnswer,
    computeStats,
    recordAttempt,
    buildWeaknessSprint,
    generateExamPaper,
    shuffle,
  };
})();
