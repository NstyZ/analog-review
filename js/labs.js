/* ==========================================================================
   Analog Electronics Precision Lab · 4 Interactive Canvas Oscilloscope Labs
   ========================================================================== */
(function () {
  function setupCanvas(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(260, Math.floor(rect.width));
    const h = Math.max(140, Math.floor(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function drawGraticule(ctx, w, h, cols = 8, rows = 6) {
    ctx.fillStyle = '#070b11';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
    ctx.lineWidth = 1;
    for (let i = 1; i < cols; i++) {
      const x = Math.round((w * i) / cols) + 0.5;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let j = 1; j < rows; j++) {
      const y = Math.round((h * j) / rows) + 0.5;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    // Center crosshair
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.34)';
    ctx.beginPath();
    ctx.moveTo(0, Math.round(h / 2) + 0.5); ctx.lineTo(w, Math.round(h / 2) + 0.5);
    ctx.stroke();
  }

  /* ---------- Hero Mini Live Oscilloscope (4 Interactive Modes) ---------- */
  let heroScopeMode = 'normal';
  function setHeroScopeMode(mode) {
    heroScopeMode = mode || 'normal';
  }
  function startHeroScope(canvas) {
    if (!canvas) return;
    let phase = 0;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function frame() {
      if (canvas.offsetParent !== null) {
        const { ctx, w, h } = setupCanvas(canvas);
        drawGraticule(ctx, w, h, 8, 4);
        const mid = h / 2;

        // CH2: input sine (cyan)
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let x = 0; x < w; x++) {
          const t = (x / w) * Math.PI * 4 + phase;
          const y = mid - Math.sin(t) * (h * 0.16);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // CH1: mode-dependent output (amber)
        let statusText = 'TRIG: AUTO  |  Av = -115 (180° INV · 线性无失真)';
        ctx.save();
        ctx.strokeStyle = heroScopeMode === 'normal' ? '#f59e0b' : (heroScopeMode === 'hyst' ? '#34d399' : '#fb7185');
        ctx.shadowColor = heroScopeMode === 'normal' ? 'rgba(245, 158, 11, 0.55)' : (heroScopeMode === 'hyst' ? 'rgba(52, 211, 153, 0.5)' : 'rgba(251, 113, 133, 0.5)');
        ctx.shadowBlur = 8;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        let hystOut = 1;
        for (let x = 0; x < w; x++) {
          const t = (x / w) * Math.PI * 4 + phase;
          const s = Math.sin(t);
          let out = -s * (h * 0.36);
          if (heroScopeMode === 'cutoff') {
            statusText = 'CLIP: TOP (截止失真 · Q点偏低 → 应减小 Rb)';
            out = Math.min(h * 0.17, -s * (h * 0.38));
          } else if (heroScopeMode === 'sat') {
            statusText = 'CLIP: BOT (饱和失真 · Q点偏高 → 应增大 Rb)';
            out = Math.max(-h * 0.17, -s * (h * 0.38));
          } else if (heroScopeMode === 'hyst') {
            statusText = 'COMP: SCHMITT (反相滞回比较 · ΔU_T = 2V)';
            if (s > 0.35) hystOut = -1;
            else if (s < -0.35) hystOut = 1;
            out = hystOut * (h * 0.31);
          }
          const y = mid - out;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();

        // Legend overlay
        ctx.font = '10.5px "JetBrains Mono", Consolas, monospace';
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(statusText, 10, h - 9);
      }
      if (!reduced) {
        phase += 0.025;
        requestAnimationFrame(frame);
      }
    }
    frame();
  }

  /* ==========================================================================
     Main 4-Lab Controller
     ========================================================================== */
  const labState = {
    activeLab: 'ce-amp',
    // Lab 1: Diode / Zener / BJT Switch
    l1Mode: 'zener', // 'rect' | 'zener' | 'bjt'
    l1Ui: 15,
    l1R: 1.0,        // kOhm
    l1RL: 0.5,       // kOhm (0 = open load!)
    l1Uz: 6,
    l1Vbb: 1.0,      // for BJT switch (P1.10)
    l1Rb: 5,         // kOhm
    l1Beta: 50,
    // Lab 2: CE Amp Q-point & Clipping
    l2Coupling: 'direct', // 'direct' (P2.4/P2.7) | 'rc'
    l2Vcc: 12,
    l2Vbb: 1.0,
    l2Rb: 15,        // kOhm
    l2Rc: 3.0,       // kOhm
    l2RL: 3.0,       // kOhm (999 = infinite)
    l2Beta: 100,
    l2Uim: 25,       // mV peak
    // Lab 3: Feedback & Bode
    l3Type: 'vs',    // 'vs' | 'vp' | 'cs' | 'cp'
    l3A0dB: 60,      // open loop gain dB (1000)
    l3F: 0.01,       // feedback factor
    l3fL: 100,       // Hz
    l3fH: 10,        // kHz
    // Lab 4: Integrator / Comparator / Rect Wave
    l4Mode: 'comp',  // 'integ' | 'comp' | 'rectgen'
    l4CompType: 'hyst', // 'single' | 'hyst' | 'window'
    l4R: 100,        // kOhm (integrator)
    l4C: 0.1,        // uF
    l4R1: 10,        // kOhm (P7.17)
    l4R2: 20,        // kOhm (P7.17)
    l4F: 0.5,        // feedback divider (P7.17)
  };

  function renderLabContainer(root) {
    if (!root) return;
    const tabs = [
      { id: 'ce-amp', label: '① 共射放大 Q 点与失真示波器', sub: 'Ch2 习题 2.4 / 2.6 / 2.7' },
      { id: 'diode', label: '② 二极管·稳压管·三极管状态台', sub: 'Ch1 习题 1.2 / 1.6 / 1.10' },
      { id: 'feedback', label: '③ 负反馈组态与波特图展宽仪', sub: 'Ch4 & Ch5 习题 4.2 / 5.10 / 5.11' },
      { id: 'wave', label: '④ 积分·滞回比较·矩形波示波器', sub: 'Ch6 & Ch7 习题 6.11 / 7.14 / 7.17' },
    ];

    root.innerHTML = `
      <div class="lab-tabs" role="tablist">
        ${tabs.map(t => `
          <button class="lab-tab ${labState.activeLab === t.id ? 'active' : ''}" data-lab="${t.id}" type="button">
            <div>${t.label}</div>
            <div style="font-size:11px;opacity:.75;font-weight:500">${t.sub}</div>
          </button>
        `).join('')}
      </div>
      <div class="lab-workbench" id="labWorkbench"></div>
    `;

    root.querySelectorAll('.lab-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        labState.activeLab = btn.dataset.lab;
        renderLabContainer(root);
      });
    });

    const wb = root.querySelector('#labWorkbench');
    if (labState.activeLab === 'ce-amp') mountLabCE(wb);
    else if (labState.activeLab === 'diode') mountLabDiode(wb);
    else if (labState.activeLab === 'feedback') mountLabFeedback(wb);
    else mountLabWave(wb);
  }

  /* ---------- LAB 2 (Default #1): CE Amp Q-Point, Load Lines & Clipping ---------- */
  function mountLabCE(wb) {
    wb.innerHTML = `
      <div class="lab-controls">
        <h3>共射放大电路参数台</h3>
        <div class="lab-presets">
          <button class="pill-btn" data-preset="p24-empty">习题2.4 空载</button>
          <button class="pill-btn" data-preset="p24-load">习题2.4 带载3kΩ</button>
          <button class="pill-btn" data-preset="cutoff">演示截止失真</button>
          <button class="pill-btn" data-preset="sat">演示饱和失真</button>
        </div>
        <div class="ctrl-group">
          <div class="ctrl-label"><span>耦合方式</span><b id="vCpl">${labState.l2Coupling === 'direct' ? '直接耦合 (如P2.4)' : '阻容耦合'}</b></div>
          <div style="display:flex;gap:6px">
            <button class="pill-btn ${labState.l2Coupling === 'direct' ? 'active' : ''}" data-cpl="direct" style="flex:1">直接耦合</button>
            <button class="pill-btn ${labState.l2Coupling === 'rc' ? 'active' : ''}" data-cpl="rc" style="flex:1">阻容耦合</button>
          </div>
        </div>
        <div class="ctrl-group">
          <div class="ctrl-label"><span>电源电压 Vcc</span><b id="vVcc">${labState.l2Vcc} V</b></div>
          <input type="range" id="sVcc" min="6" max="18" step="1" value="${labState.l2Vcc}">
        </div>
        <div class="ctrl-group">
          <div class="ctrl-label"><span>基极电阻 Rb (Vbb=1V)</span><b id="vRb">${labState.l2Rb} kΩ</b></div>
          <input type="range" id="sRb" min="7" max="45" step="1" value="${labState.l2Rb}">
        </div>
        <div class="ctrl-group">
          <div class="ctrl-label"><span>集电极电阻 Rc</span><b id="vRc">${labState.l2Rc} kΩ</b></div>
          <input type="range" id="sRc" min="1" max="6" step="0.5" value="${labState.l2Rc}">
        </div>
        <div class="ctrl-group">
          <div class="ctrl-label"><span>负载电阻 RL (右端=∞)</span><b id="vRL">${labState.l2RL >= 50 ? '∞ (空载)' : labState.l2RL + ' kΩ'}</b></div>
          <input type="range" id="sRL" min="1" max="50" step="1" value="${labState.l2RL}">
        </div>
        <div class="ctrl-group">
          <div class="ctrl-label"><span>输入正弦幅值 Uim</span><b id="vUim">${labState.l2Uim} mV</b></div>
          <input type="range" id="sUim" min="5" max="80" step="1" value="${labState.l2Uim}">
        </div>
      </div>

      <div class="lab-display">
        <div class="lab-canvases">
          <div class="lab-canvas-card">
            <div class="lab-canvas-title"><span>输出特性曲线 & 交/直流负载线</span><span style="color:#34d399">● Q点动态轨迹</span></div>
            <canvas id="ceLoadCanvas"></canvas>
          </div>
          <div class="lab-canvas-card">
            <div class="lab-canvas-title"><span>双踪示波器 u_i(t) & u_o(t)</span><span>CH1:输出(橙) CH2:输入(蓝)</span></div>
            <canvas id="ceScopeCanvas"></canvas>
          </div>
        </div>
        <div class="lab-metrics" id="ceMetrics"></div>
        <div class="lab-status-banner" id="ceBanner"></div>
      </div>
    `;

    function update() {
      const Vcc = labState.l2Vcc;
      const Vbb = 1.0;
      const Ube = 0.7;
      const Uces = 0.7;
      const Rb = labState.l2Rb; // kOhm
      const Rc = labState.l2Rc; // kOhm
      const RL = labState.l2RL >= 50 ? Infinity : labState.l2RL;
      const beta = labState.l2Beta;
      const Uim = labState.l2Uim; // mV

      const Ibq = Math.max(0, ((Vbb - Ube) / Rb) * 1000); // uA
      const RLpar = Number.isFinite(RL) ? (Rc * RL) / (Rc + RL) : Rc;

      let VccEff = Vcc;
      let RcDC = Rc;
      if (labState.l2Coupling === 'direct' && Number.isFinite(RL)) {
        VccEff = Vcc * (RL / (Rc + RL));
        RcDC = RLpar;
      }

      const Icsat = Math.max(0.01, (VccEff - Uces) / RcDC); // mA
      const Icq = Math.min((beta * Ibq) / 1000, Icsat);     // mA
      const Uceq = Math.max(Uces, VccEff - Icq * RcDC);     // V

      // Small signal params
      const rbe = 0.2 + (1 + beta) * (0.026 / Math.max(Icq, 0.05)); // kOhm
      const Au = -(beta * RLpar) / rbe;

      // Max undistorted output peak along AC load line
      const maxPosSwing = labState.l2Coupling === 'direct' ? (VccEff - Uceq) : Icq * RLpar;
      const maxNegSwing = Math.max(0, Uceq - Uces);
      const UomPeak = Math.max(0, Math.min(maxPosSwing, maxNegSwing));
      const UomRMS = UomPeak / Math.SQRT2;

      const idealPeakOut = Math.abs(Au) * (Uim / 1000);
      const clipTop = idealPeakOut > maxPosSwing + 0.05;
      const clipBot = idealPeakOut > maxNegSwing + 0.05;

      // Draw Load Line Canvas
      const loadC = wb.querySelector('#ceLoadCanvas');
      const { ctx, w, h } = setupCanvas(loadC);
      drawGraticule(ctx, w, h, 6, 5);
      const pad = { l: 38, r: 16, t: 18, b: 28 };
      const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
      const maxV = Math.max(14, Vcc + 2);
      const maxI = Math.max(5, Math.ceil(Vcc / Rc) + 1);
      const toX = v => pad.l + (v / maxV) * pw;
      const toY = i => pad.t + ph - (i / maxI) * ph;

      // Axes
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(pad.l, pad.t); ctx.lineTo(pad.l, pad.t + ph); ctx.lineTo(pad.l + pw, pad.t + ph); ctx.stroke();
      ctx.fillStyle = '#94a3b8'; ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText('iC/mA', 4, pad.t - 5);
      ctx.fillText('uCE/V', w - 38, h - 6);
      for (let v = 0; v <= maxV; v += 4) ctx.fillText(String(v), toX(v) - 4, pad.t + ph + 14);
      const iStep = Math.max(1, Math.ceil(maxI / 4));
      for (let i = iStep; i <= maxI; i += iStep) {
        const yy = toY(i);
        if (yy > pad.t + 10) ctx.fillText(String(i), 10, yy + 3);
      }

      // Output characteristics (Ib = 10, 20, 30, 40 uA)
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)'; ctx.lineWidth = 1;
      [1, 2, 3, 4].forEach(ic => {
        if (ic > maxI) return;
        ctx.beginPath();
        ctx.moveTo(toX(0), toY(0));
        ctx.quadraticCurveTo(toX(0.5), toY(ic), toX(1.2), toY(ic));
        ctx.lineTo(toX(maxV - 0.5), toY(ic));
        ctx.stroke();
        ctx.fillStyle = 'rgba(148, 163, 184, 0.72)';
        ctx.fillText(`${ic * 10}μA`, toX(maxV - 2.3), toY(ic) - 3);
      });

      // DC Load Line
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(Math.min(maxI, VccEff / RcDC)));
      ctx.lineTo(toX(VccEff), toY(0));
      ctx.stroke();

      // AC Load Line (if RC coupled and RL finite)
      if (labState.l2Coupling === 'rc' && Number.isFinite(RL)) {
        const uMaxAC = Uceq + Icq * RLpar;
        const iMaxAC = Icq + Uceq / RLpar;
        ctx.strokeStyle = '#f59e0b'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(toX(0), toY(Math.min(maxI, iMaxAC)));
        ctx.lineTo(toX(Math.min(maxV, uMaxAC)), toY(0));
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Q point dot
      ctx.fillStyle = '#34d399';
      ctx.beginPath(); ctx.arc(toX(Uceq), toY(Icq), 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#34d399';
      ctx.fillText(`Q(${Uceq.toFixed(1)}V, ${Icq.toFixed(2)}mA)`, Math.min(w - 110, toX(Uceq) + 8), Math.max(24, toY(Icq) - 8));

      // Draw Oscilloscope Canvas
      const scopeC = wb.querySelector('#ceScopeCanvas');
      const sc = setupCanvas(scopeC);
      drawGraticule(sc.ctx, sc.w, sc.h, 8, 6);
      const mid = sc.h / 2;
      const vScale = (sc.h * 0.42) / Math.max(6, VccEff);

      // CH2 Input (scaled up visibly)
      sc.ctx.strokeStyle = '#38bdf8'; sc.ctx.lineWidth = 1.6;
      sc.ctx.beginPath();
      for (let x = 0; x < sc.w; x++) {
        const t = (x / sc.w) * Math.PI * 4;
        const y = mid - Math.sin(t) * (Uim / 80) * (sc.h * 0.28);
        if (x === 0) sc.ctx.moveTo(x, y); else sc.ctx.lineTo(x, y);
      }
      sc.ctx.stroke();

      // CH1 Output u_o(t) with realistic cutoff/saturation clipping
      sc.ctx.strokeStyle = (clipTop || clipBot) ? '#f87171' : '#f59e0b';
      sc.ctx.lineWidth = 2.4;
      sc.ctx.beginPath();
      for (let x = 0; x < sc.w; x++) {
        const t = (x / sc.w) * Math.PI * 4;
        let uo = -idealPeakOut * Math.sin(t);
        if (uo > maxPosSwing) uo = maxPosSwing;
        if (uo < -maxNegSwing) uo = -maxNegSwing;
        const y = mid - uo * vScale;
        if (x === 0) sc.ctx.moveTo(x, y); else sc.ctx.lineTo(x, y);
      }
      sc.ctx.stroke();

      // Clipping limits dashed lines
      sc.ctx.strokeStyle = 'rgba(248, 113, 113, 0.35)'; sc.ctx.setLineDash([3, 3]); sc.ctx.lineWidth = 1;
      sc.ctx.beginPath();
      sc.ctx.moveTo(0, mid - maxPosSwing * vScale); sc.ctx.lineTo(sc.w, mid - maxPosSwing * vScale);
      sc.ctx.moveTo(0, mid + maxNegSwing * vScale); sc.ctx.lineTo(sc.w, mid + maxNegSwing * vScale);
      sc.ctx.stroke(); sc.ctx.setLineDash([]);

      wb.querySelector('#ceMetrics').innerHTML = `
        <div class="readout green"><b>${Ibq.toFixed(1)} μA</b><span>静态 I_BQ</span></div>
        <div class="readout green"><b>${Icq.toFixed(2)} mA</b><span>静态 I_CQ</span></div>
        <div class="readout cyan"><b>${Uceq.toFixed(2)} V</b><span>静态 U_CEQ</span></div>
        <div class="readout amber"><b>${Au.toFixed(1)}</b><span>电压放大倍数 A_u</span></div>
        <div class="readout"><b>${UomRMS.toFixed(2)} V</b><span>最大不失真有效值 U_om</span></div>
      `;

      const banner = wb.querySelector('#ceBanner');
      if (clipTop && clipBot) {
        banner.className = 'lab-status-banner danger';
        banner.innerHTML = '⚠️ <b>双向失真！</b>输入幅值过大，输出波形顶部（截止）与底部（饱和）同时削平。请减小输入信号 U_im 或增大电源电压 V_CC。';
      } else if (clipTop) {
        banner.className = 'lab-status-banner danger';
        banner.innerHTML = '⚠️ <b>顶部失真（截止失真）！</b>Q 点偏低（I_CQ 过小），输出正半周撞上截止区。解决：<b>减小 R_b</b> 以抬高 Q 点（对应课本失真判断高频考点）。';
      } else if (clipBot) {
        banner.className = 'lab-status-banner danger';
        banner.innerHTML = '⚠️ <b>底部失真（饱和失真）！</b>Q 点偏高（U_CEQ 过小），输出负半周进入饱和区。解决：<b>增大 R_b</b> 或减小 R_c 以降低 Q 点。';
      } else {
        banner.className = 'lab-status-banner';
        banner.innerHTML = `✅ <b>线性无失真放大</b> · 输出峰值 ${idealPeakOut.toFixed(2)} V ≤ 允许摆幅 ${UomPeak.toFixed(2)} V。${labState.l2Coupling === 'direct' && Number.isFinite(RL) ? '注意：直接耦合接入 R_L 后，等效电源 V\'_CC=' + VccEff.toFixed(1) + 'V、R\'_c=' + RcDC.toFixed(2) + 'kΩ，Q 点随负载同步下移（正如习题 2.4 / 2.7）！' : ''}`;
      }
    }

    const bind = (id, key, labelId, fmt) => {
      const el = wb.querySelector('#' + id);
      el.addEventListener('input', () => {
        labState[key] = parseFloat(el.value);
        wb.querySelector('#' + labelId).textContent = fmt(labState[key]);
        update();
      });
    };
    bind('sVcc', 'l2Vcc', 'vVcc', v => v + ' V');
    bind('sRb', 'l2Rb', 'vRb', v => v + ' kΩ');
    bind('sRc', 'l2Rc', 'vRc', v => v + ' kΩ');
    bind('sRL', 'l2RL', 'vRL', v => v >= 50 ? '∞ (空载)' : v + ' kΩ');
    bind('sUim', 'l2Uim', 'vUim', v => v + ' mV');

    wb.querySelectorAll('[data-cpl]').forEach(b => b.addEventListener('click', () => {
      labState.l2Coupling = b.dataset.cpl;
      mountLabCE(wb);
    }));
    wb.querySelectorAll('[data-preset]').forEach(b => b.addEventListener('click', () => {
      const p = b.dataset.preset;
      if (p === 'p24-empty') Object.assign(labState, { l2Coupling: 'direct', l2Vcc: 12, l2Rb: 15, l2Rc: 3, l2RL: 50, l2Uim: 20 });
      if (p === 'p24-load') Object.assign(labState, { l2Coupling: 'direct', l2Vcc: 12, l2Rb: 15, l2Rc: 3, l2RL: 3, l2Uim: 20 });
      if (p === 'cutoff') Object.assign(labState, { l2Coupling: 'rc', l2Vcc: 12, l2Rb: 38, l2Rc: 3, l2RL: 50, l2Uim: 45 });
      if (p === 'sat') Object.assign(labState, { l2Coupling: 'rc', l2Vcc: 12, l2Rb: 9, l2Rc: 3, l2RL: 50, l2Uim: 45 });
      mountLabCE(wb);
    }));

    update();
  }

  /* ---------- LAB 1: Diode / Zener / BJT Operating Region ---------- */
  function mountLabDiode(wb) {
    wb.innerHTML = `
      <div class="lab-controls">
        <h3>半导体器件状态实验台</h3>
        <div class="lab-presets">
          <button class="pill-btn ${labState.l1Mode === 'zener' ? 'active' : ''}" data-m="zener">稳压管 (习题1.6)</button>
          <button class="pill-btn ${labState.l1Mode === 'rect' ? 'active' : ''}" data-m="rect">半波限幅 (习题1.2)</button>
          <button class="pill-btn ${labState.l1Mode === 'bjt' ? 'active' : ''}" data-m="bjt">三极管状态 (习题1.10)</button>
        </div>
        ${labState.l1Mode === 'zener' ? `
          <div class="ctrl-group">
            <div class="ctrl-label"><span>输入直流电压 U_I</span><b id="dUi">${labState.l1Ui} V</b></div>
            <input type="range" id="sdUi" min="4" max="40" step="1" value="${labState.l1Ui}">
          </div>
          <div class="ctrl-group">
            <div class="ctrl-label"><span>限流电阻 R</span><b id="dR">${labState.l1R} kΩ</b></div>
            <input type="range" id="sdR" min="0.5" max="3" step="0.1" value="${labState.l1R}">
          </div>
          <div class="ctrl-group">
            <div class="ctrl-label"><span>负载电阻 R_L (右端=开路!)</span><b id="dRL">${labState.l1RL >= 5 ? '∞ (负载开路)' : labState.l1RL + ' kΩ'}</b></div>
            <input type="range" id="sdRL" min="0.2" max="5" step="0.1" value="${labState.l1RL}">
          </div>
          <div class="lab-presets">
            <button class="pill-btn" data-zp="10">U_I=10V</button>
            <button class="pill-btn" data-zp="15">U_I=15V</button>
            <button class="pill-btn" data-zp="35">U_I=35V</button>
            <button class="pill-btn" data-zp="open">35V 空载故障</button>
          </div>
        ` : labState.l1Mode === 'rect' ? `
          <div class="ctrl-group">
            <div class="ctrl-label"><span>正弦幅值 U_m</span><b id="dUi">${labState.l1Ui} V</b></div>
            <input type="range" id="sdUi" min="2" max="15" step="1" value="${labState.l1Ui}">
          </div>
          <div class="ctrl-group">
            <div class="ctrl-label"><span>二极管导通压降 U_D</span><b id="dR">${labState.l1R === 0 ? '0 V (理想)' : '0.7 V (硅管)'}</b></div>
            <div style="display:flex;gap:6px">
              <button class="pill-btn ${labState.l1R === 0 ? 'active' : ''}" data-ud="0" style="flex:1">理想 0 V</button>
              <button class="pill-btn ${labState.l1R > 0 ? 'active' : ''}" data-ud="0.7" style="flex:1">硅管 0.7 V</button>
            </div>
          </div>
        ` : `
          <div class="ctrl-group">
            <div class="ctrl-label"><span>输入电压 V_BB</span><b id="dVbb">${labState.l1Vbb.toFixed(1)} V</b></div>
            <input type="range" id="sdVbb" min="0" max="5" step="0.1" value="${labState.l1Vbb}">
          </div>
          <div class="ctrl-group">
            <div class="ctrl-label"><span>基极电阻 R_b (V_CC=12V, R_c=1kΩ)</span><b id="dRb">${labState.l1Rb} kΩ</b></div>
            <input type="range" id="sdRb" min="1" max="15" step="0.5" value="${labState.l1Rb}">
          </div>
          <div class="lab-presets">
            <button class="pill-btn" data-bp="0">V_BB=0V (截止)</button>
            <button class="pill-btn" data-bp="1">V_BB=1V (放大)</button>
            <button class="pill-btn" data-bp="3">V_BB=3V (饱和)</button>
          </div>
        `}
      </div>

      <div class="lab-display">
        <div class="lab-canvases single">
          <div class="lab-canvas-card">
            <div class="lab-canvas-title"><span id="dTitle">特性响应曲线 / 实时示波器</span><span id="dSub">U_Z = 6V, I_Zmin = 5mA, I_Zmax = 25mA</span></div>
            <canvas id="diodeCanvas"></canvas>
          </div>
        </div>
        <div class="lab-metrics" id="dMetrics"></div>
        <div class="lab-status-banner" id="dBanner"></div>
      </div>
    `;

    function draw() {
      const c = wb.querySelector('#diodeCanvas');
      const { ctx, w, h } = setupCanvas(c);
      drawGraticule(ctx, w, h, 8, 5);
      const metrics = wb.querySelector('#dMetrics');
      const banner = wb.querySelector('#dBanner');

      if (labState.l1Mode === 'zener') {
        const Ui = labState.l1Ui, R = labState.l1R, RL = labState.l1RL >= 5 ? Infinity : labState.l1RL;
        const Uz = 6, IzMin = 5, IzMax = 25;
        const uOpen = Number.isFinite(RL) ? Ui * (RL / (R + RL)) : Ui;
        let Uo, Ir, Il, Iz, status, danger = false;
        if (uOpen < Uz) {
          Uo = uOpen; Ir = (Ui - Uo) / R; Il = Number.isFinite(RL) ? Uo / RL : 0; Iz = 0;
          status = `稳压管未击穿（分压 ${uOpen.toFixed(2)}V < 6V），处于截止状态，电路仅作电阻分压。`;
        } else {
          Uo = Uz; Ir = (Ui - Uz) / R; Il = Number.isFinite(RL) ? Uz / RL : 0; Iz = Ir - Il;
          if (Iz > IzMax) {
            danger = true;
            status = `🔥 过流烧毁告警！I_Z = ${Iz.toFixed(1)} mA > I_Zmax (25 mA)！负载开路或输入过高会导致稳压管功耗超标损坏（习题 1.6 第(2)问核心考点）！`;
          } else if (Iz < IzMin) {
            status = `⚠️ 临界弱稳压：I_Z = ${Iz.toFixed(1)} mA < I_Zmin (5 mA)，稳压效果变差，需提高 U_I 或减小 R。`;
          } else {
            status = `✅ 正常稳压区：I_Z = ${Iz.toFixed(1)} mA ∈ [5, 25] mA，输出稳定钳位在 U_O = 6.00 V。`;
          }
        }
        // Plot Uo vs Ui transfer curve
        const pad = { l: 42, r: 20, t: 20, b: 30 };
        const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
        const toX = v => pad.l + (v / 42) * pw;
        const toY = v => pad.t + ph - (v / 10) * ph;
        ctx.strokeStyle = '#64748b'; ctx.beginPath(); ctx.moveTo(pad.l, pad.t); ctx.lineTo(pad.l, pad.t + ph); ctx.lineTo(pad.l + pw, pad.t + ph); ctx.stroke();
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let v = 0; v <= 42; v += 0.5) {
          const yv = Math.min(Uz, Number.isFinite(RL) ? v * (RL / (R + RL)) : v);
          if (v === 0) ctx.moveTo(toX(v), toY(yv)); else ctx.lineTo(toX(v), toY(yv));
        }
        ctx.stroke();
        ctx.fillStyle = danger ? '#f87171' : '#f59e0b';
        ctx.beginPath(); ctx.arc(toX(Ui), toY(Uo), 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e2e8f0'; ctx.font = '11px "JetBrains Mono", monospace';
        ctx.fillText(`工作点 (${Ui}V, ${Uo.toFixed(2)}V)`, Math.min(w - 150, toX(Ui) + 10), Math.max(24, toY(Uo) - 8));
        ctx.fillStyle = '#94a3b8';
        ctx.fillText('U_O (V)', 6, 16); ctx.fillText('U_I (V) ->', w - 74, h - 8);

        metrics.innerHTML = `
          <div class="readout amber"><b>${Uo.toFixed(2)} V</b><span>输出电压 U_O</span></div>
          <div class="readout cyan"><b>${Ir.toFixed(1)} mA</b><span>总电流 I_R</span></div>
          <div class="readout"><b>${Il.toFixed(1)} mA</b><span>负载电流 I_L</span></div>
          <div class="readout ${danger ? '' : 'green'}" style="${danger ? 'border-color:#f87171' : ''}"><b>${Iz.toFixed(1)} mA</b><span>稳压管电流 I_Z</span></div>
        `;
        banner.className = danger ? 'lab-status-banner danger' : 'lab-status-banner';
        banner.innerHTML = status;
      } else if (labState.l1Mode === 'rect') {
        const Um = labState.l1Ui, Ud = labState.l1R;
        const mid = h / 2, sc = (h * 0.42) / 16;
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let x = 0; x < w; x++) {
          const v = Um * Math.sin((x / w) * Math.PI * 4);
          if (x === 0) ctx.moveTo(x, mid - v * sc); else ctx.lineTo(x, mid - v * sc);
        }
        ctx.stroke();
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let x = 0; x < w; x++) {
          const vi = Um * Math.sin((x / w) * Math.PI * 4);
          const vo = vi > Ud ? vi - Ud : 0;
          if (x === 0) ctx.moveTo(x, mid - vo * sc); else ctx.lineTo(x, mid - vo * sc);
        }
        ctx.stroke();
        wb.querySelector('#dSub').textContent = 'CH2(蓝): u_i(t)   |   CH1(橙): 半波整流输出 u_o(t)';
        metrics.innerHTML = `
          <div class="readout cyan"><b>${Um.toFixed(1)} V</b><span>输入峰值 U_m</span></div>
          <div class="readout amber"><b>${Math.max(0, Um - Ud).toFixed(1)} V</b><span>输出正半周峰值</span></div>
          <div class="readout green"><b>0.0 V</b><span>负半周输出</span></div>
        `;
        banner.className = 'lab-status-banner';
        banner.innerHTML = `✅ 当 $u_i > ${Ud}\\text{ V}$ 时二极管正向导通，$u_o = u_i ${Ud > 0 ? '- 0.7' : ''}$；当 $u_i \\le ${Ud}\\text{ V}$ 时二极管截止，$u_o = 0$（对应习题 1.2）。`;
      } else {
        const Vbb = labState.l1Vbb, Rb = labState.l1Rb, Vcc = 12, Rc = 1, beta = 50, Ube = 0.7;
        const Ib = Vbb <= Ube ? 0 : (Vbb - Ube) / Rb; // mA
        const Ibs = Vcc / (beta * Rc); // 0.24 mA
        let state, Ic, Uo, color;
        if (Vbb <= Ube) { state = '截止区'; Ic = 0; Uo = Vcc; color = '#38bdf8'; }
        else if (Ib < Ibs) { state = '放大区'; Ic = beta * Ib; Uo = Vcc - Ic * Rc; color = '#34d399'; }
        else { state = '饱和区'; Ic = Vcc / Rc; Uo = 0.3; color = '#f59e0b'; }

        // Plot Uo vs Vbb transfer curve
        const pad = { l: 42, r: 20, t: 20, b: 30 };
        const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
        const toX = v => pad.l + (v / 5) * pw;
        const toY = v => pad.t + ph - (v / 14) * ph;
        ctx.strokeStyle = '#64748b'; ctx.beginPath(); ctx.moveTo(pad.l, pad.t); ctx.lineTo(pad.l, pad.t + ph); ctx.lineTo(pad.l + pw, pad.t + ph); ctx.stroke();
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let v = 0; v <= 5; v += 0.05) {
          const ib = v <= Ube ? 0 : (v - Ube) / Rb;
          const uo = v <= Ube ? Vcc : Math.max(0.3, Vcc - beta * ib * Rc);
          if (v === 0) ctx.moveTo(toX(v), toY(uo)); else ctx.lineTo(toX(v), toY(uo));
        }
        ctx.stroke();
        ctx.fillStyle = color; ctx.beginPath(); ctx.arc(toX(Vbb), toY(Uo), 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e2e8f0'; ctx.font = '11px "JetBrains Mono", monospace';
        ctx.fillText(`${state} (${Vbb.toFixed(1)}V, ${Uo.toFixed(1)}V)`, Math.min(w - 155, toX(Vbb) + 10), Math.max(26, toY(Uo) - 8));
        wb.querySelector('#dSub').textContent = `V_CC=12V, R_c=1kΩ, β=50, 临界饱和 I_BS=${Ibs.toFixed(2)}mA`;
        metrics.innerHTML = `
          <div class="readout amber"><b>${state}</b><span>晶体管工作状态</span></div>
          <div class="readout cyan"><b>${(Ib * 1000).toFixed(0)} μA</b><span>基极电流 I_B</span></div>
          <div class="readout green"><b>${Ic.toFixed(2)} mA</b><span>集电极电流 I_C</span></div>
          <div class="readout"><b>${Uo.toFixed(1)} V</b><span>输出电压 u_O</span></div>
        `;
        banner.className = 'lab-status-banner';
        banner.innerHTML = `当前 $I_B = ${Ib.toFixed(3)}\\text{ mA}$，临界饱和基极电流 $I_{BS} = \\frac{V_{CC}}{\\beta R_c} = ${Ibs.toFixed(2)}\\text{ mA}$。对比 $I_B$ 与 $I_{BS}$ 即可秒判截止 / 放大 / 饱和！`;
      }
      if (window.renderMathInEl) window.renderMathInEl(banner);
    }

    wb.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => {
      labState.l1Mode = b.dataset.m;
      if (labState.l1Mode === 'rect') { labState.l1Ui = 10; labState.l1R = 0; }
      if (labState.l1Mode === 'zener') { labState.l1Ui = 15; labState.l1R = 1.0; labState.l1RL = 0.5; }
      mountLabDiode(wb);
    }));
    wb.querySelectorAll('[data-zp]').forEach(b => b.addEventListener('click', () => {
      const p = b.dataset.zp;
      if (p === 'open') { labState.l1Ui = 35; labState.l1RL = 5; }
      else { labState.l1Ui = Number(p); labState.l1RL = 0.5; }
      labState.l1R = 1.0;
      mountLabDiode(wb);
    }));
    wb.querySelectorAll('[data-ud]').forEach(b => b.addEventListener('click', () => {
      labState.l1R = parseFloat(b.dataset.ud);
      mountLabDiode(wb);
    }));
    wb.querySelectorAll('[data-bp]').forEach(b => b.addEventListener('click', () => {
      labState.l1Vbb = parseFloat(b.dataset.bp);
      labState.l1Rb = 5;
      mountLabDiode(wb);
    }));

    const bind = (id, key, lbl, fmt) => {
      const el = wb.querySelector('#' + id);
      if (!el) return;
      el.addEventListener('input', () => {
        labState[key] = parseFloat(el.value);
        wb.querySelector('#' + lbl).textContent = fmt(labState[key]);
        draw();
      });
    };
    bind('sdUi', 'l1Ui', 'dUi', v => v + ' V');
    bind('sdR', 'l1R', 'dR', v => v + ' kΩ');
    bind('sdRL', 'l1RL', 'dRL', v => v >= 5 ? '∞ (负载开路)' : v + ' kΩ');
    bind('sdVbb', 'l1Vbb', 'dVbb', v => v.toFixed(1) + ' V');
    bind('sdRb', 'l1Rb', 'dRb', v => v + ' kΩ');

    draw();
  }

  /* ---------- LAB 3: Negative Feedback Topology & Bode Plot Extension ---------- */
  function mountLabFeedback(wb) {
    const types = {
      vs: { name: '电压串联负反馈', ri: '增大 (1+AF) 倍', ro: '减小为 1/(1+AF)', stab: '稳定输出电压 U_o', eg: '同相比例电路 (习题 5.10 / 5.11)' },
      vp: { name: '电压并联负反馈', ri: '减小为 1/(1+AF)', ro: '减小为 1/(1+AF)', stab: '稳定输出电压 (I→V转换)', eg: '反相比例 / 图 P5.5(a)' },
      cs: { name: '电流串联负反馈', ri: '增大 (1+AF) 倍', ro: '增大 (1+AF) 倍', stab: '稳定输出电流 (V→I转换)', eg: '图 P5.5(f) / 压控恒流源' },
      cp: { name: '电流并联负反馈', ri: '减小为 1/(1+AF)', ro: '增大 (1+AF) 倍', stab: '稳定输出电流 I_o', eg: '图 P5.5(e) / 图 P5.4(d)' },
    };
    wb.innerHTML = `
      <div class="lab-controls">
        <h3>负反馈组态与频带展宽仪</h3>
        <div class="lab-presets">
          ${Object.entries(types).map(([k, v]) => `
            <button class="pill-btn ${labState.l3Type === k ? 'active' : ''}" data-ft="${k}">${v.name.slice(0, 4)}</button>
          `).join('')}
        </div>
        <div class="ctrl-group">
          <div class="ctrl-label"><span>开环增益 20lg|A|</span><b id="vA0">${labState.l3A0dB} dB</b></div>
          <input type="range" id="sA0" min="40" max="80" step="2" value="${labState.l3A0dB}">
        </div>
        <div class="ctrl-group">
          <div class="ctrl-label"><span>反馈系数 F</span><b id="vF">${labState.l3F.toFixed(3)}</b></div>
          <input type="range" id="sF" min="0.001" max="0.1" step="0.001" value="${labState.l3F}">
        </div>
        <div class="ctrl-group">
          <div class="ctrl-label"><span>开环上限频率 f_H</span><b id="vfH">${labState.l3fH} kHz</b></div>
          <input type="range" id="sfH" min="1" max="100" step="1" value="${labState.l3fH}">
        </div>
        <div style="padding:12px;border-radius:12px;background:var(--panel-2);border:1px solid var(--line);font-size:13px">
          <div style="font-weight:800;color:var(--accent);margin-bottom:4px">${types[labState.l3Type].name}</div>
          <div>• 输入电阻 R_if：<b>${types[labState.l3Type].ri}</b></div>
          <div>• 输出电阻 R_of：<b>${types[labState.l3Type].ro}</b></div>
          <div>• 核心功能：${types[labState.l3Type].stab}</div>
          <div style="color:var(--muted);margin-top:4px">典型电路：${types[labState.l3Type].eg}</div>
        </div>
      </div>

      <div class="lab-display">
        <div class="lab-canvases single">
          <div class="lab-canvas-card">
            <div class="lab-canvas-title"><span>对数幅频特性波特图 20lg|A| vs 20lg|A_f|</span><span>蓝:开环  |  橙:闭环(负反馈展宽频带)</span></div>
            <canvas id="bodeCanvas"></canvas>
          </div>
        </div>
        <div class="lab-metrics" id="fbMetrics"></div>
        <div class="lab-status-banner" id="fbBanner"></div>
      </div>
    `;

    function draw() {
      const A0 = Math.pow(10, labState.l3A0dB / 20);
      const F = labState.l3F;
      const depth = 1 + A0 * F;
      const Af = A0 / depth;
      const Af_dB = 20 * Math.log10(Af);
      const fL = labState.l3fL;
      const fH = labState.l3fH * 1000;
      const fLf = fL / depth;
      const fHf = fH * depth;

      const c = wb.querySelector('#bodeCanvas');
      const { ctx, w, h } = setupCanvas(c);
      drawGraticule(ctx, w, h, 8, 5);
      const pad = { l: 44, r: 18, t: 20, b: 30 };
      const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
      const logMin = 0, logMax = 8; // 1 Hz .. 100 MHz
      const toX = logf => pad.l + ((logf - logMin) / (logMax - logMin)) * pw;
      const toY = db => pad.t + ph - (Math.max(0, Math.min(90, db)) / 90) * ph;

      ctx.strokeStyle = '#64748b'; ctx.beginPath(); ctx.moveTo(pad.l, pad.t); ctx.lineTo(pad.l, pad.t + ph); ctx.lineTo(pad.l + pw, pad.t + ph); ctx.stroke();
      ctx.fillStyle = '#94a3b8'; ctx.font = '10px "JetBrains Mono", monospace';
      for (let e = 0; e <= 8; e += 1) ctx.fillText(`10^${e}`, toX(e) - 10, pad.t + ph + 15);
      [0, 20, 40, 60, 80].forEach(db => ctx.fillText(`${db}dB`, 6, toY(db) + 3));

      const mag = (gain, fl, fh, f) => {
        const g = gain / Math.sqrt((1 + (fl / f) ** 2) * (1 + (f / fh) ** 2));
        return 20 * Math.log10(Math.max(1e-4, g));
      };

      // Open-loop Bode (cyan)
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 240; i++) {
        const lf = logMin + (i / 240) * (logMax - logMin);
        const db = mag(A0, fL, fH, Math.pow(10, lf));
        if (i === 0) ctx.moveTo(toX(lf), toY(db)); else ctx.lineTo(toX(lf), toY(db));
      }
      ctx.stroke();

      // Closed-loop Bode (amber)
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 240; i++) {
        const lf = logMin + (i / 240) * (logMax - logMin);
        const db = mag(Af, fLf, fHf, Math.pow(10, lf));
        if (i === 0) ctx.moveTo(toX(lf), toY(db)); else ctx.lineTo(toX(lf), toY(db));
      }
      ctx.stroke();

      const fmtF = hz => hz >= 1e6 ? (hz / 1e6).toFixed(2) + ' MHz' : hz >= 1e3 ? (hz / 1e3).toFixed(1) + ' kHz' : hz.toFixed(1) + ' Hz';
      wb.querySelector('#fbMetrics').innerHTML = `
        <div class="readout amber"><b>${depth.toFixed(1)}</b><span>反馈深度 1+AF</span></div>
        <div class="readout cyan"><b>${Af.toFixed(1)} (${Af_dB.toFixed(1)}dB)</b><span>闭环增益 A_f</span></div>
        <div class="readout green"><b>${fmtF(fHf)}</b><span>展宽后 f_Hf</span></div>
        <div class="readout"><b>${fmtF(fLf)}</b><span>展宽后 f_Lf</span></div>
      `;
      wb.querySelector('#fbBanner').innerHTML = `📐 <b>增益带宽积守恒验证</b>：开环 $A_0 f_H = ${(A0 * fH / 1e6).toFixed(1)}\\text{ MHz}$，闭环 $A_f f_{Hf} = ${(Af * fHf / 1e6).toFixed(1)}\\text{ MHz}$！增益下降 ${depth.toFixed(1)} 倍，通频带同步展宽 ${depth.toFixed(1)} 倍，增益相对稳定性提高 ${depth.toFixed(1)} 倍（习题 5.11 原理）！`;
      if (window.renderMathInEl) window.renderMathInEl(wb.querySelector('#fbBanner'));
    }

    wb.querySelectorAll('[data-ft]').forEach(b => b.addEventListener('click', () => {
      labState.l3Type = b.dataset.ft;
      mountLabFeedback(wb);
    }));
    const bind = (id, key, lbl, fmt) => {
      const el = wb.querySelector('#' + id);
      el.addEventListener('input', () => {
        labState[key] = parseFloat(el.value);
        wb.querySelector('#' + lbl).textContent = fmt(labState[key]);
        draw();
      });
    };
    bind('sA0', 'l3A0dB', 'vA0', v => v + ' dB');
    bind('sF', 'l3F', 'vF', v => v.toFixed(3));
    bind('sfH', 'l3fH', 'vfH', v => v + ' kHz');
    draw();
  }

  /* ---------- LAB 4: Integrator / Comparator / Rect Wave Generator ---------- */
  function mountLabWave(wb) {
    wb.innerHTML = `
      <div class="lab-controls">
        <h3>波形运算与发生示波器</h3>
        <div class="lab-presets">
          <button class="pill-btn ${labState.l4Mode === 'comp' ? 'active' : ''}" data-wm="comp">比较器 (习题7.14)</button>
          <button class="pill-btn ${labState.l4Mode === 'integ' ? 'active' : ''}" data-wm="integ">积分器 (习题6.11)</button>
          <button class="pill-btn ${labState.l4Mode === 'rectgen' ? 'active' : ''}" data-wm="rectgen">矩形波 (习题7.17)</button>
        </div>
        ${labState.l4Mode === 'comp' ? `
          <div class="ctrl-group">
            <div class="ctrl-label"><span>比较器类型</span><b>${labState.l4CompType === 'single' ? '同相单限' : labState.l4CompType === 'hyst' ? '反相滞回' : '窗口比较器'}</b></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button class="pill-btn ${labState.l4CompType === 'single' ? 'active' : ''}" data-ct="single">图(a) 单限</button>
              <button class="pill-btn ${labState.l4CompType === 'hyst' ? 'active' : ''}" data-ct="hyst">图(b) 反相滞回</button>
              <button class="pill-btn ${labState.l4CompType === 'window' ? 'active' : ''}" data-ct="window">图(c) 窗口</button>
            </div>
          </div>
          <p style="font-size:13px;color:var(--muted);margin:0">完全复现课本 <b>习题 7.14 图(d) 双峰波</b>（两峰均超 2V、中间波谷约 1.2V），直观对比三种比较器的翻转次数与滞回抗干扰优势！</p>
        ` : labState.l4Mode === 'integ' ? `
          <div class="ctrl-group">
            <div class="ctrl-label"><span>积分电阻 R</span><b id="wR">${labState.l4R} kΩ</b></div>
            <input type="range" id="swR" min="50" max="200" step="10" value="${labState.l4R}">
          </div>
          <div class="ctrl-group">
            <div class="ctrl-label"><span>积分电容 C</span><b id="wC">${labState.l4C.toFixed(2)} μF</b></div>
            <input type="range" id="swC" min="0.05" max="0.25" step="0.01" value="${labState.l4C}">
          </div>
          <p style="font-size:13px;color:var(--muted);margin:0">默认参数 <b>R=100kΩ, C=0.1μF</b> 即课本 <b>习题 6.11</b>，输入 ±5V 方波（首段 5ms，半周期 10ms），观察斜率 $-u_I/(RC)$ 与三角波峰值。</p>
        ` : `
          <div class="ctrl-group">
            <div class="ctrl-label"><span>充电支路电阻 R1</span><b id="wR1">${labState.l4R1} kΩ</b></div>
            <input type="range" id="swR1" min="5" max="40" step="1" value="${labState.l4R1}">
          </div>
          <div class="ctrl-group">
            <div class="ctrl-label"><span>放电支路电阻 R2</span><b id="wR2">${labState.l4R2} kΩ</b></div>
            <input type="range" id="swR2" min="5" max="40" step="1" value="${labState.l4R2}">
          </div>
          <div class="ctrl-group">
            <div class="ctrl-label"><span>正反馈系数 F = R/(R+R)</span><b id="wF">${labState.l4F.toFixed(2)}</b></div>
            <input type="range" id="swF" min="0.2" max="0.8" step="0.05" value="${labState.l4F}">
          </div>
          <p style="font-size:13px;color:var(--muted);margin:0">默认 <b>R1=10kΩ, R2=20kΩ, C=0.01μF, F=0.5</b> 复现 <b>习题 7.17</b>，实时观察 $u_C(t)$ 在 $\\pm 6\\text{ V}$ 间非对称充放电与占空比变化！</p>
        `}
      </div>

      <div class="lab-display">
        <div class="lab-canvases single">
          <div class="lab-canvas-card">
            <div class="lab-canvas-title"><span id="wTitle">双踪实时示波器</span><span id="wSub">CH2(蓝): 输入/电容电压  |  CH1(橙): 输出 u_O(t)</span></div>
            <canvas id="waveCanvas"></canvas>
          </div>
        </div>
        <div class="lab-metrics" id="wMetrics"></div>
        <div class="lab-status-banner" id="wBanner"></div>
      </div>
    `;

    function draw() {
      const c = wb.querySelector('#waveCanvas');
      const { ctx, w, h } = setupCanvas(c);
      drawGraticule(ctx, w, h, 8, 6);
      const mid = h / 2;
      const metrics = wb.querySelector('#wMetrics');
      const banner = wb.querySelector('#wBanner');

      if (labState.l4Mode === 'comp') {
        // Double-peaked waveform closely matching Fig P7.14(d): starts -0.6V, peak1 ~2.85V, valley ~1.2V, peak2 ~3.75V, ends -0.6V
        const N = 320;
        const uiArr = [];
        for (let i = 0; i < N; i++) {
          const x = i / (N - 1);
          const p1 = 3.45 * Math.exp(-Math.pow((x - 0.34) / 0.132, 2));
          const p2 = 4.35 * Math.exp(-Math.pow((x - 0.66) / 0.132, 2));
          uiArr.push(-0.6 + p1 + p2);
        }
        const uoArr = [];
        let state = labState.l4CompType === 'hyst' ? 6 : -6;
        let flips = 0;
        for (let i = 0; i < N; i++) {
          const v = uiArr[i];
          let next = state;
          if (labState.l4CompType === 'single') {
            next = v > 2 ? 6 : -6;
          } else if (labState.l4CompType === 'hyst') {
            if (state > 0 && v >= 2) next = -6;
            else if (state < 0 && v <= 0) next = 6;
          } else {
            next = (v > 0 && v < 2) ? 0 : 6;
          }
          if (i > 0 && next !== uoArr[i - 1]) flips++;
          state = next;
          uoArr.push(next);
        }

        const sc = (h * 0.42) / 8;
        // Threshold dashed lines (0V and +2V)
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)'; ctx.setLineDash([4, 4]); ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, mid - 2 * sc); ctx.lineTo(w, mid - 2 * sc);
        if (labState.l4CompType !== 'single') {
          ctx.moveTo(0, mid); ctx.lineTo(w, mid);
        }
        ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#34d399'; ctx.font = '10px "JetBrains Mono", monospace';
        ctx.fillText(labState.l4CompType === 'single' ? 'U_T = +2V' : 'U_T2 = +2V', 8, mid - 2 * sc - 4);
        if (labState.l4CompType !== 'single') {
          ctx.fillText('U_T1 = 0V', 8, mid + 12);
        }

        // Plot u_I (cyan)
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
        ctx.beginPath();
        uiArr.forEach((v, i) => {
          const x = (i / (N - 1)) * w, y = mid - v * sc;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // Plot u_O (amber)
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.6;
        ctx.beginPath();
        uoArr.forEach((v, i) => {
          const x = (i / (N - 1)) * w, y = mid - v * sc;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.stroke();

        metrics.innerHTML = `
          <div class="readout amber"><b>${flips} 次</b><span>输出跳变次数</span></div>
          <div class="readout cyan"><b>0 V / 2 V</b><span>参考阈值点</span></div>
          <div class="readout green"><b>${labState.l4CompType === 'window' ? '0 / +6 V' : '±6 V'}</b><span>输出高低电平</span></div>
        `;
        banner.innerHTML = labState.l4CompType === 'hyst'
          ? '✅ <b>反相滞回比较器抗干扰演示</b>：第一峰过 2V 翻转为 -6V 后，中间波谷 (1.2V) 位于回差窗口 (0V~2V) 内<b>不会误翻转</b>，直到完全降过 0V 才跳回 +6V（仅 2 次跳变）！'
          : labState.l4CompType === 'single'
            ? '🔍 <b>同相单限比较器</b>：u_I 每穿过 2V 均立即翻转，双峰波输出两个独立正脉冲（共 4 次跳变）。'
            : '🔍 <b>窗口比较器</b>：当 u_I 落在窗口 (0V, 2V) 内输出 0V，超出窗口（<0V 或 >2V）均输出 +6V！';
      } else if (labState.l4Mode === 'integ') {
        const tau = labState.l4R * labState.l4C; // ms (kOhm * uF = ms!)
        const N = 350;
        const Tmax = 35; // ms
        let uo = 0;
        const dt = Tmax / (N - 1);
        const uiArr = [], uoArr = [];
        for (let i = 0; i < N; i++) {
          const t = i * dt;
          const ui = (t < 5 || (t >= 15 && t < 25)) ? 5 : -5;
          uiArr.push(ui);
          if (i > 0) uo += (-ui / tau) * dt;
          uo = Math.max(-14, Math.min(14, uo));
          uoArr.push(uo);
        }
        const sc = (h * 0.42) / 8;
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.8;
        ctx.beginPath();
        uiArr.forEach((v, i) => {
          const x = (i / (N - 1)) * w, y = mid - v * sc;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.stroke();

        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.6;
        ctx.beginPath();
        uoArr.forEach((v, i) => {
          const x = (i / (N - 1)) * w, y = mid - v * sc;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.stroke();

        const slope = 5 / tau;
        const uAt5 = Math.max(-14, -slope * 5);
        metrics.innerHTML = `
          <div class="readout cyan"><b>${tau.toFixed(1)} ms</b><span>时间常数 τ = RC</span></div>
          <div class="readout amber"><b>±${slope.toFixed(2)} V/ms</b><span>积分斜率</span></div>
          <div class="readout green"><b>${uAt5.toFixed(2)} V</b><span>t = 5 ms 时 u_O</span></div>
        `;
        banner.innerHTML = `📐 积分公式 $u_O(t) = -\\frac{1}{RC}\\int_0^t u_I\\,\\mathrm{d}t$：当前 $R=${labState.l4R}\\text{ k}\\Omega,\\; C=${labState.l4C.toFixed(2)}\\ \\mu\\text{F}$，时间常数 $\\tau=${tau.toFixed(1)}\\text{ ms}$，斜率 $\\pm ${slope.toFixed(2)}\\text{ V/ms}$，$t=5\\text{ ms}$ 时 $u_O=${uAt5.toFixed(2)}\\text{ V}$（默认参数复现习题 6.11：$-2.5\\text{ V} / +2.5\\text{ V}$）。`;
      } else {
        const R1 = labState.l4R1, R2 = labState.l4R2, C = 0.01, F = labState.l4F, Uz = 12;
        const Ut = F * Uz;
        const k = Math.log((1 + F) / (1 - F));
        const T1 = R1 * C * k; // ms
        const T2 = R2 * C * k; // ms
        const T = T1 + T2;
        const duty = (T1 / T) * 100;

        const sc = (h * 0.42) / 14;
        const cycles = 2.5;
        const totalT = cycles * T;
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let x = 0; x < w; x++) {
          const t = ((x / w) * totalT) % T;
          const uo = t < T1 ? Uz : -Uz;
          if (x === 0) ctx.moveTo(x, mid - uo * sc); else ctx.lineTo(x, mid - uo * sc);
        }
        ctx.stroke();

        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let x = 0; x < w; x++) {
          const t = ((x / w) * totalT) % T;
          let uc;
          if (t < T1) uc = Uz - (Uz + Ut) * Math.exp(-t / (R1 * C));
          else uc = -Uz + (Uz + Ut) * Math.exp(-(t - T1) / (R2 * C));
          if (x === 0) ctx.moveTo(x, mid - uc * sc); else ctx.lineTo(x, mid - uc * sc);
        }
        ctx.stroke();

        // Threshold dashed lines
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.4)'; ctx.setLineDash([4, 4]); ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, mid - Ut * sc); ctx.lineTo(w, mid - Ut * sc);
        ctx.moveTo(0, mid + Ut * sc); ctx.lineTo(w, mid + Ut * sc);
        ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#34d399'; ctx.font = '10px "JetBrains Mono", monospace';
        ctx.fillText(`+U_T = +${Ut.toFixed(1)}V`, 8, mid - Ut * sc - 4);
        ctx.fillText(`-U_T = -${Ut.toFixed(1)}V`, 8, mid + Ut * sc + 12);

        metrics.innerHTML = `
          <div class="readout amber"><b>${T1.toFixed(3)} ms</b><span>正脉宽 T1 (充电)</span></div>
          <div class="readout cyan"><b>${T2.toFixed(3)} ms</b><span>负脉宽 T2 (放电)</span></div>
          <div class="readout green"><b>${T.toFixed(3)} ms</b><span>振荡周期 T</span></div>
          <div class="readout"><b>${duty.toFixed(1)}%</b><span>占空比 δ = T1/T</span></div>
        `;
        banner.innerHTML = `📐 精确公式 $T_1 = R_1 C \\ln\\frac{1+F}{1-F}$、$T = (R_1+R_2)C\\ln\\frac{1+F}{1-F}$，阈值 $\\pm U_T = \\pm ${Ut.toFixed(1)}\\text{ V}$。（提示：习题 7.17 题面 $C=0.01\\ \\mu\\text{F}$ 对应 $T_1\\approx 0.11\\text{ ms}, T\\approx 0.33\\text{ ms}$，原书答案误印小数点为 1.1ms / 3.3ms）。`;
      }
      if (window.renderMathInEl) window.renderMathInEl(banner);
    }

    wb.querySelectorAll('[data-wm]').forEach(b => b.addEventListener('click', () => {
      labState.l4Mode = b.dataset.wm;
      mountLabWave(wb);
    }));
    wb.querySelectorAll('[data-ct]').forEach(b => b.addEventListener('click', () => {
      labState.l4CompType = b.dataset.ct;
      mountLabWave(wb);
    }));
    const bind = (id, key, lbl, fmt) => {
      const el = wb.querySelector('#' + id);
      if (!el) return;
      el.addEventListener('input', () => {
        labState[key] = parseFloat(el.value);
        wb.querySelector('#' + lbl).textContent = fmt(labState[key]);
        draw();
      });
    };
    bind('swR', 'l4R', 'wR', v => v + ' kΩ');
    bind('swC', 'l4C', 'wC', v => v.toFixed(2) + ' μF');
    bind('swR1', 'l4R1', 'wR1', v => v + ' kΩ');
    bind('swR2', 'l4R2', 'wR2', v => v + ' kΩ');
    bind('swF', 'l4F', 'wF', v => v.toFixed(2));
    if (window.renderMathInEl) window.renderMathInEl(wb.querySelector('.lab-controls'));
    draw();
  }

  window.AnalogLabs = {
    startHeroScope,
    setHeroScopeMode,
    renderLabContainer,
  };
})();
