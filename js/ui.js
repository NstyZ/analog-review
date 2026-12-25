/* ==========================================================================
   Analog Electronics Precision Lab · Main Application UI Controller
   ========================================================================== */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Safe KaTeX Renderer Helper ---------- */
  window.renderMathInEl = function (el) {
    if (!el || typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
        ],
        throwOnError: false,
        strict: false,
      });
    } catch {}
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatRichText(str) {
    return esc(str)
      .replace(/`([^`\n]+)`/g, '<code class="mono">$1</code>')
      .replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
  }

  /* ---------- App State ---------- */
  const app = {
    view: 'overview', // overview | quiz | labs | exam | wrong
    state: AnalogEngine.loadState(),
    coreBatchFilter: 'all', // all | 第一次作业 | 自行练习 | 第二次作业 | ch:1..7
    coreSearch: '',
    // Quiz Workbench State
    quizFilter: {
      chapter: 'all',
      source: 'all', // all | hw | supp
      type: 'all',
      variant: 'all',
      status: 'all', // all | todo | wrong | star
      coreId: 'all',
      search: '',
    },
    quizList: [],
    quizIndex: 0,
    quizSessionAnswers: {}, // { [qid]: { answer, submitted, isCorrect } }
    multiTemp: [],
    // Exam State
    exam: null, // { questions, answers, submitted, startTime, durationSec, timerId, index }
  };

  function getData() {
    const d = window.ANALOG_DATA || {};
    return {
      chapters: d.chapters || [],
      coreProblems: d.coreProblems || [],
      questions: d.questions || [],
      formulas: d.formulas || [],
    };
  }

  function showToast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._tm);
    showToast._tm = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ---------- Theme (Light / Sepia / Dark), Modals & Formula Drawer ---------- */
  function initTheme() {
    const order = ['light', 'sepia', 'dark'];
    const labels = { light: '浅色暖纸主题', sepia: '杂志护眼主题', dark: '深色夜间主题' };
    $('#themeBtn').addEventListener('click', () => {
      const cur = document.documentElement.dataset.theme || 'light';
      const next = order[(order.indexOf(cur) + 1) % order.length];
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('analog-theme', next); } catch {}
      showToast('已切换至 ' + labels[next]);
    });
  }

  function openLightbox(src, caption) {
    const lb = $('#lightbox');
    $('#lbImg').src = src;
    const capEl = $('#lbCap');
    capEl.innerHTML = caption ? formatRichText(caption) : '';
    window.renderMathInEl(capEl);
    lb.classList.add('open');
  }

  function toggleFormulaDrawer(force) {
    const bd = $('#formulaBackdrop');
    const dr = $('#formulaDrawer');
    const open = typeof force === 'boolean' ? force : !dr.classList.contains('open');
    bd.classList.toggle('open', open);
    dr.classList.toggle('open', open);
    if (open) renderFormulaDrawer();
  }

  function openGlobalSearch() {
    const m = $('#searchModal');
    if (!m) return;
    m.classList.remove('hidden');
    const inp = $('#globalSearchInput');
    if (inp) {
      inp.focus();
      inp.select();
      renderGlobalSearchResults(inp.value);
    }
  }
  function closeGlobalSearch() {
    const m = $('#searchModal');
    if (m) m.classList.add('hidden');
  }

  function renderGlobalSearchResults(rawKw) {
    const box = $('#globalSearchResults');
    if (!box) return;
    const kw = (rawKw || '').trim().toLowerCase();
    const { coreProblems, questions } = getData();
    if (!kw) {
      box.innerHTML = `<div style="padding:14px 6px;color:var(--muted);font-size:13px">输入关键词即可秒搜全站 <b>${coreProblems.length} 道课本母题</b> 与 <b>${questions.length} 道改编练习题</b>（例如：<code>2.7</code>、<code>复合管</code>、<code>5.10</code>、<code>滞回</code>、<code>射同基反</code>、<code>7.17</code>）。</div>`;
      return;
    }
    const coreHits = coreProblems.filter(cp => `${cp.code} ${cp.title} ${cp.prompt}`.toLowerCase().includes(kw)).slice(0, 8);
    const qHits = questions.filter(q => `${q.sourceLabel} ${q.stem} ${q.explanation}`.toLowerCase().includes(kw)).slice(0, 14);
    if (!coreHits.length && !qHits.length) {
      box.innerHTML = `<div style="padding:28px;text-align:center;color:var(--muted)">未找到与“${esc(rawKw)}”相关的母题或练习题</div>`;
      return;
    }
    box.innerHTML = `
      ${coreHits.map(cp => `
        <button class="search-hit" data-gsearch-core="${esc(cp.id)}" type="button">
          <small>母题聚类 · CH 0${cp.chapter} ${esc(cp.code)}（${esc(cp.hwTag)}）</small>
          <div>${esc(cp.title)}</div>
        </button>
      `).join('')}
      ${qHits.map(q => `
        <button class="search-hit" data-gsearch-q="${esc(q.id)}" type="button">
          <small>习题 · CH 0${q.chapter} ${esc(q.sourceLabel)}</small>
          <div>${esc(q.stem.slice(0, 96))}</div>
        </button>
      `).join('')}
    `;
    box.querySelectorAll('[data-gsearch-core]').forEach(b => b.addEventListener('click', () => {
      closeGlobalSearch();
      startFilteredQuiz({ coreId: b.dataset.gsearchCore });
    }));
    box.querySelectorAll('[data-gsearch-q]').forEach(b => b.addEventListener('click', () => {
      closeGlobalSearch();
      const target = questions.find(x => x.id === b.dataset.gsearchQ);
      if (target) startFilteredQuiz({}, [target]);
    }));
  }

  function initModals() {
    const lb = $('#lightbox');
    lb.addEventListener('click', e => {
      if (e.target === lb || e.target.closest('#lbClose')) lb.classList.remove('open');
    });

    $('#formulaBtn').addEventListener('click', () => toggleFormulaDrawer());
    $('#drawerClose').addEventListener('click', () => toggleFormulaDrawer(false));
    $('#formulaBackdrop').addEventListener('click', () => toggleFormulaDrawer(false));

    // Global Search Modal
    const st = $('#searchTrigger');
    if (st) st.addEventListener('click', openGlobalSearch);
    const sc = $('#searchClose');
    if (sc) sc.addEventListener('click', closeGlobalSearch);
    const sm = $('#searchModal');
    if (sm) sm.addEventListener('click', e => { if (e.target === sm) closeGlobalSearch(); });
    const gsi = $('#globalSearchInput');
    if (gsi) gsi.addEventListener('input', e => renderGlobalSearchResults(e.target.value));

    // Help Modal
    const hb = $('#helpBtn');
    const hm = $('#helpModal');
    const hc = $('#helpClose');
    if (hb && hm) hb.addEventListener('click', () => hm.classList.remove('hidden'));
    if (hc && hm) hc.addEventListener('click', () => hm.classList.add('hidden'));
    if (hm) hm.addEventListener('click', e => { if (e.target === hm) hm.classList.add('hidden'); });

    document.addEventListener('click', e => {
      const box = e.target.closest('.circuit-box');
      if (box) {
        const img = box.querySelector('img');
        if (img) openLightbox(img.src, box.dataset.caption || img.alt || '');
      }
    });
  }

  function renderFormulaDrawer() {
    const body = $('#formulaBody');
    if (body.dataset.rendered) return;
    const { formulas } = getData();
    body.innerHTML = formulas.map(sec => `
      <div class="formula-sec">
        <h4>CH 0${sec.chapter} · ${esc(sec.title)}</h4>
        ${(sec.items || []).map(it => `
          <div class="formula-item">
            <div class="f-name">${esc(it.name)}</div>
            <div class="f-math">${formatRichText(it.latex)}</div>
            ${it.note ? `<div class="f-note">${formatRichText(it.note)}</div>` : ''}
          </div>
        `).join('')}
      </div>
    `).join('');
    window.renderMathInEl(body);
    body.dataset.rendered = '1';
  }

  /* ---------- View Navigation ---------- */
  function switchView(viewName) {
    app.view = viewName;
    $$('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + viewName));
    $$('.nav-tab').forEach(b => b.classList.toggle('active', b.dataset.view === viewName));
    $$('#mobileDock button').forEach(b => b.classList.toggle('active', b.dataset.view === viewName));
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (viewName === 'overview') renderOverview();
    else if (viewName === 'quiz') renderQuizWorkbench();
    else if (viewName === 'labs') AnalogLabs.renderLabContainer($('#labsRoot'));
    else if (viewName === 'exam') renderExamView();
    else if (viewName === 'wrong') renderWrongView();
  }

  function updateGlobalBadges() {
    const { questions, coreProblems } = getData();
    const stats = AnalogEngine.computeStats(app.state, questions, coreProblems);
    const totalBadge = $('#navTotalQ');
    if (totalBadge) totalBadge.textContent = stats.total;
    const wrongBadge = $('#navWrongCount');
    if (wrongBadge) {
      wrongBadge.textContent = stats.wrongCount;
      wrongBadge.style.display = stats.wrongCount > 0 ? 'inline-flex' : 'none';
    }
    return stats;
  }

  /* ==========================================================================
     VIEW 1: OVERVIEW DASHBOARD + 72 CORE CLUSTERS
     ========================================================================== */
  function renderOverview() {
    const { chapters, coreProblems, questions } = getData();
    const stats = updateGlobalBadges();

    $('#statTotalQ').textContent = stats.total;
    $('#statDoneQ').textContent = stats.attempted;
    $('#statAcc').textContent = stats.attempted ? stats.accuracy + '%' : '--';
    $('#statCores').textContent = `${stats.masteredCores}/${stats.totalCores}`;
    const streakEl = $('#statStreak');
    if (streakEl) streakEl.textContent = app.state.streak || 0;

    // Render 7 chapters
    const chGrid = $('#chapterGrid');
    chGrid.innerHTML = chapters.map(ch => {
      const cs = stats.byChapter[ch.id] || { total: 0, attempted: 0, correct: 0 };
      const chHwCores = coreProblems.filter(c => c.chapter === ch.id && c.hwTag !== '课本拓展').length;
      const chSuppCores = coreProblems.filter(c => c.chapter === ch.id && c.hwTag === '课本拓展').length;
      const pct = cs.total ? Math.round((cs.correct / cs.total) * 100) : 0;
      return `
        <article class="ch-card">
          <span class="ch-watermark" aria-hidden="true">0${ch.id}</span>
          <div class="ch-top">
            <span class="ch-code">${esc(ch.code)} · ${esc(ch.pageRange || '')}</span>
            <span class="tag ${ch.hwBatch === '自行练习' ? 'cobalt' : 'hw'}">${esc(ch.hwBatch)}</span>
          </div>
          <h3>${esc(ch.title)}</h3>
          <p class="ch-summary">${esc(ch.summary)}</p>
          <div class="ch-progress-bar"><i style="width:${pct}%"></i></div>
          <div class="ch-meta">
            <span>${chHwCores} 作业+${chSuppCores} 拓展 · ${cs.total} 题</span>
            <span>掌握 ${pct}%</span>
          </div>
          <div class="ch-actions">
            <button class="btn btn-primary btn-sm" data-drill-ch="${ch.id}" type="button">刷本章题库</button>
            <a class="btn btn-secondary btn-sm" href="review.html#ch-${ch.id}">精讲笔记</a>
          </div>
        </article>
      `;
    }).join('');

    chGrid.querySelectorAll('[data-drill-ch]').forEach(btn => {
      btn.addEventListener('click', () => {
        startFilteredQuiz({ chapter: Number(btn.dataset.drillCh), coreId: 'all', status: 'all' });
      });
    });

    window.renderMathInEl(chGrid);
    renderCoreList(stats);
  }

  function renderCoreList(stats) {
    const { coreProblems, questions } = getData();
    const q = app.coreSearch.trim().toLowerCase();
    const filtered = coreProblems.filter(cp => {
      if (app.coreBatchFilter === 'homework') {
        if (cp.hwTag === '课本拓展') return false;
      } else if (app.coreBatchFilter.startsWith('ch:')) {
        if (cp.chapter !== Number(app.coreBatchFilter.slice(3))) return false;
      } else if (app.coreBatchFilter !== 'all') {
        if (cp.hwTag !== app.coreBatchFilter) return false;
      }
      if (q) {
        const hay = `${cp.code} ${cp.title} ${cp.prompt} ${cp.solution} ${cp.hwTag}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const hwTotal = coreProblems.filter(c => c.hwTag !== '课本拓展').length;
    const suppTotal = coreProblems.length - hwTotal;
    $('#coreCountLabel').textContent = `显示 ${filtered.length} / ${coreProblems.length} 道母题（${hwTotal} 道布置作业核心 [主] + ${suppTotal} 道课本精选拓展 [辅]）`;
    const listEl = $('#coreList');
    if (!filtered.length) {
      listEl.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:42px;color:var(--muted);border:1.5px dashed var(--line-2);border-radius:18px">没有找到匹配的作业母题</div>`;
      return;
    }

    listEl.innerHTML = filtered.map(cp => {
      const prog = (stats && stats.coreProgress[cp.id]) || { total: 0, correct: 0, pct: 0 };
      const imgs = (cp.images || []).map(src => `
        <div class="circuit-box compact">
          <span class="circuit-zoom-hint">点击放大</span>
          <img src="${esc(src)}" alt="${esc(cp.code)} 电路图" loading="lazy">
        </div>
      `).join('');
      return `
        <article class="core-card" data-core-card="${esc(cp.id)}">
          <div class="core-head">
            <div class="core-badges">
              <span class="tag ${cp.hwTag === '课本拓展' ? 'cobalt' : 'hw'}">CH 0${cp.chapter} · ${esc(cp.code)}</span>
              <span class="tag ${cp.hwTag === '课本拓展' ? 'cobalt' : ''}">${esc(cp.hwTag)}</span>
              <span class="tag ${prog.pct >= 60 ? 'ok' : ''}">改编 ${prog.total} 题 · 已掌握 ${prog.correct}/${prog.total}</span>
            </div>
            <h3 class="core-title">${esc(cp.title)}</h3>
          </div>
          <div class="core-body">
            <p>${formatRichText(cp.prompt)}</p>
            ${imgs}
            <div class="core-solution">
              <div style="font-weight:800;color:var(--ok);margin-bottom:6px">原题标准精解：</div>
              <div>${formatRichText(cp.solution)}</div>
              ${cp.pitfall ? `<div class="core-pitfall">⚡ 易错避坑：${formatRichText(cp.pitfall)}</div>` : ''}
            </div>
          </div>
          <div class="core-foot">
            <button class="btn btn-ghost btn-sm" data-toggle-sol="${esc(cp.id)}" type="button">展开原题精解 ▾</button>
            <button class="btn btn-primary btn-sm" data-drill-core="${esc(cp.id)}" type="button">专刷此母题 (${prog.total} 题) →</button>
          </div>
        </article>
      `;
    }).join('');

    listEl.querySelectorAll('[data-toggle-sol]').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.core-card');
        const expanded = card.classList.toggle('expanded');
        btn.textContent = expanded ? '收起原题精解 ▴' : '展开原题精解 ▾';
        if (expanded) window.renderMathInEl(card.querySelector('.core-solution'));
      });
    });

    listEl.querySelectorAll('[data-drill-core]').forEach(btn => {
      btn.addEventListener('click', () => {
        startFilteredQuiz({ chapter: 'all', type: 'all', variant: 'all', status: 'all', coreId: btn.dataset.drillCore, search: '' });
      });
    });

    window.renderMathInEl(listEl);
  }

  /* ==========================================================================
     VIEW 2: QUIZ WORKBENCH
     ========================================================================== */
  function startFilteredQuiz(overrides = {}, customList = null) {
    Object.assign(app.quizFilter, {
      chapter: 'all', source: 'all', type: 'all', variant: 'all', status: 'all', coreId: 'all', search: ''
    }, overrides);
    app.quizSessionAnswers = {};
    app.multiTemp = [];
    if (customList) {
      app.quizList = customList;
      app.quizIndex = 0;
    } else {
      applyQuizFilters(false);
    }
    switchView('quiz');
  }

  function applyQuizFilters(doShuffle = false) {
    const { questions } = getData();
    const f = app.quizFilter;
    const kw = (f.search || '').trim().toLowerCase();

    let list = questions.filter(q => {
      if (f.chapter !== 'all' && q.chapter !== Number(f.chapter)) return false;
      if (f.source === 'hw' && q.isHomeworkCore === false) return false;
      if (f.source === 'supp' && q.isHomeworkCore !== false) return false;
      if (f.type !== 'all' && q.type !== f.type) return false;
      if (f.variant !== 'all' && q.variantTag !== f.variant) return false;
      if (f.coreId !== 'all' && q.sourceId !== f.coreId) return false;
      if (f.status === 'todo' && app.state.records[q.id]?.attempts > 0) return false;
      if (f.status === 'wrong' && !app.state.wrongBook[q.id]) return false;
      if (f.status === 'star' && !app.state.bookmarks[q.id]) return false;
      if (kw) {
        const hay = `${q.stem} ${q.sourceLabel} ${q.explanation} ${(q.options || []).join(' ')}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    if (doShuffle) list = AnalogEngine.shuffle(list);
    app.quizList = list;
    app.quizIndex = 0;
    app.multiTemp = [];
  }

  function renderQuizWorkbench() {
    const { coreProblems } = getData();
    // Sync filter controls
    $('#fChapter').value = String(app.quizFilter.chapter);
    if ($('#fSource')) $('#fSource').value = app.quizFilter.source;
    $('#fType').value = app.quizFilter.type;
    $('#fVariant').value = app.quizFilter.variant;
    $('#fStatus').value = app.quizFilter.status;
    $('#fSearch').value = app.quizFilter.search;

    const coreBanner = $('#activeCoreBanner');
    if (app.quizFilter.coreId !== 'all') {
      const cp = coreProblems.find(c => c.id === app.quizFilter.coreId);
      coreBanner.style.display = 'flex';
      coreBanner.innerHTML = `
        <span>🎯 当前正在专刷母题聚类：<b>CH 0${cp ? cp.chapter : ''} ${esc(cp ? cp.code : '')} · ${esc(cp ? cp.title : '')}</b>（共 ${app.quizList.length} 道改编变式题）</span>
        <button class="btn btn-secondary btn-sm" id="clearCoreFilter" type="button">返回全部题库</button>
      `;
      $('#clearCoreFilter').addEventListener('click', () => {
        app.quizFilter.coreId = 'all';
        applyQuizFilters(false);
        renderQuizWorkbench();
      });
    } else {
      coreBanner.style.display = 'none';
    }

    renderCurrentQuestion();
    renderQuizSidebar();
  }

  function renderCurrentQuestion() {
    const stage = $('#qStage');
    if (!app.quizList.length) {
      stage.innerHTML = `
        <div style="text-align:center;padding:56px 20px;color:var(--muted)">
          <div style="font-size:40px;margin-bottom:8px">∅</div>
          <p>当前筛选条件下没有题目，试试切换章节或清空关键词。</p>
          <button class="btn btn-primary btn-sm" id="resetQuizFiltersBtn" type="button">显示全部题库</button>
        </div>
      `;
      $('#resetQuizFiltersBtn').addEventListener('click', () => startFilteredQuiz());
      return;
    }

    const q = app.quizList[app.quizIndex];
    const sess = app.quizSessionAnswers[q.id];
    const isStar = !!app.state.bookmarks[q.id];
    const typeLabel = { single: '单选题', multi: '多选题', judge: '判断题', fill: '填空计算题' }[q.type] || q.type;
    const diffStars = '★'.repeat(q.difficulty || 1) + '☆'.repeat(3 - (q.difficulty || 1));
    const { coreProblems } = getData();
    const mother = coreProblems.find(c => c.id === q.sourceId);

    const imgsHtml = (q.images && q.images.length) ? q.images.map(src => `
      <div class="circuit-box" data-caption="${esc(q.imageCaption || '')}">
        <span class="circuit-zoom-hint">点击高清放大</span>
        <img src="${esc(src)}" alt="${esc(q.imageCaption || '电路图')}">
        ${q.imageCaption ? `<div class="circuit-cap">${formatRichText(q.imageCaption)}</div>` : ''}
      </div>
    `).join('') : '';

    let interactiveHtml = '';
    const letters = 'ABCDEFGH';

    if (q.type === 'single') {
      interactiveHtml = `
        <div class="options-list">
          ${(q.options || []).map((opt, idx) => {
            let cls = 'opt-btn';
            if (sess && sess.submitted) {
              if (idx === Number(q.answer)) cls += ' correct';
              else if (idx === Number(sess.answer)) cls += ' wrong';
            }
            return `
              <button class="${cls}" data-opt="${idx}" ${sess?.submitted ? 'disabled' : ''} type="button">
                <span class="opt-key">${letters[idx]}</span>
                <span>${formatRichText(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (q.type === 'multi') {
      const picked = sess?.submitted ? (sess.answer || []) : app.multiTemp;
      interactiveHtml = `
        <div class="options-list">
          ${(q.options || []).map((opt, idx) => {
            let cls = 'opt-btn';
            if (sess && sess.submitted) {
              const inAns = (q.answer || []).includes(idx);
              const inPick = picked.includes(idx);
              if (inAns) cls += ' correct';
              else if (inPick) cls += ' wrong';
            } else if (picked.includes(idx)) {
              cls += ' selected';
            }
            return `
              <button class="${cls}" data-mopt="${idx}" ${sess?.submitted ? 'disabled' : ''} type="button">
                <span class="opt-key">${letters[idx]}</span>
                <span>${formatRichText(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
        ${!sess?.submitted ? `<button class="btn btn-primary" id="submitMultiBtn" type="button">提交多选答案 (${picked.length} 项)</button>` : ''}
      `;
    } else if (q.type === 'judge') {
      const choices = [{ val: true, label: '✓ 正确' }, { val: false, label: '✕ 错误' }];
      interactiveHtml = `
        <div class="judge-grid">
          ${choices.map(c => {
            let cls = 'opt-btn';
            if (sess && sess.submitted) {
              if (c.val === Boolean(q.answer)) cls += ' correct';
              else if (c.val === Boolean(sess.answer)) cls += ' wrong';
            }
            return `<button class="${cls}" data-judge="${c.val}" ${sess?.submitted ? 'disabled' : ''} type="button">${c.label}</button>`;
          }).join('')}
        </div>
      `;
    } else if (q.type === 'fill') {
      const unit = (q.answer && q.answer.unit) || '';
      const val = sess ? esc(sess.answer || '') : '';
      interactiveHtml = `
        <div class="fill-box">
          <div class="fill-input-row">
            <input class="fill-input" id="fillInput" type="text" autocomplete="off"
              placeholder="输入数值或答案，按 Enter 提交…" value="${val}" ${sess?.submitted ? 'disabled' : ''}>
            ${unit ? `<span class="fill-unit">${esc(unit)}</span>` : ''}
            ${!sess?.submitted ? `
              <button class="btn btn-primary" id="submitFillBtn" type="button">判题</button>
              <button class="btn btn-secondary btn-sm" id="hintFillBtn" type="button">公式提示</button>
              <button class="btn btn-ghost btn-sm" id="revealFillBtn" type="button">直接看解析</button>
            ` : ''}
          </div>
          <div class="fill-hint-text" id="fillHintText">💡 核心公式提示：${formatRichText(q.keyFormula || '请回顾本章关键定义与电路方程')}</div>
        </div>
      `;
    }

    let explainHtml = '';
    if (sess && sess.submitted) {
      const ansText = AnalogEngine.formatCorrectAnswer(q);
      explainHtml = `
        <div class="explain-panel">
          <div class="verdict-bar ${sess.isCorrect ? 'ok' : 'err'}">
            <span>${sess.isCorrect ? '✓ 回答正确！掌握度 +1' : '✕ 回答有误 · 已自动收录至错题本'}</span>
            <span>标准答案：${formatRichText(ansText)}</span>
          </div>
          <div class="explain-body">
            ${q.keyFormula ? `<div class="key-formula-box"><b>核心公式：</b>${formatRichText(q.keyFormula)}</div>` : ''}
            <div><b>详细解析：</b>${formatRichText(q.explanation)}</div>
            ${mother ? `
              <div class="mother-peek">
                <details>
                  <summary style="cursor:pointer;font-weight:700;color:var(--accent)">📖 查看所属课本原题全解（${esc(mother.code)} · ${esc(mother.title)}）</summary>
                  <div style="margin-top:8px;padding:12px;border-radius:10px;background:var(--panel);border:1px solid var(--line);font-size:13.5px">
                    <div style="margin-bottom:6px"><b>原题：</b>${formatRichText(mother.prompt)}</div>
                    <div><b>原题精解：</b>${formatRichText(mother.solution)}</div>
                  </div>
                </details>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }

    stage.innerHTML = `
      <div class="q-header">
        <div class="q-meta-left">
          <span class="q-index">#${app.quizIndex + 1} / ${app.quizList.length}</span>
          <span class="tag ${q.isHomeworkCore === false ? 'cobalt' : 'hw'}">CH 0${q.chapter} · ${q.isHomeworkCore === false ? '课本拓展 · ' : '作业核心 · '}${esc(q.sourceLabel)}</span>
          <span class="tag cobalt">${typeLabel}</span>
          ${q.variantTag && !String(q.sourceLabel || '').includes(q.variantTag) ? `<span class="tag">${esc(q.variantTag)}</span>` : ''}
          <span class="mono" style="font-size:12px;color:var(--muted)" title="难度">${diffStars}</span>
        </div>
        <div class="q-meta-right">
          ${app.state.wrongBook[q.id] ? `<button class="btn btn-ghost btn-sm" id="removeWrongBtn" type="button" title="已掌握，移出错题本">移出错题本</button>` : ''}
          <button class="star-btn ${isStar ? 'starred' : ''}" id="starBtn" title="收藏此题" type="button">${isStar ? '★' : '☆'}</button>
        </div>
      </div>

      <div class="q-stem">${formatRichText(q.stem)}</div>
      ${imgsHtml}
      ${interactiveHtml}
      ${explainHtml}

      <div class="q-footer">
        <div style="display:flex;gap:8px">
          <button class="btn btn-secondary btn-sm" id="prevQBtn" ${app.quizIndex === 0 ? 'disabled' : ''} type="button">← 上一题</button>
          <button class="btn btn-primary btn-sm" id="nextQBtn" ${app.quizIndex >= app.quizList.length - 1 ? 'disabled' : ''} type="button">下一题 →</button>
          ${sess?.submitted ? `<button class="btn btn-ghost btn-sm" id="redoQBtn" type="button">重做本题</button>` : ''}
        </div>
        <div class="kbd-hints">
          <span><kbd>1</kbd>-<kbd>4</kbd> 选择</span>
          <span><kbd>Enter</kbd> 提交/下一题</span>
          <span><kbd>←</kbd><kbd>→</kbd> 切题</span>
        </div>
      </div>
    `;

    // Bind interactive events
    stage.querySelectorAll('[data-opt]').forEach(b => {
      b.addEventListener('click', () => submitQuizAnswer(q, Number(b.dataset.opt)));
    });
    stage.querySelectorAll('[data-mopt]').forEach(b => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.mopt);
        const pos = app.multiTemp.indexOf(idx);
        if (pos >= 0) app.multiTemp.splice(pos, 1);
        else app.multiTemp.push(idx);
        renderCurrentQuestion();
      });
    });
    const sm = $('#submitMultiBtn', stage);
    if (sm) sm.addEventListener('click', () => {
      if (!app.multiTemp.length) { showToast('请至少选择一个选项'); return; }
      submitQuizAnswer(q, app.multiTemp.slice());
    });
    stage.querySelectorAll('[data-judge]').forEach(b => {
      b.addEventListener('click', () => submitQuizAnswer(q, b.dataset.judge === 'true'));
    });
    const fi = $('#fillInput', stage);
    const sf = $('#submitFillBtn', stage);
    if (sf && fi) {
      const doSubmit = () => submitQuizAnswer(q, fi.value);
      sf.addEventListener('click', doSubmit);
      fi.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); doSubmit(); } });
      setTimeout(() => fi.focus(), 40);
    }
    const hf = $('#hintFillBtn', stage);
    if (hf) hf.addEventListener('click', () => $('#fillHintText', stage).classList.toggle('show'));
    const rf = $('#revealFillBtn', stage);
    if (rf) rf.addEventListener('click', () => submitQuizAnswer(q, ''));

    $('#starBtn', stage).addEventListener('click', () => {
      if (app.state.bookmarks[q.id]) delete app.state.bookmarks[q.id];
      else app.state.bookmarks[q.id] = true;
      AnalogEngine.saveState(app.state);
      renderCurrentQuestion();
      showToast(app.state.bookmarks[q.id] ? '已加入收藏夹 ★' : '已取消收藏');
    });

    const rw = $('#removeWrongBtn', stage);
    if (rw) rw.addEventListener('click', () => {
      delete app.state.wrongBook[q.id];
      AnalogEngine.saveState(app.state);
      updateGlobalBadges();
      renderCurrentQuestion();
      showToast('已从错题本移除 ✓');
    });

    $('#prevQBtn', stage).addEventListener('click', () => {
      if (app.quizIndex > 0) { app.quizIndex--; app.multiTemp = []; renderCurrentQuestion(); renderQuizSidebar(); }
    });
    $('#nextQBtn', stage).addEventListener('click', () => {
      if (app.quizIndex < app.quizList.length - 1) { app.quizIndex++; app.multiTemp = []; renderCurrentQuestion(); renderQuizSidebar(); }
    });
    const redo = $('#redoQBtn', stage);
    if (redo) redo.addEventListener('click', () => {
      delete app.quizSessionAnswers[q.id];
      app.multiTemp = [];
      renderCurrentQuestion();
      renderQuizSidebar();
    });

    window.renderMathInEl(stage);
  }

  function submitQuizAnswer(q, userAnswer) {
    const isCorrect = AnalogEngine.gradeQuestion(q, userAnswer);
    app.quizSessionAnswers[q.id] = { answer: userAnswer, submitted: true, isCorrect };
    AnalogEngine.recordAttempt(app.state, q, userAnswer, isCorrect);
    updateGlobalBadges();
    renderCurrentQuestion();
    renderQuizSidebar();
  }

  function renderQuizSidebar() {
    const nav = $('#qGridNav');
    const summary = $('#qSideSummary');
    if (!nav) return;
    let ok = 0, err = 0;
    nav.innerHTML = app.quizList.map((q, i) => {
      const s = app.quizSessionAnswers[q.id];
      const rec = app.state.records[q.id];
      let cls = 'q-dot';
      if (i === app.quizIndex) cls += ' current';
      if (s && s.submitted) {
        if (s.isCorrect) { cls += ' ok'; ok++; }
        else { cls += ' err'; err++; }
      } else if (rec && rec.attempts > 0) {
        cls += rec.lastCorrect ? ' ok' : ' err';
      }
      return `<button class="${cls}" data-jump="${i}" type="button">${i + 1}</button>`;
    }).join('');
    summary.textContent = `本次 ${ok}✓ / ${err}✕`;
    nav.querySelectorAll('[data-jump]').forEach(b => {
      b.addEventListener('click', () => {
        app.quizIndex = Number(b.dataset.jump);
        app.multiTemp = [];
        renderCurrentQuestion();
        renderQuizSidebar();
      });
    });
  }

  /* ==========================================================================
     VIEW 4: SIMULATED FINAL EXAM MODE
     ========================================================================== */
  function renderExamView() {
    const root = $('#examRoot');
    if (!app.exam) {
      const hist = (app.state.examHistory || []).slice(-5).reverse();
      root.innerHTML = `
        <div class="exam-setup-card">
          <span class="tag hw">SIMULATED FINAL EXAM · 模电全真模拟考场</span>
          <h2 class="serif" style="font-size:30px;margin:12px 0 8px">智能加权组卷 · 模拟期末实战</h2>
          <p style="color:var(--muted);margin:0 0 22px">系统将按 <b>75% 布置作业核心母题 + 25% 课本精选拓展</b> 智能加权组卷（也可切换为仅考 46 道作业核心），交卷后生成各章掌握度诊断报告，错题一键沉淀至错题本。</p>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-bottom:20px">
            <label style="display:flex;flex-direction:column;gap:6px;font-size:13.5px;font-weight:700">
              试卷题量
              <select class="select-ctrl" id="examCount">
                <option value="20">20 题（小测 · 25 分钟）</option>
                <option value="30" selected>30 题（标准期末 · 45 分钟）</option>
                <option value="45">45 题（全覆盖冲刺 · 70 分钟）</option>
              </select>
            </label>
            <label style="display:flex;flex-direction:column;gap:6px;font-size:13.5px;font-weight:700">
              考查范围
              <select class="select-ctrl" id="examScope">
                <option value="all" selected>第 1–7 章全覆盖（75% 作业重点 + 25% 课本拓展）</option>
                <option value="hw-only">仅考 46 道布置作业核心（100% 作业重点）</option>
                <option value="hw1">第一次作业（第 1–3 章）</option>
                <option value="hw2">第二次作业（第 5–7 章）</option>
              </select>
            </label>
          </div>

          <button class="btn btn-primary" id="startExamBtn" type="button" style="width:100%;height:48px;font-size:15.5px">开始计时模拟考试 →</button>

          ${hist.length ? `
            <div style="margin-top:26px;padding-top:18px;border-top:1px solid var(--line)">
              <h4 style="margin:0 0 10px;font-size:14px;color:var(--muted)">最近模考记录</h4>
              ${hist.map(h => `
                <div style="display:flex;justify-content:space-between;padding:8px 12px;border-radius:10px;background:var(--panel-2);margin-bottom:6px;font-size:13px">
                  <span>${new Date(h.date).toLocaleString()}</span>
                  <b class="mono" style="color:var(--accent)">${h.score} / 100 分（对 ${h.correct}/${h.total}）</b>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
      $('#startExamBtn').addEventListener('click', () => {
        const count = Number($('#examCount').value);
        const scope = $('#examScope').value;
        const chs = scope === 'hw1' ? [1, 2, 3] : scope === 'hw2' ? [5, 6, 7] : [1, 2, 3, 4, 5, 6, 7];
        const hwOnly = scope === 'hw-only';
        const dur = count === 20 ? 25 * 60 : count === 30 ? 45 * 60 : 70 * 60;
        const paper = AnalogEngine.generateExamPaper(getData().questions, count, chs, hwOnly);
        app.exam = {
          questions: paper,
          answers: {},
          submitted: false,
          startTime: Date.now(),
          durationSec: dur,
          remainSec: dur,
          index: 0,
        };
        app.exam.timerId = setInterval(() => {
          if (!app.exam || app.exam.submitted) return;
          app.exam.remainSec--;
          const tEl = $('#examTimerDisplay');
          if (tEl) tEl.textContent = fmtClock(app.exam.remainSec);
          if (app.exam.remainSec <= 0) finishExam();
        }, 1000);
        renderExamView();
      });
      return;
    }

    const ex = app.exam;
    if (ex.submitted) {
      renderExamReport(root, ex);
      return;
    }

    const q = ex.questions[ex.index];
    const ans = ex.answers[q.id];
    const letters = 'ABCDEFGH';
    const typeLabel = { single: '单选题', multi: '多选题', judge: '判断题', fill: '填空计算题' }[q.type];
    const doneCount = Object.keys(ex.answers).filter(k => {
      const v = ex.answers[k];
      return v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0);
    }).length;

    let inputHtml = '';
    if (q.type === 'single') {
      inputHtml = `<div class="options-list">${(q.options || []).map((opt, idx) => `
        <button class="opt-btn ${ans === idx ? 'selected' : ''}" data-eopt="${idx}" type="button">
          <span class="opt-key">${letters[idx]}</span><span>${formatRichText(opt)}</span>
        </button>`).join('')}</div>`;
    } else if (q.type === 'multi') {
      const arr = Array.isArray(ans) ? ans : [];
      inputHtml = `<div class="options-list">${(q.options || []).map((opt, idx) => `
        <button class="opt-btn ${arr.includes(idx) ? 'selected' : ''}" data-emopt="${idx}" type="button">
          <span class="opt-key">${letters[idx]}</span><span>${formatRichText(opt)}</span>
        </button>`).join('')}</div>`;
    } else if (q.type === 'judge') {
      inputHtml = `<div class="judge-grid">
        <button class="opt-btn ${ans === true ? 'selected' : ''}" data-ejudge="true" type="button">✓ 正确</button>
        <button class="opt-btn ${ans === false ? 'selected' : ''}" data-ejudge="false" type="button">✕ 错误</button>
      </div>`;
    } else {
      const unit = (q.answer && q.answer.unit) || '';
      inputHtml = `<div class="fill-box"><div class="fill-input-row">
        <input class="fill-input" id="examFillInput" type="text" placeholder="请输入你的计算结果…" value="${esc(ans ?? '')}">
        ${unit ? `<span class="fill-unit">${esc(unit)}</span>` : ''}
      </div></div>`;
    }

    root.innerHTML = `
      <div class="exam-bar">
        <div><b>模电全真模拟考场</b> · 已作答 <span class="mono">${doneCount}/${ex.questions.length}</span> 题</div>
        <div class="exam-timer" id="examTimerDisplay">${fmtClock(ex.remainSec)}</div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-secondary btn-sm" id="quitExamBtn" type="button">退出考试</button>
          <button class="btn btn-primary btn-sm" id="finishExamBtn" type="button">交卷评分</button>
        </div>
      </div>
      <div class="quiz-layout">
        <div class="q-stage" id="examStage">
          <div class="q-header">
            <div class="q-meta-left">
              <span class="q-index">第 ${ex.index + 1} / ${ex.questions.length} 题</span>
              <span class="tag cobalt">${typeLabel}</span>
              <span class="tag">CH 0${q.chapter}</span>
            </div>
          </div>
          <div class="q-stem">${formatRichText(q.stem)}</div>
          ${(q.images || []).map(src => `<div class="circuit-box" data-caption="${esc(q.imageCaption || '')}"><span class="circuit-zoom-hint">点击放大</span><img src="${esc(src)}" alt="${esc(q.imageCaption || '电路图')}">${q.imageCaption ? `<div class="circuit-cap">${formatRichText(q.imageCaption)}</div>` : ''}</div>`).join('')}
          ${inputHtml}
          <div class="q-footer">
            <button class="btn btn-secondary btn-sm" id="ePrev" ${ex.index === 0 ? 'disabled' : ''} type="button">← 上一题</button>
            <button class="btn btn-primary btn-sm" id="eNext" ${ex.index >= ex.questions.length - 1 ? 'disabled' : ''} type="button">下一题 →</button>
          </div>
        </div>
        <aside class="q-sidebar">
          <h4><span>答题卡</span><span class="mono">${doneCount}/${ex.questions.length}</span></h4>
          <div class="q-grid-nav">
            ${ex.questions.map((eq, i) => {
              const v = ex.answers[eq.id];
              const has = v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0);
              return `<button class="q-dot ${i === ex.index ? 'current' : ''} ${has ? 'answered' : ''}" data-ejump="${i}" type="button">${i + 1}</button>`;
            }).join('')}
          </div>
        </aside>
      </div>
    `;

    root.querySelectorAll('[data-eopt]').forEach(b => b.addEventListener('click', () => {
      ex.answers[q.id] = Number(b.dataset.eopt);
      renderExamView();
    }));
    root.querySelectorAll('[data-emopt]').forEach(b => b.addEventListener('click', () => {
      const idx = Number(b.dataset.emopt);
      const arr = Array.isArray(ex.answers[q.id]) ? ex.answers[q.id].slice() : [];
      const p = arr.indexOf(idx);
      if (p >= 0) arr.splice(p, 1); else arr.push(idx);
      ex.answers[q.id] = arr;
      renderExamView();
    }));
    root.querySelectorAll('[data-ejudge]').forEach(b => b.addEventListener('click', () => {
      ex.answers[q.id] = b.dataset.ejudge === 'true';
      renderExamView();
    }));
    const ef = $('#examFillInput', root);
    if (ef) {
      ef.addEventListener('input', () => {
        ex.answers[q.id] = ef.value;
        const has = ef.value.trim() !== '';
        const dot = root.querySelector(`[data-ejump="${ex.index}"]`);
        if (dot) dot.classList.toggle('answered', has);
        const nowDone = Object.keys(ex.answers).filter(k => {
          const v = ex.answers[k];
          return v !== undefined && String(v).trim() !== '' && !(Array.isArray(v) && v.length === 0);
        }).length;
        const barCnt = root.querySelector('.exam-bar .mono');
        const sideCnt = root.querySelector('.q-sidebar h4 .mono');
        if (barCnt) barCnt.textContent = `${nowDone}/${ex.questions.length}`;
        if (sideCnt) sideCnt.textContent = `${nowDone}/${ex.questions.length}`;
      });
      ef.addEventListener('keydown', e => {
        if (e.key === 'Enter' && ex.index < ex.questions.length - 1) {
          e.preventDefault(); ex.index++; renderExamView();
        }
      });
    }

    $('#ePrev', root).addEventListener('click', () => { if (ex.index > 0) { ex.index--; renderExamView(); } });
    $('#eNext', root).addEventListener('click', () => { if (ex.index < ex.questions.length - 1) { ex.index++; renderExamView(); } });
    root.querySelectorAll('[data-ejump]').forEach(b => b.addEventListener('click', () => { ex.index = Number(b.dataset.ejump); renderExamView(); }));
    $('#finishExamBtn', root).addEventListener('click', finishExam);
    $('#quitExamBtn', root).addEventListener('click', () => {
      clearInterval(ex.timerId);
      app.exam = null;
      renderExamView();
    });
    window.renderMathInEl($('#examStage', root));
  }

  function fmtClock(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function finishExam() {
    const ex = app.exam;
    if (!ex || ex.submitted) return;
    clearInterval(ex.timerId);
    ex.submitted = true;
    let correct = 0;
    const byChapter = {};
    ex.results = ex.questions.map(q => {
      const ua = ex.answers[q.id];
      const ok = AnalogEngine.gradeQuestion(q, ua);
      if (ok) correct++;
      AnalogEngine.recordAttempt(app.state, q, ua, ok);
      const c = byChapter[q.chapter] || (byChapter[q.chapter] = { total: 0, correct: 0 });
      c.total++;
      if (ok) c.correct++;
      return { q, ua, ok };
    });
    ex.score = Math.round((correct / ex.questions.length) * 100);
    ex.correct = correct;
    ex.byChapter = byChapter;
    app.state.examHistory = (app.state.examHistory || []).concat([{
      date: Date.now(), score: ex.score, correct, total: ex.questions.length
    }]).slice(-15);
    AnalogEngine.saveState(app.state);
    updateGlobalBadges();
    renderExamView();
  }

  function renderExamReport(root, ex) {
    const usedSec = Math.round((Date.now() - ex.startTime) / 1000);
    const { chapters } = getData();
    root.innerHTML = `
      <div class="exam-report">
        <div class="report-score-row">
          <div class="score-dial" style="--pct:${ex.score}%">
            <div class="score-dial-inner">
              <b>${ex.score}</b>
              <span>总分 / 100</span>
            </div>
          </div>
          <div>
            <span class="tag ${ex.score >= 80 ? 'ok' : ex.score >= 60 ? 'hw' : 'err'}">
              ${ex.score >= 85 ? '优秀 · 稳拿高分' : ex.score >= 70 ? '良好 · 重点巩固错题' : '仍需强化 · 建议重刷作业母题'}
            </span>
            <h2 class="serif" style="margin:8px 0 6px">模拟考成绩诊断报告</h2>
            <p style="margin:0 0 14px;color:var(--muted)">答对 <b>${ex.correct} / ${ex.questions.length}</b> 题 · 用时 <span class="mono">${fmtClock(usedSec)}</span> · 错题已自动收录至错题本</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-primary btn-sm" id="newExamBtn" type="button">再考一套</button>
              <button class="btn btn-secondary btn-sm" id="reviewExamWrongBtn" type="button">专刷本次错题</button>
            </div>
          </div>
        </div>
        <div style="margin-top:22px;display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:10px">
          ${Object.entries(ex.byChapter).map(([chId, st]) => {
            const ch = chapters.find(c => c.id === Number(chId));
            const pct = Math.round((st.correct / st.total) * 100);
            return `
              <div style="padding:12px;border-radius:12px;background:var(--panel-2);border:1px solid var(--line)">
                <div style="font-size:12px;color:var(--muted);line-height:1.35">CH 0${chId} · ${esc(ch ? ch.title : '')}</div>
                <div class="mono" style="font-size:18px;font-weight:800;margin:4px 0">${pct}% <span style="font-size:12px;color:var(--muted)">(${st.correct}/${st.total})</span></div>
                <div class="ch-progress-bar"><i style="width:${pct}%"></i></div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <h3 class="serif" style="margin:24px 0 12px">逐题解析复盘</h3>
      <div style="display:flex;flex-direction:column;gap:14px" id="examReviewList">
        ${ex.results.map((r, idx) => `
          <div class="core-card expanded">
            <div class="core-head">
              <div class="core-badges">
                <span class="tag ${r.ok ? 'ok' : 'err'}">${r.ok ? '✓ 正确' : '✕ 错误'}</span>
                <span class="tag hw">第 ${idx + 1} 题 · CH 0${r.q.chapter} ${esc(r.q.sourceLabel)}</span>
              </div>
              <div style="font-size:15px;font-weight:600">${formatRichText(r.q.stem)}</div>
            </div>
            <div class="core-body">
              ${(r.q.images || []).map(src => `<div class="circuit-box compact" data-caption="${esc(r.q.imageCaption || '')}"><span class="circuit-zoom-hint">点击放大</span><img src="${esc(src)}" alt="${esc(r.q.imageCaption || '电路图')}" loading="lazy"></div>`).join('')}
              <div style="margin-bottom:8px"><b>标准答案：</b><span style="color:var(--ok);font-weight:700">${formatRichText(AnalogEngine.formatCorrectAnswer(r.q))}</span></div>
              <div style="font-size:13.8px;color:var(--ink-2)"><b>解析：</b>${formatRichText(r.q.explanation)}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    $('#newExamBtn', root).addEventListener('click', () => { app.exam = null; renderExamView(); });
    $('#reviewExamWrongBtn', root).addEventListener('click', () => {
      const wrongQs = ex.results.filter(r => !r.ok).map(r => r.q);
      if (!wrongQs.length) { showToast('本次考试全对，没有错题！'); return; }
      startFilteredQuiz({}, wrongQs);
    });
    window.renderMathInEl($('#examReviewList', root));
  }

  /* ==========================================================================
     VIEW 5: WRONG BOOK & BOOKMARKS & DATA BACKUP
     ========================================================================== */
  function renderWrongView() {
    const root = $('#wrongRoot');
    const { questions } = getData();
    const wrongs = questions.filter(q => app.state.wrongBook[q.id]);
    const stars = questions.filter(q => app.state.bookmarks[q.id]);

    root.innerHTML = `
      <div class="sec-head no-border">
        <div>
          <h2>错题本与收藏夹</h2>
          <p>错题 <b class="mono">${wrongs.length}</b> 道 · 收藏 <b class="mono">${stars.length}</b> 道 · 进度自动保存在本地浏览器</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-primary btn-sm" id="drillAllWrong" ${wrongs.length ? '' : 'disabled'} type="button">集中消灭全部错题 (${wrongs.length})</button>
          <button class="btn btn-secondary btn-sm" id="drillAllStar" ${stars.length ? '' : 'disabled'} type="button">刷收藏夹 (${stars.length})</button>
          <button class="btn btn-secondary btn-sm" id="exportDataBtn" type="button">导出备份 JSON</button>
          <button class="btn btn-ghost btn-sm" id="resetDataBtn" type="button" style="color:var(--err)">清空进度</button>
        </div>
      </div>

      <div class="core-list" id="wrongCardList">
        ${wrongs.length ? wrongs.map(q => `
          <article class="core-card expanded">
            <div class="core-head">
              <div class="core-badges">
                <span class="tag err">错题</span>
                <span class="tag hw">CH 0${q.chapter} · ${esc(q.sourceLabel)}</span>
              </div>
              <div style="font-size:14.5px;font-weight:600">${formatRichText(q.stem)}</div>
            </div>
            <div class="core-body">
              ${(q.images || []).map(src => `<div class="circuit-box compact" data-caption="${esc(q.imageCaption || '')}"><span class="circuit-zoom-hint">点击放大</span><img src="${esc(src)}" alt="${esc(q.imageCaption || '电路图')}" loading="lazy"></div>`).join('')}
              <div style="margin-bottom:8px"><b>标准答案：</b><span style="color:var(--ok);font-weight:700">${formatRichText(AnalogEngine.formatCorrectAnswer(q))}</span></div>
              <div style="font-size:13.5px;color:var(--ink-2)">${formatRichText(q.explanation)}</div>
            </div>
            <div class="core-foot">
              <button class="btn btn-ghost btn-sm" data-rm-wrong="${esc(q.id)}" type="button">标记已掌握 ✓</button>
              <button class="btn btn-primary btn-sm" data-practice-one="${esc(q.id)}" type="button">重做此题</button>
            </div>
          </article>
        `).join('') : `
          <div style="grid-column:1/-1;text-align:center;padding:56px 20px;border:1.5px dashed var(--line-2);border-radius:18px;color:var(--muted)">
            <div style="font-size:36px;margin-bottom:8px">✓</div>
            <p>太棒了，当前错题本为空！去刷几道作业重点题或参加一次模拟考试吧。</p>
          </div>
        `}
      </div>
    `;

    $('#drillAllWrong', root).addEventListener('click', () => startFilteredQuiz({ status: 'wrong' }));
    $('#drillAllStar', root).addEventListener('click', () => startFilteredQuiz({ status: 'star' }));
    $('#exportDataBtn', root).addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(app.state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `analog-review-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('已导出学习进度备份 ✓');
    });
    $('#resetDataBtn', root).addEventListener('click', () => {
      if (!confirm('确定要清空所有刷题记录与错题本吗？此操作不可撤销。')) return;
      app.state = AnalogEngine.defaultState();
      AnalogEngine.saveState(app.state);
      updateGlobalBadges();
      renderWrongView();
      showToast('进度已重置');
    });

    root.querySelectorAll('[data-rm-wrong]').forEach(b => b.addEventListener('click', () => {
      delete app.state.wrongBook[b.dataset.rmWrong];
      AnalogEngine.saveState(app.state);
      updateGlobalBadges();
      renderWrongView();
      showToast('已移出错题本 ✓');
    }));
    root.querySelectorAll('[data-practice-one]').forEach(b => b.addEventListener('click', () => {
      const q = questions.find(x => x.id === b.dataset.practiceOne);
      if (q) startFilteredQuiz({}, [q]);
    }));

    window.renderMathInEl($('#wrongCardList', root));
  }

  /* ---------- Wire Controls & Keyboard Shortcuts ---------- */
  function initNavigationAndControls() {
    const bindNav = btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.view === 'quiz' && !app.quizList.length) applyQuizFilters(false);
        switchView(btn.dataset.view);
      });
    };
    $$('.nav-tab').forEach(bindNav);
    $$('#mobileDock button').forEach(bindNav);

    const jumpPapers = $('#navJumpPapers');
    if (jumpPapers) {
      jumpPapers.addEventListener('click', e => {
        e.preventDefault();
        if (app.view !== 'overview') switchView('overview');
        setTimeout(() => {
          const sec = $('#examPapersSec');
          if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 60);
      });
    }

    // Hero Interactive Scope Mode Chips
    $$('#heroScopePresets [data-hmode]').forEach(chip => {
      chip.addEventListener('click', () => {
        $$('#heroScopePresets [data-hmode]').forEach(c => c.classList.toggle('active', c === chip));
        if (AnalogLabs.setHeroScopeMode) AnalogLabs.setHeroScopeMode(chip.dataset.hmode);
      });
    });

    // Hero & Mode Launch Buttons
    $('#btnStartCoreDrill').addEventListener('click', () => startFilteredQuiz());
    $('#btnWeakSprint').addEventListener('click', () => {
      const sprint = AnalogEngine.buildWeaknessSprint(app.state, getData().questions, 25);
      startFilteredQuiz({}, sprint);
      showToast('已智能生成 25 道薄弱项冲刺队列 ⚡');
    });
    $('#btnGoLabs').addEventListener('click', () => switchView('labs'));
    $('#btnGoExam').addEventListener('click', () => switchView('exam'));

    $$('[data-quick-mode]').forEach(card => {
      card.addEventListener('click', () => {
        const m = card.dataset.quickMode;
        if (m === 'fill') startFilteredQuiz({ type: 'fill' });
        else if (m === 'sprint') {
          const sprint = AnalogEngine.buildWeaknessSprint(app.state, getData().questions, 25);
          startFilteredQuiz({}, sprint);
          showToast('智能薄弱题冲刺已启动 ⚡');
        } else if (m === 'exam') switchView('exam');
        else if (m === 'labs') switchView('labs');
      });
    });

    // Core Problem Filters
    $$('[data-core-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('[data-core-filter]').forEach(x => x.classList.toggle('active', x === btn));
        app.coreBatchFilter = btn.dataset.coreFilter;
        renderCoreList(AnalogEngine.computeStats(app.state, getData().questions, getData().coreProblems));
      });
    });
    $('#coreSearchInput').addEventListener('input', e => {
      app.coreSearch = e.target.value;
      renderCoreList(AnalogEngine.computeStats(app.state, getData().questions, getData().coreProblems));
    });

    // Quiz Filters
    const onQuizFilterChange = () => {
      app.quizFilter.chapter = $('#fChapter').value;
      if ($('#fSource')) app.quizFilter.source = $('#fSource').value;
      app.quizFilter.type = $('#fType').value;
      app.quizFilter.variant = $('#fVariant').value;
      app.quizFilter.status = $('#fStatus').value;
      app.quizFilter.search = $('#fSearch').value;
      applyQuizFilters(false);
      renderQuizWorkbench();
    };
    ['#fChapter', '#fSource', '#fType', '#fVariant', '#fStatus'].forEach(id => { if ($(id)) $(id).addEventListener('change', onQuizFilterChange); });
    $('#fSearch').addEventListener('input', onQuizFilterChange);
    $('#btnShuffleQuiz').addEventListener('click', () => {
      applyQuizFilters(true);
      renderQuizWorkbench();
      showToast('已随机打乱题序 🔀');
    });

    // Global & Quiz Keyboard Shortcuts
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        $('#lightbox').classList.remove('open');
        toggleFormulaDrawer(false);
        closeGlobalSearch();
        const hm = $('#helpModal');
        if (hm) hm.classList.add('hidden');
        return;
      }
      const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
      if (!typing) {
        if (e.key === '/') {
          e.preventDefault();
          openGlobalSearch();
          return;
        }
        if (e.key === 't' || e.key === 'T') {
          e.preventDefault();
          toggleFormulaDrawer();
          return;
        }
        if (e.key === '?') {
          e.preventDefault();
          const hm = $('#helpModal');
          if (hm) hm.classList.toggle('hidden');
          return;
        }
      }
      if (app.view !== 'quiz' || !app.quizList.length || typing) return;

      const q = app.quizList[app.quizIndex];
      const sess = app.quizSessionAnswers[q.id];
      if (e.key === 'ArrowRight') {
        if (app.quizIndex < app.quizList.length - 1) { app.quizIndex++; app.multiTemp = []; renderCurrentQuestion(); renderQuizSidebar(); }
      } else if (e.key === 'ArrowLeft') {
        if (app.quizIndex > 0) { app.quizIndex--; app.multiTemp = []; renderCurrentQuestion(); renderQuizSidebar(); }
      } else if (e.key === 'Enter' && sess?.submitted) {
        if (app.quizIndex < app.quizList.length - 1) { app.quizIndex++; app.multiTemp = []; renderCurrentQuestion(); renderQuizSidebar(); }
      } else if (!sess?.submitted && ['1', '2', '3', '4', '5'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (q.type === 'single' && q.options && idx < q.options.length) {
          submitQuizAnswer(q, idx);
        } else if (q.type === 'judge' && idx < 2) {
          submitQuizAnswer(q, idx === 0);
        }
      }
    });
  }

  /* ---------- Handle URL Deep Links (?ch=2 or ?core=c2-p2-7 or ?view=labs) ---------- */
  function handleDeepLink() {
    const params = new URLSearchParams(location.search);
    const core = params.get('core');
    const ch = params.get('ch');
    const view = params.get('view');
    if (core && getData().coreProblems.some(c => c.id === core)) {
      startFilteredQuiz({ coreId: core });
    } else if (ch && Number(ch) >= 1 && Number(ch) <= 7) {
      startFilteredQuiz({ chapter: Number(ch) });
    } else if (view && ['overview', 'quiz', 'labs', 'exam', 'wrong'].includes(view)) {
      if (view === 'quiz') applyQuizFilters(false);
      switchView(view);
    } else {
      renderOverview();
    }
  }

  /* ---------- Boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initModals();
    initNavigationAndControls();
    AnalogLabs.startHeroScope($('#heroScopeCanvas'));
    handleDeepLink();
  });
})();
