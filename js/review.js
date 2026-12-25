/* ==========================================================================
   Analog Electronics Precision Lab · Review Lecture Notes Controller
   ========================================================================== */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function fmt(s) {
    return esc(s)
      .replace(/`([^`\n]+)`/g, '<code class="mono">$1</code>')
      .replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
  }

  function renderMath(el) {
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
  }

  document.addEventListener('DOMContentLoaded', () => {
    // 3-theme chips (Light / Sepia / Dark) aligned with prob-review/review.html
    const applyRTheme = t => {
      document.documentElement.dataset.theme = t;
      $$('[data-rtheme]').forEach(b => b.classList.toggle('active', b.dataset.rtheme === t));
      try { localStorage.setItem('analog-theme', t); } catch {}
    };
    applyRTheme(document.documentElement.dataset.theme || 'light');
    $$('[data-rtheme]').forEach(b => b.addEventListener('click', () => applyRTheme(b.dataset.rtheme)));

    // Font size A- / A+
    let curFs = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fs')) || 15.5;
    const setFs = v => {
      curFs = Math.max(13, Math.min(20, v));
      document.documentElement.style.setProperty('--fs', curFs + 'px');
      try { localStorage.setItem('analog-review-fs', String(curFs)); } catch {}
    };
    const fd = $('#fontDown'), fu = $('#fontUp');
    if (fd) fd.addEventListener('click', () => setFs(curFs - 1));
    if (fu) fu.addEventListener('click', () => setFs(curFs + 1));

    // Top reading progress bar
    const readBar = $('#readBar');
    if (readBar) {
      const updateBar = () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        readBar.style.width = Math.min(100, Math.max(0, (window.scrollY / max) * 100)) + '%';
      };
      window.addEventListener('scroll', updateBar, { passive: true });
      updateBar();
    }

    const d = window.ANALOG_DATA || {};
    const notes = d.reviewNotes || [];
    const cores = d.coreProblems || [];

    // Build TOC
    $('#tocList').innerHTML = notes.map(n => `
      <li><a class="toc-link" href="#ch-${n.chapter}" data-toc="${n.chapter}">
        <span class="num">0${n.chapter}</span><span>${esc(n.title)}</span>
      </a></li>
    `).join('');

    // Build Lecture Chapters
    const main = $('#notesMain');
    main.innerHTML = notes.map(n => {
      const chCores = cores.filter(c => c.chapter === n.chapter);
      const ideasHtml = (n.coreIdeas || []).map(idea => `
        <div class="idea-card">
          <h3>${esc(idea.heading)}</h3>
          <p>${fmt(idea.body)}</p>
          ${(idea.formulas || []).map(f => `<div class="idea-formula">${fmt(f)}</div>`).join('')}
          ${idea.tips ? `<div class="idea-tip">💡 ${fmt(idea.tips)}</div>` : ''}
        </div>
      `).join('');

      const methodsHtml = (n.methods || []).map(m => `
        <div class="method-box">
          <h4>🛠️ 解题通法 · ${esc(m.title)}</h4>
          <ol>${(m.steps || []).map(st => `<li>${fmt(st)}</li>`).join('')}</ol>
        </div>
      `).join('');

      const tableHtml = n.compareTable && n.compareTable.headers ? `
        <div class="compare-wrap">
          <table class="compare-table">
            <thead><tr>${n.compareTable.headers.map(h => `<th>${fmt(h)}</th>`).join('')}</tr></thead>
            <tbody>${(n.compareTable.rows || []).map(row => `<tr>${row.map(c => `<td>${fmt(c)}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>
      ` : '';

      const trapsHtml = (n.traps && n.traps.length) ? `
        <div class="trap-list">
          <h4>⚠️ 本章高频易错点与避坑清单</h4>
          <ul>${n.traps.map(t => `<li>${fmt(t)}</li>`).join('')}</ul>
        </div>
      ` : '';

      const chHwCount = chCores.filter(c => c.hwTag !== '课本拓展').length;
      const chSuppCount = chCores.length - chHwCount;
      const coresHtml = chCores.length ? `
        <div class="note-cores">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
            <h4 style="margin:0;font-size:15px">📌 本章母题全解（${chHwCount} 道作业核心 + ${chSuppCount} 道课本拓展）</h4>
            <a class="btn btn-primary btn-sm no-print" href="index.html?ch=${n.chapter}">刷第 ${n.chapter} 章改编题库 →</a>
          </div>
          ${chCores.map(cp => `
            <details class="note-core-item">
              <summary class="note-core-summary">
                <span><span class="tag ${cp.hwTag === '课本拓展' ? 'cobalt' : 'hw'}" style="margin-right:8px">${esc(cp.hwTag === '课本拓展' ? '拓展 · ' + cp.code : cp.code)}</span>${esc(cp.title)}</span>
                <span style="font-size:12px;color:var(--muted)">展开精解 ▾</span>
              </summary>
              <div class="note-core-detail">
                <p style="margin-top:12px"><b>原题：</b>${fmt(cp.prompt)}</p>
                ${(cp.images || []).map(src => `
                  <div class="circuit-box compact"><span class="circuit-zoom-hint">点击放大</span><img src="${esc(src)}" alt="${esc(cp.code)}" loading="lazy"></div>
                `).join('')}
                <p><b>标准解答：</b>${fmt(cp.solution)}</p>
                ${cp.pitfall ? `<div class="core-pitfall">⚡ ${fmt(cp.pitfall)}</div>` : ''}
                <div style="margin-top:10px" class="no-print">
                  <a class="btn btn-secondary btn-sm" href="index.html?core=${encodeURIComponent(cp.id)}">专项刷此母题改编题 →</a>
                </div>
              </div>
            </details>
          `).join('')}
        </div>
      ` : '';

      return `
        <section class="note-chapter" id="ch-${n.chapter}">
          <div class="note-ch-head">
            <div>
              <span class="tag hw">CHAPTER 0${n.chapter} · ${esc(n.readingTime || '核心精讲')}</span>
              <h2>${esc(n.title)}</h2>
              <div class="sub">${esc(n.subtitle || '')}</div>
            </div>
            <a class="btn btn-secondary btn-sm no-print" href="index.html?ch=${n.chapter}">直达本章刷题 ↗</a>
          </div>
          <div class="idea-grid">${ideasHtml}</div>
          ${methodsHtml}
          ${tableHtml}
          ${trapsHtml}
          ${coresHtml}
        </section>
      `;
    }).join('');

    renderMath(main);

    // Circuit Lightbox
    const lb = $('#lightbox');
    document.addEventListener('click', e => {
      const box = e.target.closest('.circuit-box');
      if (box) {
        const img = box.querySelector('img');
        if (img) {
          $('#lbImg').src = img.src;
          $('#lbCap').textContent = img.alt || '';
          lb.classList.add('open');
        }
      } else if (e.target === lb || e.target.closest('#lbClose')) {
        lb.classList.remove('open');
      }
    });

    // Search filter
    const searchInput = $('#noteSearch');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        const kw = searchInput.value.trim().toLowerCase();
        $$('.note-chapter').forEach(sec => {
          sec.style.display = (!kw || sec.textContent.toLowerCase().includes(kw)) ? '' : 'none';
        });
      });
    }

    // Scroll-spy TOC
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          const id = en.target.id.replace('ch-', '');
          $$('.toc-link').forEach(a => a.classList.toggle('active', a.dataset.toc === id));
        }
      });
    }, { rootMargin: '-20% 0px -65% 0px' });
    $$('.note-chapter').forEach(sec => io.observe(sec));
  });
})();
