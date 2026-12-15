/* ==========================================================================
   《模拟电子技术基础（第五版）》童诗白 · 华成英
   课本经典拓展母题（第 5–7 章，8 道）与多题型强化题库（52 道）
   ========================================================================== */
(function () {
  window.ANALOG_DATA = window.ANALOG_DATA || {};

  /* ------------------------------------------------------------------------
     1. 课本拓展核心母题（8 道：第 5 章 2 道 · 第 6 章 3 道 · 第 7 章 3 道）
     ------------------------------------------------------------------------ */
  window.ANALOG_DATA.coreProblems = (window.ANALOG_DATA.coreProblems || []).concat([
    /* ===================== 第 5 章拓展母题（2 道） ===================== */
    {
      id: "c5-t4",
      chapter: 5,
      code: "自测题 四 & 习题 5.12",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "负反馈放大电路自激振荡稳定性判据与反馈系数上限求解",
      importance: 3,
      prompt: "（1）自测题四：某负反馈放大电路基本放大电路的开环幅频特性折线图如图 T5.4 所示（中频增益 $60\\text{ dB}$，在 $f = 10^4\\text{ Hz}$ 后以 $-20\\text{ dB/十倍频}$ 下降，在 $f = 10^5\\text{ Hz}$ 处降至 $40\\text{ dB}$ 并转为 $-60\\text{ dB/十倍频}$ 下降）。若反馈网络由纯电阻组成，为保证电路稳定工作、不产生自激振荡，试求反馈系数 $|\\dot{F}|$（或 $20\\lg|\\dot{F}|$）应满足的条件。\n（2）习题 5.12：已知某三级基本放大电路的放大倍数为 $\\dot{A} = \\frac{10^4}{(1 + \\mathrm{j}\\frac{f}{10^4})(1 + \\mathrm{j}\\frac{f}{10^5})^2}$，引入纯电阻负反馈而不产生自激振荡时，试求 $20\\lg|\\dot{F}|$ 及 $|\\dot{F}|$ 的上限值。",
      images: ["assets/circuits/t5_4.png"],
      solution: "核心判据（波特图工程稳定判据）：\n对于引入纯电阻负反馈（$\\dot{F} = F$ 为常数，相移 $0^\\circ$）的多级放大电路，在 $-20\\text{ dB/十倍频}$ 斜率段高频附加相移绝对值小于 $180^\\circ$；一旦进入 $-60\\text{ dB/十倍频}$ 段（三极点相移趋近 $-270^\\circ$），必然穿过 $-180^\\circ$ 自激危险区。因此，为保证不产生自激振荡，水平线 $20\\lg\\left|\\frac{1}{\\dot{F}}\\right|$ 必须与 $20\\lg|\\dot{A}|$ 曲线相交在 $-20\\text{ dB/十倍频}$ 斜率段（即拐点上方），满足：\n$$20\\lg\\left|\\frac{1}{\\dot{F}}\\right| > 20\\lg|\\dot{A}(f_{\\text{拐点}})| \\iff 20\\lg|\\dot{F}| < -20\\lg|\\dot{A}(f_{\\text{拐点}})|$$\n\n（1）自测题四（图 T5.4）：\n• 中频段增益 $20\\lg|\\dot{A}_m| = 60\\text{ dB}$，第一极点 $f_{H1} = 10^4\\text{ Hz}$。\n• 在 $f = 10^4\\sim 10^5\\text{ Hz}$ 之间以 $-20\\text{ dB/十倍频}$ 下降，至 $f = 10^5\\text{ Hz}$ 处增益降为 $40\\text{ dB}$，且此后以 $-60\\text{ dB/十倍频}$ 下降（说明 $10^5\\text{ Hz}$ 处存在二重极点）。\n• 为保证稳定不自激，须使 $20\\lg\\left|\\frac{1}{\\dot{F}}\\right| > 40\\text{ dB}$，即：\n$$20\\lg|\\dot{F}| < -40\\text{ dB} \\implies |\\dot{F}| < 10^{-2} = 0.01$$\n此时对应的最小稳定闭环电压放大倍数 $|\\dot{A}_{uf}| \\approx \\frac{1}{|\\dot{F}|} > 100$（$40\\text{ dB}$）。\n\n（2）习题 5.12：\n• 由 $\\dot{A} = \\frac{10^4}{(1 + \\mathrm{j}\\frac{f}{10^4})(1 + \\mathrm{j}\\frac{f}{10^5})^2}$ 可知：\n  中频增益 $20\\lg(10^4) = 80\\text{ dB}$；极点分布为 $f_{H1} = 10^4\\text{ Hz}$（单极点）、$f_{H2} = f_{H3} = 10^5\\text{ Hz}$（二重极点）。\n• 折线波特图在 $10^4\\sim 10^5\\text{ Hz}$ 下降 $20\\text{ dB}$，故在 $f = 10^5\\text{ Hz}$ 拐点处增益为 $80 - 20 = 60\\text{ dB}$，随后转为 $-60\\text{ dB/十倍频}$。\n• 为保证不自激，须使 $20\\lg\\left|\\frac{1}{\\dot{F}}\\right| > 60\\text{ dB}$，即：\n$$20\\lg|\\dot{F}| < -60\\text{ dB} \\implies |\\dot{F}| < 10^{-3} = 0.001$$\n（对应最小稳定闭环放大倍数为 $1000$，即 $60\\text{ dB}$。）",
      pitfall: "① 千万别把不等号方向写反！反馈越深（$|\\dot{F}|$ 越大），水平线 $20\\lg(1/|\\dot{F}|)$ 越往下移，越容易掉进 $-40/-60\\text{ dB/十倍频}$ 危险区而自激！因此存在的是 $|\\dot{F}|$ 的**上限**（$20\\lg|\\dot{F}| < -40\\text{ dB}$ 而非大于）。② 电压跟随器 $|\\dot{F}| = 1$（$0\\text{ dB}$）反馈最深，对相位补偿要求最高，最容易自激！"
    },
    {
      id: "c5-p5-14",
      chapter: 5,
      code: "习题 5.14",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "压控恒流源电路负反馈组态设计与反馈电阻 $R_f$ 精确求解",
      importance: 3,
      prompt: "图 P5.14 所示为一压控恒流源（电流表驱动）基本放大电路，已知 $R_1 = 10\\text{ k}\\Omega$，$R_6 = 1.5\\text{ k}\\Omega$，输入级为增强型 NMOS 差分对 $T_1, T_2$，中间级为理想集成运放 $A$，输出级为 NPN 晶体管（负载电流表接在集电极，$i_L \\approx i_E$）。\n（1）为使输出电流 $i_L$ 稳定且受输入电压 $u_I$ 线性控制，应引入何种组态的交流负反馈？如何接入反馈电阻 $R_f$？\n（2）要求当输入电压 $u_I = 0\\sim 5\\text{ V}$ 变化时，负载电流 $i_L = 0\\sim 10\\text{ mA}$ 线性变化。在深度负反馈条件下，精确计算反馈电阻 $R_f$ 的阻值。",
      images: ["assets/circuits/p5_14.png"],
      solution: "（1）负反馈组态选择与接法（瞬时极性法验证）：\n• 要求输入电压 $u_I$ 线性控制输出电流 $i_L$（高输入电阻、稳定输出电流），应引入**电流串联负反馈**。\n• 逐级追踪瞬时极性：设 $u_I(+) \\to u_{G1}(+) \\to u_{D1}(-)$（接 $A$ 反相端），同时经差分源极耦合使 $u_{D2}(+)$（接 $A$ 同相端），故运放输出端为 $(+) \\to$ 输出管基极为 $(+) \\to$ 集电极电流 $i_L$ 与发射极电流 $i_E$ 均增大 $\\to$ $R_6$ 上端电位 $u_E(+)$。\n• 接法：将反馈电阻 $R_f$ 跨接在**输出管发射极（$R_6$ 上端）与 $T_2$ 栅极**之间。\n• 校验：$u_E(+) \\xrightarrow{R_f} u_{G2}(+)$，与 $u_{G1}(+)$ 同极性，净差模输入 $u_{G1} - u_{G2}$ 减小，确为负反馈！反馈取样发射极电流（$i_E \\approx i_L$），在差分对异端串联比较，构成**电流串联负反馈**。\n\n（2）反馈电阻 $R_f$ 的精确计算（切勿漏算反馈支路分流！）：\n• 由 MOSFET 栅极几乎无电流（$i_{G1} = i_{G2} = 0$）及深度串联负反馈的“虚短”条件：\n$$u_{G2} \\approx u_{G1} = u_I$$\n当 $u_I = 5\\text{ V}$ 时，$u_{G2} = 5\\text{ V}$。\n• 流过 $R_f$ 与右侧 $R_1$（$10\\text{ k}\\Omega$）的反馈支路电流：\n$$i_f = \\frac{u_{G2}}{R_1} = \\frac{5\\text{ V}}{10\\text{ k}\\Omega} = 0.5\\text{ mA}$$\n• 【关键节点 KCL】输出管发射极总电流 $i_E \\approx i_L = 10\\text{ mA}$ 在发射极节点分为两路：一路向下流过 $R_6$，另一路向左流过反馈支路 $R_f$！故流过 $R_6$ 的电流为：\n$$i_{R6} = i_E - i_f = 10\\text{ mA} - 0.5\\text{ mA} = 9.5\\text{ mA}$$\n• 发射极电位：\n$$u_E = i_{R6} R_6 = 9.5\\text{ mA} \\times 1.5\\text{ k}\\Omega = 14.25\\text{ V}$$\n• 由此求得反馈电阻 $R_f$：\n$$R_f = \\frac{u_E - u_{G2}}{i_f} = \\frac{14.25\\text{ V} - 5\\text{ V}}{0.5\\text{ mA}} = \\frac{9.25\\text{ V}}{0.5\\text{ mA}} = 18.5\\text{ k}\\Omega$$\n\n（通用解析式核验：$i_L \\approx i_E = \\frac{u_E}{R_6} + \\frac{u_{G2}}{R_1} = u_I\\frac{R_1 + R_f + R_6}{R_1 R_6}$，代入 $R_f = R_1 R_6\\frac{i_L}{u_I} - R_1 - R_6 = 10\\times 1.5\\times 2 - 10 - 1.5 = 18.5\\text{ k}\\Omega$，精确吻合！）",
      pitfall: "本题最经典的失分点在于直接套用粗略估算 $u_E \\approx i_L R_6 = 15\\text{ V}$，进而算得 $R_f = (15 - 5)/0.5 = 20\\text{ k}\\Omega$，忽略了流进 $R_f + R_1$ 的 $0.5\\text{ mA}$ 分流占 $10\\text{ mA}$ 总电流的 $5\\%$！列写发射极 KCL（$i_E = i_{R6} + i_f$）才是严密无误的做法。"
    },

    /* ===================== 第 6 章拓展母题（3 道） ===================== */
    {
      id: "c6-p6-4",
      chapter: 6,
      code: "习题 6.4 & 6.5",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "T 型反馈网络反相比例电路的增益计算与四种典型故障诊断",
      importance: 3,
      prompt: "T 型反馈网络反相比例运算电路如图 P6.4 所示，已知 $R_1 = 50\\text{ k}\\Omega$，$R_2 = R_3 = 100\\text{ k}\\Omega$，$R_4 = 2\\text{ k}\\Omega$，集成运放理想。\n（1）习题 6.4：试求电路的输入电阻 $R_i$、等效反馈电阻 $R_{eq}$ 以及比例系数（电压放大倍数）$A_{uf} = u_O / u_I$。\n（2）习题 6.5：设运放最大不失真输出电压 $\\pm U_{OM} = \\pm 14\\text{ V}$，输入直流电压 $u_I = +2\\text{ V}$。试分别求出下列四种单一故障下输出电压 $u_O$ 的值：① $R_2$ 短路；② $R_3$ 短路；③ $R_4$ 短路；④ $R_4$ 断路。",
      images: ["assets/circuits/p6_4.png"],
      solution: "（1）习题 6.4（正常电路参数计算）：\n• 输入电阻：运放反相端虚地（$u_- = u_+ = 0$），故输入电阻即为输入端电阻：\n$$R_i = R_1 = 50\\text{ k}\\Omega$$\n• 节点法推导比例系数：设输入电流 $i_1 = \\frac{u_I}{R_1}$，由虚断得 $i_{R2} = i_1$，节点 $M$ 电位为 $u_M = -i_1 R_2$。\n对节点 $M$ 列 KCL（流出之和为零）：\n$$\\frac{u_M - 0}{R_2} + \\frac{u_M}{R_4} + \\frac{u_M - u_O}{R_3} = 0 \\implies u_O = u_M\\left(1 + \\frac{R_3}{R_2} + \\frac{R_3}{R_4}\\right) = -i_1\\left(R_2 + R_3 + \\frac{R_2 R_3}{R_4}\\right)$$\n• 等效反馈电阻：\n$$R_{eq} = R_2 + R_3 + \\frac{R_2 R_3}{R_4} = 100 + 100 + \\frac{100 \\times 100}{2} = 5200\\text{ k}\\Omega = 5.2\\text{ M}\\Omega$$\n• 电压放大倍数（比例系数）：\n$$A_{uf} = \\frac{u_O}{u_I} = -\\frac{R_{eq}}{R_1} = -\\frac{5200\\text{ k}\\Omega}{50\\text{ k}\\Omega} = -104$$\n\n（2）习题 6.5（四种故障诊断，已知 $u_I = +2\\text{ V}$，$\\pm U_{OM} = \\pm 14\\text{ V}$）：\n• ① $R_2$ 短路：节点 $M$ 直接与虚地 $u_-$ 相连，$u_M = 0$，流过 $R_4$ 的电流为零，电路退化为仅由 $R_1, R_3$ 构成的反相比例电路：\n$$u_O = -\\frac{R_3}{R_1} u_I = -\\frac{100}{50} \\times 2 = -4\\text{ V}$$\n• ② $R_3$ 短路：节点 $M$ 直接与输出端 $u_O$ 相连，$R_4$ 仅作为输出负载接在 $u_O$ 与地之间（不影响理想运放输出电压），电路退化为仅由 $R_1, R_2$ 构成的反相比例电路：\n$$u_O = -\\frac{R_2}{R_1} u_I = -\\frac{100}{50} \\times 2 = -4\\text{ V}$$\n• ③ $R_4$ 短路：节点 $M$ 直接接地！输出端 $u_O$ 经 $R_3$ 被短路到地，无法向反相端提供任何反馈，运放彻底**开环**！此时 $u_+ = 0$，而 $u_- = u_I \\cdot \\frac{R_2}{R_1 + R_2} = +\\frac{4}{3}\\text{ V} > u_+$，运放立即负向饱和：\n$$u_O = -U_{OM} = -14\\text{ V}$$\n• ④ $R_4$ 断路：$R_2$ 与 $R_3$ 简单串联构成反馈电阻（$R_{eq} = R_2 + R_3 = 200\\text{ k}\\Omega$）：\n$$u_O = -\\frac{R_2 + R_3}{R_1} u_I = -\\frac{200}{50} \\times 2 = -8\\text{ V}$$",
      pitfall: "① $R_4$ 短路时千万别把 $R_4 = 0$ 盲目代入 $R_{eq} = R_2 + R_3 + R_2 R_3 / R_4 = \\infty$ 就停步不前——必须结合物理含义意识到此时反馈彻底中断、运放开环饱和，输出被钳位在 $-U_{OM} = -14\\text{ V}$！② 平衡电阻 $R_5$ 看向反相端的直流电阻应为 $R_1 \\parallel [R_2 + (R_3 \\parallel R_4)] \\approx 33.6\\text{ k}\\Omega$，切忌误用 $R_1 \\parallel R_{eq}$！"
    },
    {
      id: "c6-p6-8",
      chapter: 6,
      code: "习题 6.8",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "稳压管基准的运放浮地恒流源电路分析与量程设计",
      importance: 3,
      prompt: "图 P6.8 所示为由稳压管与理想集成运放构成的恒流源电路，已知稳压管稳定电压 $U_Z = 6\\text{ V}$，$R_1 = R_2 = 10\\text{ k}\\Omega$，可变负载电阻 $R_L$ 跨接在运放输出端与反相输入端之间。\n（1）判断电路的负反馈组态，并求出流过负载电阻 $R_L$ 的恒定电流 $I_L$。\n（2）若保持 $U_Z = 6\\text{ V}$ 不变，要求将负载电流 $I_L$ 的范围改为 $1\\sim 10\\text{ mA}$，则电阻 $R_2$ 应取何范围？",
      images: ["assets/circuits/p6_8.png"],
      solution: "（1）组态判别与负载电流 $I_L$ 求解：\n• 组态判别：负载 $R_L$ 串联在负反馈回路中，采样电流 $I_L$ 在 $R_2$ 上产生反馈电压 $u_- = I_L R_2$，与同相端基准电压 $u_+ = U_Z$ 串联比较，属于**电流串联负反馈**（浮地负载压控恒流源）。\n• 电流计算：理想运放工作在线性区，由虚断 $i_+ = 0$ 得 $R_1$ 上无压降：\n$$u_+ = U_Z = 6\\text{ V}$$\n由虚短得反相端电位：\n$$u_- = u_+ = U_Z = 6\\text{ V}$$\n因此流过 $R_2$ 的电流为：\n$$I_{R2} = \\frac{u_-}{R_2} = \\frac{6\\text{ V}}{10\\text{ k}\\Omega} = 0.6\\text{ mA}$$\n再由反相端虚断（$i_- = 0$），流过 $R_2$ 的电流全部来自负载 $R_L$，故：\n$$I_L = I_{R2} = \\frac{U_Z}{R_2} = 0.6\\text{ mA}$$\n可见在运放未饱和前，$I_L$ 恒定不变，与负载电阻 $R_L$ 阻值无关。\n\n（2）量程设计（$I_L = 1\\sim 10\\text{ mA}$）：\n由 $I_L = \\frac{U_Z}{R_2}$ 反解得 $R_2 = \\frac{U_Z}{I_L}$：\n• 当 $I_L = 10\\text{ mA}$ 时：$R_{2\\min} = \\frac{6\\text{ V}}{10\\text{ mA}} = 0.6\\text{ k}\\Omega = 600\\ \\Omega$；\n• 当 $I_L = 1\\text{ mA}$ 时：$R_{2\\max} = \\frac{6\\text{ V}}{1\\text{ mA}} = 6\\text{ k}\\Omega$。\n故 $R_2$ 的取值范围应为 $0.6\\text{ k}\\Omega \\sim 6\\text{ k}\\Omega$。\n\n（拓展：运放输出端对地电位为 $u_{OA} = U_Z + I_L R_L$，为防止运放正向饱和，最大允许负载电阻 $R_{L\\max} = \\frac{U_{OM} - U_Z}{I_L}$。）",
      pitfall: "① $R_1$ 在同相端仅作直流偏置平衡/保护电阻，因 $i_+ = 0$，它完全不决定 $I_L$ 的大小！真正决定恒流值的是 $R_2$。② 审清电压参考点：负载两端电压是 $U_O = I_L R_L$，而运放输出端对地电压是 $U_Z + I_L R_L$，验算最大带载能力 $R_{L\\max}$ 时切勿漏减 $U_Z$！"
    },
    {
      id: "c6-p6-23",
      chapter: 6,
      code: "习题 6.23",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "状态变量型通用二阶有源滤波电路（高通/带通/低通三输出识别）",
      importance: 3,
      prompt: "图 P6.23 所示为由三片理想集成运放 $A_1, A_2, A_3$ 组成的状态变量型通用二阶有源滤波电路（$A_1$ 为加减求和级，$A_2$ 与 $A_3$ 为两级反相积分器）。试分别判断以 $u_{O1}$、$u_{O2}$、$u_{O3}$ 为输出端时，该电路各自构成的滤波电路类型（低通 LPF / 高通 HPF / 带通 BPF / 带阻 BEF），并推导复频域传递函数予以严格证明。",
      images: ["assets/circuits/p6_23.png"],
      solution: "一、复频域传递函数严格推导：\n1. $A_2$ 与 $A_3$ 均为标准反相积分器，在复频域（$s = \\mathrm{j}\\omega$）有：\n$$U_{O2}(s) = -\\frac{1}{s R_6 C} U_{O1}(s), \\qquad U_{O3}(s) = -\\frac{1}{s R_7 C} U_{O2}(s) = +\\frac{1}{s^2 R_6 R_7 C^2} U_{O1}(s)$$\n2. 对求和级 $A_1$，记同相端三电阻并联等效阻值为 $R_p = R_1 \\parallel R_2 \\parallel R_5$，则：\n$$U_{O1} = \\left(1 + \\frac{R_4}{R_3}\\right) R_p\\left(\\frac{U_i}{R_1} + \\frac{U_{O2}}{R_5}\\right) - \\frac{R_4}{R_3} U_{O3} = k_1 U_i + k_2 U_{O2} - k_3 U_{O3}$$\n其中 $k_1 = \\left(1 + \\frac{R_4}{R_3}\\right)\\frac{R_p}{R_1} > 0$，$k_2 = \\left(1 + \\frac{R_4}{R_3}\\right)\\frac{R_p}{R_5} > 0$，$k_3 = \\frac{R_4}{R_3} > 0$。\n3. 将 $U_{O2}, U_{O3}$ 代入 $A_1$ 方程并整理（注意两路反馈符号均为正，构成稳定负反馈）：\n$$U_{O1}\\left(1 + \\frac{k_2}{s R_6 C} + \\frac{k_3}{s^2 R_6 R_7 C^2}\\right) = k_1 U_i$$\n令特征分母多项式 $D(s) = s^2 R_6 R_7 C^2 + k_2 s R_7 C + k_3$，立得三路传递函数：\n• 输出 $u_{O1}$：$$H_1(s) = \\frac{U_{O1}(s)}{U_i(s)} = \\frac{k_1 s^2 R_6 R_7 C^2}{D(s)}$$分子仅含 $s^2$ 项 $\\implies$ **二阶有源高通滤波电路（HPF）**！\n• 输出 $u_{O2}$：$$H_2(s) = \\frac{U_{O2}(s)}{U_i(s)} = \\frac{-k_1 s R_7 C}{D(s)}$$分子仅含 $s$ 一次项 $\\implies$ **二阶有源带通滤波电路（BPF）**！\n• 输出 $u_{O3}$：$$H_3(s) = \\frac{U_{O3}(s)}{U_i(s)} = \\frac{k_1}{D(s)}$$分子为常数项 $\\implies$ **二阶有源低通滤波电路（LPF）**！\n\n二、极限频率法 10 秒速判：\n• 当 $f \\to \\infty$ 时，两积分电容 $C$ 均短路 $\\Rightarrow u_{O2} = 0, u_{O3} = 0$，只有 $u_{O1} = k_1 u_I \\neq 0$（高通）。\n• 当 $f \\to 0$ 时，两积分电容 $C$ 均开路，在全局负反馈钳制下必有 $u_{O1} = 0, u_{O2} = 0$，只有 $u_{O3} = \\frac{k_1}{k_3} u_I \\neq 0$（低通）。\n• $u_{O2}$ 在 $f \\to 0$ 与 $f \\to \\infty$ 均归零，仅中频通过（带通）。",
      pitfall: "记住顺口溜“**一高二带三低**（每过一级积分器，分子就少一个 $s$，即 $s^2 \\to s \\to 1$）”！千万别因为 $u_{O1}$ 排在最前面就误以为它是低通——积分器本身才是低通环节，所以连过两级积分后的 $u_{O3}$ 才是二阶低通！"
    },

    /* ===================== 第 7 章拓展母题（3 道） ===================== */
    {
      id: "c7-p7-6",
      chapter: 7,
      code: "习题 7.6",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "RC 文氏电桥正弦波振荡电路的起振电阻下限与频率调节范围",
      importance: 3,
      prompt: "图 P7.6 所示为 RC 桥式（文氏电桥）正弦波振荡电路。已知负反馈支路中接地电阻 $R = 10\\text{ k}\\Omega$、固定反馈电阻 $R_f = 18\\text{ k}\\Omega$、串联调节电位器 $R'_w$（最大阻值 $5.1\\text{ k}\\Omega$）；正反馈 RC 串并联选频网络每臂均由定值电阻 $R_1 = 10\\text{ k}\\Omega$、同轴双联电位器 $R_2$（$0 \\sim 100\\text{ k}\\Omega$）及电容 $C = 0.01\\ \\mu\\text{F}$ 组成。\n（1）为保证电路能够起振，电位器接入电阻 $R'_w$ 的最小阻值（下限）应为多少？\n（2）当调节同轴双联电位器 $R_2$ 在 $0 \\sim 100\\text{ k}\\Omega$ 之间变化时，求该振荡电路的输出频率调节范围。",
      images: ["assets/circuits/p7_6.png"],
      solution: "（1）起振条件与 $R'_w$ 下限计算：\n• RC 串并联选频网络在谐振频率 $f_0$ 处的正反馈系数为 $\\dot{F}(f_0) = \\frac{1}{3}\\angle 0^\\circ$。\n• 运放与反相端负反馈支路构成同相比例放大电路，其闭环放大倍数为：\n$$A_{uf} = 1 + \\frac{R_f + R'_w}{R}$$\n• 根据正弦波振荡起振条件 $|\\dot{A}_{uf} \\dot{F}| > 1$，必须满足 $A_{uf} > 3$：\n$$1 + \\frac{R_f + R'_w}{R} > 3 \\implies R_f + R'_w > 2R = 2 \\times 10\\text{ k}\\Omega = 20\\text{ k}\\Omega$$\n代入 $R_f = 18\\text{ k}\\Omega$ 得：\n$$R'_w > 20\\text{ k}\\Omega - 18\\text{ k}\\Omega = 2\\text{ k}\\Omega$$\n故 $R'_w$ 的下限值为 $2\\text{ k}\\Omega$（实际阻值最大可达 $5.1\\text{ k}\\Omega$，满足起振要求）。\n\n（2）频率调节范围计算：\n• 每臂总电阻 $R_{\\text{臂}} = R_1 + R_2$，振荡频率公式：\n$$f_0 = \\frac{1}{2\\pi (R_1 + R_2) C}$$\n• 当 $R_2 = 0$ 时，$R_{\\min} = R_1 = 10\\text{ k}\\Omega$，对应最高振荡频率：\n$$f_{\\max} = \\frac{1}{2\\pi \\times 10 \\times 10^3 \\times 0.01 \\times 10^{-6}} = \\frac{10^4}{2\\pi} \\approx 1591.5\\text{ Hz} \\approx 1.6\\text{ kHz}$$\n• 当 $R_2 = 100\\text{ k}\\Omega$ 时，$R_{\\max} = 10 + 100 = 110\\text{ k}\\Omega$，对应最低振荡频率：\n$$f_{\\min} = \\frac{1}{2\\pi \\times 110 \\times 10^3 \\times 0.01 \\times 10^{-6}} = \\frac{10^4}{22\\pi} \\approx 144.7\\text{ Hz} \\approx 145\\text{ Hz}$$\n故该电路的频率调节范围为 $145\\text{ Hz} \\sim 1.6\\text{ kHz}$。",
      pitfall: "① 审图莫混淆电阻标号！本题中反相端接地电阻标作 $R = 10\\text{ k}\\Omega$，而选频臂固定电阻标作 $R_1 = 10\\text{ k}\\Omega$；计算最大电阻时切记把 $R_1 + R_2 = 110\\text{ k}\\Omega$ 相加（别漏加 $R_1$ 误算成 $100\\text{ k}\\Omega$）。② 选频电阻 $R_1$ 的作用是当 $R_2 = 0$ 时限制最高频率并防止输出端与同相端经电容直接短路过载。"
    },
    {
      id: "c7-p7-9",
      chapter: 7,
      code: "习题 7.9",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "变压器反馈式 LC 正弦波振荡电路（共射/共基/共源）同名端标注",
      importance: 3,
      prompt: "图 P7.9(a)、(b)、(c)、(d) 所示为四种变压器反馈式 LC 正弦波振荡电路（分别涵盖 PNP 共射、NPN 共射、NPN 共基及 N 沟道 JFET 共源四种典型组态）。试用瞬时极性法逐一分析各电路的放大组态与相位关系，并正确标注变压器原、副边线圈的同名端，使其满足正弦波振荡的相位平衡条件。",
      images: ["assets/circuits/p7_9.png"],
      solution: "瞬时极性法标同名端“三步铁律”：① 先看交流通路判断晶体管放大组态（共射/共源反相 $180^\\circ$，共基同相 $0^\\circ$）；② 找准原、副边线圈各自的交流接地端（直流电源 $+V_{CC}/-V_{CC}/+V_{DD}$ 均视为交流地）；③ 令输入端瞬时极性为 $(+)$，推出原边非接地端极性，使副边反馈端返回 $(+)$ 形成正反馈，将极性相同（同为相对另一端偏高）的两端标为同名端。\n\n• 图 (a)（PNP 共射反相 + 副边抽头选频）：\n  - 发射极经 $C_e = 0.5\\ \\mu\\text{F}$ 交流接地，为**共射放大电路**（无论 PNP 或 NPN，共射均为反相：$u_B(+) \\to u_C(-)$）。\n  - 原边：上端接 $-V_{CC}$（交流地），下端接集电极为 $(-)$ $\\implies$ 原边**上端**高于下端。\n  - 副边：下端接地，上端与抽头同相，为使抽头经 $0.1\\ \\mu\\text{F}$ 回基极为 $(+)$，须使副边**上端**高于下端。\n  - 结论：两线圈的**上端**（或两线圈的下端）互为同名端！\n\n• 图 (b)（NPN 共射反相 + 集电极 LC 选频）：\n  - 发射极经 $C_e = 0.02\\ \\mu\\text{F}$ 交流接地，为**共射放大电路**（反相：$u_B(+) \\to u_C(-)$）。\n  - 原边：上端接 $+V_{CC}$（交流地），下端接集电极为 $(-)$ $\\implies$ 原边**上端**高于下端。\n  - 副边：上端接地，下端经 $0.01\\ \\mu\\text{F}$ 接基极，要求副边**下端**为 $(+)$（高于上端）。\n  - 结论：一次线圈**上端**与二次线圈**下端**（或一次下端与二次上端）互为同名端！\n\n• 图 (c)（NPN 共基同相 + 集电极 LC 选频）：\n  - 基极经 $C_b = 0.1\\ \\mu\\text{F}$ 交流接地，反馈经 $C_1$ 接发射极，为**共基放大电路**（同相：$u_E(+) \\to u_C(+)$）。\n  - 原边：上端接 $+V_{CC}$（交流地），下端接集电极为 $(+)$ $\\implies$ 原边**下端**高于上端。\n  - 副边：上端接地，下端经 $C_1$ 接发射极，要求副边**下端**为 $(+)$（高于上端）。\n  - 结论：两线圈的**下端**（或两线圈的上端）互为同名端！\n\n• 图 (d)（N 沟道 JFET 共源反相 + 栅极 LC 选频，水平绕组）：\n  - 源极经 $C_s = 0.05\\ \\mu\\text{F}$ 交流接地，为**共源放大电路**（反相：$u_G(+) \\to u_D(-)$）。\n  - 上线圈（漏极）：左端接 $+V_{DD}$（交流地），右端接漏极为 $(-)$ $\\implies$ 上线圈**左端**高于右端。\n  - 下线圈（栅极）：左端接地，右端接栅极，要求下线圈**右端**为 $(+)$（高于左端）。\n  - 结论：上线圈**左端**与下线圈**右端**（或上线圈右端与下线圈左端）互为同名端！",
      pitfall: "① 千万别被图 (a) 的 PNP 管和 $-V_{CC}$ 迷惑：PNP 共射照样是反相放大！② 看清图 (a) 副边是**下端**接地而图 (b) 副边是**上端**接地，切忌死背“共射必异端”！③ 图 (c) 极易忽略 $C_b$ 把它当成共射，务必先看哪个电极被大电容旁路接地！"
    },
    {
      id: "c7-p7-13",
      chapter: 7,
      code: "习题 7.13",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "五种经典电压比较器（单限/过零/反相滞回/同相滞回/窗口）电压传输特性精析",
      importance: 3,
      prompt: "图 P7.13(a)~(e) 所示为五种典型的电压比较器电路（设运放均理想，图(b)中与稳压管并联的是正向压降约 $0.2\\text{ V}$ 的锗二极管，图(e)中稳压管限幅为 $\\pm 5\\text{ V}$ 且 $R_1, R_2$ 参数合理）。试分别判断各比较器的类型，定量计算所有阈值电压 $U_T$ 与高低输出电平，并写出完整的电压传输特性。",
      images: ["assets/circuits/p7_13.png"],
      solution: "逐一精析五种比较器：\n\n• 图 (a) 同相输入单限比较器：\n  - 反相端接地（$u_- = 0$）；$u_I$ 与 $+3\\text{ V}$ 经两只相等的 $R_1 = 10\\text{ k}\\Omega$ 叠加至同相端：$u_+ = \\frac{u_I + 3}{2}$。\n  - 令 $u_+ = u_- = 0$，得阈值电压 $U_T = -3\\text{ V}$。\n  - 传输特性：$u_I > -3\\text{ V}$ 时 $u_O = +U_Z = +8\\text{ V}$；$u_I < -3\\text{ V}$ 时 $u_O = -U_Z = -8\\text{ V}$。\n\n• 图 (b) 同相输入过零比较器（不对称稳压+锗管限幅）：\n  - $u_+ = u_I$，$u_- = 0$，故阈值电压 $U_T = 0\\text{ V}$。\n  - 当 $u_I > 0$ 时运放输出正饱和，$D_Z$ 反向击穿稳压、锗管截止，故 $u_O = +U_Z = +5\\text{ V}$。\n  - 当 $u_I < 0$ 时运放输出负饱和，$D_Z$（硅）与锗管均正偏，因锗管正向导通压降（$\\approx 0.2\\text{ V}$）远低于硅管（$\\approx 0.7\\text{ V}$），锗管率先导通钳位，故 $u_O \\approx -0.2\\text{ V}$。\n\n• 图 (c) 反相输入滞回比较器：\n  - $u_- = u_I$，由叠加定理得 $u_+ = \\frac{R_2}{R_1 + R_2}(+3\\text{ V}) + \\frac{R_1}{R_1 + R_2} u_O = \\frac{20}{30}\\times 3 + \\frac{10}{30} u_O = 2 + \\frac{1}{3} u_O$。\n  - $u_O = +6\\text{ V}$ 时，上阈值 $U_{T2} = 2 + \\frac{6}{3} = +4\\text{ V}$；\n  - $u_O = -6\\text{ V}$ 时，下阈值 $U_{T1} = 2 + \\frac{-6}{3} = 0\\text{ V}$；回差 $\\Delta U_T = 4\\text{ V}$。\n  - 传输特性（顺时针回线）：$u_I$ 上升过 $+4\\text{ V}$ 时 $u_O$ 由 $+6\\text{ V}$ 跳至 $-6\\text{ V}$；$u_I$ 下降过 $0\\text{ V}$ 时 $u_O$ 由 $-6\\text{ V}$ 跳至 $+6\\text{ V}$。\n\n• 图 (d) 同相输入滞回比较器：\n  - $u_- = +3\\text{ V}$，$u_+ = \\frac{20}{30} u_I + \\frac{10}{30} u_O$。令 $u_+ = u_- = 3\\text{ V}$，解得翻转条件：\n  $$u_I = 4.5 - 0.5 u_O$$\n  - $u_O = +6\\text{ V}$ 时，下阈值 $U_{T1} = 4.5 - 3 = +1.5\\text{ V}$；\n  - $u_O = -6\\text{ V}$ 时，上阈值 $U_{T2} = 4.5 + 3 = +7.5\\text{ V}$；回差 $\\Delta U_T = 7.5 - 1.5 = 6\\text{ V}$。\n  - 传输特性（逆时针回线）：$u_I$ 上升过 $+7.5\\text{ V}$ 时 $u_O$ 由 $-6\\text{ V}$ 跳至 $+6\\text{ V}$；$u_I$ 下降过 $+1.5\\text{ V}$ 时 $u_O$ 由 $+6\\text{ V}$ 跳至 $-6\\text{ V}$。\n\n• 图 (e) 窗口比较器（双限比较器）：\n  - 阈值 $U_{TL} = -3\\text{ V}$、$U_{TH} = +3\\text{ V}$。注意两二极管 $D_1, D_2$ 阴极均朝左接运放输出端！\n  - 当 $-3\\text{ V} < u_I < +3\\text{ V}$（窗口内）时：$A_1$、$A_2$ 均输出 $+U_{OM}$，$D_1$、$D_2$ 均反偏截止，输出端由 $+V_{CC}$ 经 $R_2$ 上拉至正向稳压击穿：$u_O = +5\\text{ V}$。\n  - 当 $u_I > +3\\text{ V}$（$A_1$ 负饱和、$D_1$ 导通）或 $u_I < -3\\text{ V}$（$A_2$ 负饱和、$D_2$ 导通）时，输出被拉低至反向稳压击穿：$u_O = -5\\text{ V}$。",
      pitfall: "① 图 (a) 虽有负阈值 $U_T = -3\\text{ V}$，但 $u_I$ 接在**同相端**，是同相单限而非反相单限！② 图 (b) 专门标出“锗管”二字，考的就是负电平为 $-0.2\\text{ V}$ 而非 $-0.7\\text{ V}$！③ 图 (d) 同相滞回求阈值时，$u_O = +U_Z$ 对应的是**下**阈值 $U_{T1}$，$u_O = -U_Z$ 对应的是**上**阈值 $U_{T2}$，恰好与反相滞回图 (c) 相反！④ 图 (e) 看清二极管阴极朝左，窗口内两管截止由 $+V_{CC}$ 上拉输出 $+5\\text{ V}$！"
    }
  ]);

  /* ------------------------------------------------------------------------
     2. 课本拓展强化题库（52 道：第 5 章 13 道 · 第 6 章 19 道 · 第 7 章 20 道）
     ------------------------------------------------------------------------ */
  window.ANALOG_DATA.questions = (window.ANALOG_DATA.questions || []).concat([
    // =========================================================================
    // c5-t4 自测题 四 & 习题 5.12：负反馈自激振荡稳定性判据（6 题）
    // =========================================================================
    {
      id: "s5-q01",
      chapter: 5,
      sourceId: "c5-t4",
      sourceLabel: "自测题 四 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "某负反馈放大电路基本放大电路的开环幅频特性折线图如图 T5.4 所示（中频 $60\\text{ dB}$，在 $10^5\\text{ Hz}$ 处为 $40\\text{ dB}$ 并转为 $-60\\text{ dB/十倍频}$ 下降）。若引入纯电阻负反馈而不产生自激振荡，则反馈系数 $|\\dot{F}|$ 必须满足：",
      images: ["assets/circuits/t5_4.png"],
      imageCaption: "图 T5.4 基本放大电路开环幅频特性",
      options: [
        "$|\\dot{F}| < 10^{-2}$（即 $20\\lg|\\dot{F}| < -40\\text{ dB}$）",
        "$|\\dot{F}| > 10^{-2}$（即 $20\\lg|\\dot{F}| > -40\\text{ dB}$）",
        "$|\\dot{F}| < 10^{-3}$（即 $20\\lg|\\dot{F}| < -60\\text{ dB}$）",
        "$|\\dot{F}| < 10^{-1}$（即 $20\\lg|\\dot{F}| < -20\\text{ dB}$）"
      ],
      answer: 0,
      explanation: "按波特图工程稳定判据，为避免在 $-60\\text{ dB/十倍频}$ 危险区出现附加相移 $-180^\\circ$ 且 $|\\dot{A}\\dot{F}| \\ge 1$ 而自激，必须使水平线 $20\\lg(1/|\\dot{F}|)$ 高于 $-60\\text{ dB/十倍频}$ 拐点处的增益 $40\\text{ dB}$，即 $20\\lg(1/|\\dot{F}|) > 40\\text{ dB} \\iff 20\\lg|\\dot{F}| < -40\\text{ dB} \\iff |\\dot{F}| < 10^{-2}$。",
      keyFormula: "$20\\lg\\left|\\frac{1}{\\dot{F}}\\right| > 40\\text{ dB} \\iff |\\dot{F}| < 10^{-2}$"
    },
    {
      id: "s5-q02",
      chapter: 5,
      sourceId: "c5-t4",
      sourceLabel: "习题 5.12 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 3,
      stem: "已知某基本放大电路的开环增益为 $\\dot{A} = \\frac{10^4}{(1 + \\mathrm{j}\\frac{f}{10^4})(1 + \\mathrm{j}\\frac{f}{10^5})^2}$。若引入纯电阻负反馈网络且保证电路不产生自激振荡，则反馈系数的分贝值 $20\\lg|\\dot{F}|$ 应小于多少 $\\text{dB}$？（请填写带负号的数值）",
      images: [],
      answer: {
        display: "-60 dB",
        unit: "dB",
        numValue: -60,
        tolerance: 0.5,
        aliases: ["-60", "-60dB", "-60 dB"]
      },
      explanation: "该基本放大电路的中频增益为 $20\\lg(10^4) = 80\\text{ dB}$；在 $f_{H1} = 10^4\\text{ Hz}$ 处转为 $-20\\text{ dB/十倍频}$ 下降，至二重极点 $f_{H2} = f_{H3} = 10^5\\text{ Hz}$ 处下降了 $20\\text{ dB}$，增益为 $60\\text{ dB}$，此后以 $-60\\text{ dB/十倍频}$ 陡降。为保证稳定不自激，须使 $20\\lg(1/|\\dot{F}|) > 60\\text{ dB}$，即 $20\\lg|\\dot{F}| < -60\\text{ dB}$（对应 $|\\dot{F}| < 10^{-3}$）。",
      keyFormula: "$20\\lg|\\dot{A}(10^5\\text{ Hz})| = 80 - 20 = 60\\text{ dB} \\implies 20\\lg|\\dot{F}| < -60\\text{ dB}$"
    },
    {
      id: "s5-q03",
      chapter: 5,
      sourceId: "c5-t4",
      sourceLabel: "自测题 四 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "single",
      difficulty: 2,
      stem: "观察图 T5.4 所示的开环幅频折线图，该基本放大电路在高频段共有几个极点，高频附加相移在 $f \\to \\infty$ 时趋近于多少度？",
      images: ["assets/circuits/t5_4.png"],
      imageCaption: "图 T5.4",
      options: [
        "2 个极点，最大高频附加相移趋近 $-180^\\circ$",
        "3 个极点（$10^4\\text{ Hz}$ 单极点 + $10^5\\text{ Hz}$ 二重极点），最大高频附加相移趋近 $-270^\\circ$",
        "4 个极点，最大高频附加相移趋近 $-360^\\circ$",
        "1 个极点，最大高频附加相移趋近 $-90^\\circ$"
      ],
      answer: 1,
      explanation: "每增加一个高频极点，幅频特性斜率减小 $20\\text{ dB/十倍频}$，最大附加相移增加 $-90^\\circ$。图 T5.4 在 $10^4\\text{ Hz}$ 处斜率由 $0$ 变为 $-20\\text{ dB/十倍频}$（1 个极点），在 $10^5\\text{ Hz}$ 处斜率由 $-20$ 骤变为 $-60\\text{ dB/十倍频}$（一次增加 2 个重极点），共 3 个高频极点，极限高频附加相移为 $3 \\times (-90^\\circ) = -270^\\circ$。",
      keyFormula: "$-60\\text{ dB/十倍频} \\iff 3\\text{ 个极点} \\implies \\varphi_{\\max} = -270^\\circ$"
    },
    {
      id: "s5-q04",
      chapter: 5,
      sourceId: "c5-t4",
      sourceLabel: "自测题 四 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 2,
      stem: "对于多级直接耦合放大电路，引入的交流负反馈越深（反馈系数 $|\\dot{F}|$ 越大、闭环放大倍数越小），电路的稳定性越高、越不容易产生高频自激振荡。",
      images: [],
      answer: false,
      explanation: "错误！恰恰相反：负反馈越深（$|\\dot{F}|$ 越大），反馈线 $20\\lg(1/|\\dot{F}|)$ 在波特图上的位置越低，环路增益 $|\\dot{A}\\dot{F}|$ 越大，交点越容易落入 $-40\\text{ dB/十倍频}$ 或 $-60\\text{ dB/十倍频}$ 区域，因而**越容易**产生高频自激振荡！反馈最深的电压跟随器（$F=1$）是最容易自激的组态。",
      keyFormula: "$|\\dot{F}|\\uparrow \\implies 20\\lg(1/|\\dot{F}|)\\downarrow \\implies \\text{越容易自激}$"
    },
    {
      id: "s5-q05",
      chapter: 5,
      sourceId: "c5-t4",
      sourceLabel: "自测题 四 · 参数变式",
      isHomeworkCore: false,
      variantTag: "参数变式",
      type: "fill",
      difficulty: 2,
      stem: "若按图 T5.4 所示的开环特性引入深度纯电阻负反馈，为保证放大电路不产生自激振荡，其闭环中频放大倍数 $|\\dot{A}_{uf}| \\approx \\frac{1}{|\\dot{F}|}$ 至少应大于多少（填写无单位倍数）？",
      images: ["assets/circuits/t5_4.png"],
      imageCaption: "图 T5.4",
      answer: {
        display: "100",
        unit: "倍",
        numValue: 100,
        tolerance: 1,
        aliases: ["100", "100倍", "10^2"]
      },
      explanation: "深度负反馈下闭环放大倍数 $|\\dot{A}_{uf}| \\approx \\frac{1}{|\\dot{F}|}$。由图 T5.4 的稳定条件 $20\\lg(1/|\\dot{F}|) > 40\\text{ dB}$，换算为真值即 $|\\dot{A}_{uf}| \\approx \\frac{1}{|\\dot{F}|} > 10^{40/20} = 100$。",
      keyFormula: "$20\\lg|\\dot{A}_{uf}| > 40\\text{ dB} \\implies |\\dot{A}_{uf}| > 100$"
    },
    {
      id: "s5-q06",
      chapter: 5,
      sourceId: "c5-t4",
      sourceLabel: "自测题 四 & 习题 5.12 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 3,
      stem: "关于负反馈放大电路产生自激振荡的机理及相位补偿（消振）措施，下列说法正确的有：",
      images: [],
      options: [
        "负反馈放大电路产生自激振荡的平衡条件是附加相移满足 $\\varphi_A + \\varphi_F = (2n + 1)\\pi$ 且 $|\\dot{A}\\dot{F}| = 1$",
        "单极点放大电路引入纯电阻负反馈时，最大高频附加相移仅趋近 $-90^\\circ$，理论上不会产生自激振荡",
        "对图 T5.4 所示电路直接引入全反馈构成电压跟随器（$|\\dot{F}| = 1$）而不加相位补偿，电路必然发生自激振荡",
        "采用简单电容滞后补偿大幅降低第一极点频率 $f_{H1}$，使 $-20\\text{ dB/十倍频}$ 斜线在第二极点前降至 $0\\text{ dB}$ 以下，可消除电压跟随器的自激"
      ],
      answer: [0, 1, 2, 3],
      explanation: "四项均完全正确！① 中频本是负反馈（自带 $-180^\\circ$），故附加相移再达 $\\pm 180^\\circ$ 即转化为正反馈，平衡条件为 $\\varphi_A+\\varphi_F=(2n+1)\\pi$ 且 $|\\dot{A}\\dot{F}|=1$；② 单极点附加相移绝对值永小于 $90^\\circ$，绝不自激；③ 图 T5.4 要求 $|\\dot{F}| < 0.01$，若直接取 $F=1$ 则在 $-180^\\circ$ 处环路增益远大于 $1$，必然自激；④ 主极点滞后补偿（把 $f_{H1}$ 压低至 $\\le 10\\text{ Hz}$）是集成运放实现单位增益稳定的经典手段。",
      keyFormula: "$\\text{自激起振}：\\varphi_A+\\varphi_F=(2n+1)\\pi\\text{ 且 }|\\dot{A}\\dot{F}| \\ge 1$"
    },

    // =========================================================================
    // c5-p5-14 习题 5.14：压控恒流源负反馈设计与 Rf 精确计算（7 题）
    // =========================================================================
    {
      id: "s5-q07",
      chapter: 5,
      sourceId: "c5-p5-14",
      sourceLabel: "习题 5.14 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "在图 P5.14 所示压控恒流源电路中，为了使负载（电流表）电流 $i_L$ 稳定且受输入电压 $u_I$ 线性控制，应如何接入反馈电阻 $R_f$ 以引入正确极性的交流负反馈？",
      images: ["assets/circuits/p5_14.png"],
      imageCaption: "图 P5.14 压控恒流源电路",
      options: [
        "将 $R_f$ 接在输出管发射极（$R_6$ 上端）与 $T_2$ 栅极之间",
        "将 $R_f$ 接在输出管发射极（$R_6$ 上端）与 $T_1$ 栅极之间",
        "将 $R_f$ 接在输出管集电极与 $T_2$ 栅极之间",
        "将 $R_f$ 接在运放 $A$ 输出端与 $T_1$ 漏极之间"
      ],
      answer: 0,
      explanation: "用瞬时极性法判别：$u_I(+) \\to u_{G1}(+) \\to u_{D1}(-)$（接 $A$ 反相端），同时 $u_{D2}(+)$（接 $A$ 同相端）$\\to$ 运放输出 $(+) \\to$ 输出管基极 $(+) \\to i_L\\uparrow$ 且 $R_6$ 上端电位 $u_E(+)$。将 $R_f$ 接在 $R_6$ 上端与 $T_2$ 栅极之间，则 $u_{G2}(+)$，减小差分对净输入 $u_{G1}-u_{G2}$，构成稳定的电流串联负反馈！",
      keyFormula: "$u_{G1}(+) \\to u_{D1}(-)/u_{D2}(+) \\to u_{OA}(+) \\to u_E(+) \\xrightarrow{R_f} u_{G2}(+)$"
    },
    {
      id: "s5-q08",
      chapter: 5,
      sourceId: "c5-p5-14",
      sourceLabel: "习题 5.14 · 组态判别",
      isHomeworkCore: false,
      variantTag: "组态判别",
      type: "single",
      difficulty: 1,
      stem: "将反馈电阻 $R_f$ 从图 P5.14 输出管发射极（$R_6$ 上端）接回 $T_2$ 栅极后，所引入的级间负反馈组态为：",
      images: ["assets/circuits/p5_14.png"],
      imageCaption: "图 P5.14",
      options: [
        "电压串联负反馈",
        "电压并联负反馈",
        "电流串联负反馈",
        "电流并联负反馈"
      ],
      answer: 2,
      explanation: "① 输出端取样：负载（电流表）在输出管集电极，反馈信号取自发射极电阻 $R_6$ 上的压降（反映发射极电流 $i_E \\approx i_L$），将电流表短路时反馈依然存在，故为**电流反馈**。② 输入端比较：输入电压 $u_I$ 加在 $T_1$ 栅极，反馈电压 $u_F$ 加在 $T_2$ 栅极（异端电压串联比较），故为**串联反馈**。合称为**电流串联负反馈**。",
      keyFormula: "$\\text{稳 }i_L\\text{（取自 }R_6\\text{）}+\\text{异端比较（}G_1, G_2\\text{）} \\Rightarrow \\text{电流串联负反馈}$"
    },
    {
      id: "s5-q09",
      chapter: 5,
      sourceId: "c5-p5-14",
      sourceLabel: "习题 5.14 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "fill",
      difficulty: 3,
      stem: "图 P5.14 中已知 $R_1 = 10\\text{ k}\\Omega$，$R_6 = 1.5\\text{ k}\\Omega$。在 $R_6$ 上端与 $T_2$ 栅极间接入 $R_f$，要求输入 $u_I = 0\\sim 5\\text{ V}$ 时负载电流 $i_L = 0\\sim 10\\text{ mA}$（设 $i_L \\approx i_E$ 且深度负反馈成立）。精确计入 $R_f$ 支路分流时，反馈电阻 $R_f$ 应取多少 $\\text{k}\\Omega$？",
      images: ["assets/circuits/p5_14.png"],
      imageCaption: "图 P5.14",
      answer: {
        display: "18.5 kΩ",
        unit: "kΩ",
        numValue: 18.5,
        tolerance: 0.2,
        aliases: ["18.5", "18.5k", "18.5kΩ", "18.5 kΩ", "18.5kohm"]
      },
      explanation: "深度电流串联负反馈下 $u_{G2} \\approx u_{G1} = u_I = 5\\text{ V}$。MOSFET 栅极电流为零，故反馈支路电流 $i_f = \\frac{u_{G2}}{R_1} = \\frac{5\\text{ V}}{10\\text{ k}\\Omega} = 0.5\\text{ mA}$。发射极总电流 $i_E \\approx i_L = 10\\text{ mA}$ 分为 $i_{R6}$ 与 $i_f$ 两路，因此 $i_{R6} = 10 - 0.5 = 9.5\\text{ mA}$，发射极电位 $u_E = 9.5\\text{ mA} \\times 1.5\\text{ k}\\Omega = 14.25\\text{ V}$。于是 $R_f = \\frac{u_E - u_{G2}}{i_f} = \\frac{14.25 - 5}{0.5} = 18.5\\text{ k}\\Omega$。",
      keyFormula: "$i_{R6} = i_L - \\frac{u_I}{R_1},\\quad R_f = R_1 R_6\\frac{i_L}{u_I} - R_1 - R_6 = 18.5\\text{ k}\\Omega$"
    },
    {
      id: "s5-q10",
      chapter: 5,
      sourceId: "c5-p5-14",
      sourceLabel: "习题 5.14 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "single",
      difficulty: 2,
      stem: "在计算图 P5.14 的反馈电阻 $R_f$ 时，若某同学直接忽略反馈支路电流 $i_f$ 对发射极电流的分流，近似取 $u_E \\approx i_L R_6 = 15\\text{ V}$，则由此算出的 $R_f$ 阻值与精确值 $18.5\\text{ k}\\Omega$ 相比：",
      images: ["assets/circuits/p5_14.png"],
      imageCaption: "图 P5.14",
      options: [
        "偏小 $1.5\\text{ k}\\Omega$（算出 $17\\text{ k}\\Omega$）",
        "偏大 $1.5\\text{ k}\\Omega$（算出 $20\\text{ k}\\Omega$）",
        "偏大 $3.0\\text{ k}\\Omega$（算出 $21.5\\text{ k}\\Omega$）",
        "完全相等（均为 $18.5\\text{ k}\\Omega$）"
      ],
      answer: 1,
      explanation: "若错误地认为 $i_{R6} = i_L = 10\\text{ mA}$，则高估了发射极电位 $u_E = 10\\text{ mA} \\times 1.5\\text{ k}\\Omega = 15\\text{ V}$（实际为 $14.25\\text{ V}$），按分压公式算得 $R_f = \\frac{15 - 5}{0.5} = 20\\text{ k}\\Omega$，比精确值 $18.5\\text{ k}\\Omega$ 恰好偏大了 $1.5\\text{ k}\\Omega$（也就是 $R_6$ 的阻值！）。",
      keyFormula: "$R_{f\\text{近似}} - R_{f\\text{精确}} = 20 - 18.5 = 1.5\\text{ k}\\Omega = R_6$"
    },
    {
      id: "s5-q11",
      chapter: 5,
      sourceId: "c5-p5-14",
      sourceLabel: "习题 5.14 · 参数变式",
      isHomeworkCore: false,
      variantTag: "参数变式",
      type: "fill",
      difficulty: 2,
      stem: "在图 P5.14 已正确接入 $R_f = 18.5\\text{ k}\\Omega$（$R_1 = 10\\text{ k}\\Omega$，$R_6 = 1.5\\text{ k}\\Omega$）的压控恒流源中，当输入直流控制电压调至 $u_I = 3\\text{ V}$ 时，流过电流表的稳定电流 $i_L$ 为多少 $\\text{mA}$？",
      images: ["assets/circuits/p5_14.png"],
      imageCaption: "图 P5.14",
      answer: {
        display: "6 mA",
        unit: "mA",
        numValue: 6,
        tolerance: 0.1,
        aliases: ["6", "6.0", "6mA", "6 mA"]
      },
      explanation: "由电路的精确互导公式 $\\frac{i_L}{u_I} = \\frac{R_1 + R_f + R_6}{R_1 R_6} = \\frac{10 + 18.5 + 1.5}{10 \\times 1.5} = \\frac{30}{15} = 2\\text{ mA/V}$。当 $u_I = 3\\text{ V}$ 时，$i_L = 2\\text{ mA/V} \\times 3\\text{ V} = 6\\text{ mA}$。",
      keyFormula: "$i_L = \\frac{R_1 + R_f + R_6}{R_1 R_6} u_I = 2\\text{ mS} \\times 3\\text{ V} = 6\\text{ mA}$"
    },
    {
      id: "s5-q12",
      chapter: 5,
      sourceId: "c5-p5-14",
      sourceLabel: "习题 5.14 · 故障诊断",
      isHomeworkCore: false,
      variantTag: "故障诊断",
      type: "judge",
      difficulty: 2,
      stem: "若在组装图 P5.14 电路时，误将集成运放 $A$ 的同相输入端与反相输入端对调连接（即 $T_1$ 漏极接 $A(+)$、$T_2$ 漏极接 $A(-)$），而 $R_f$ 仍接在 $R_6$ 上端与 $T_2$ 栅极之间，则该级间反馈将由负反馈变为正反馈。",
      images: ["assets/circuits/p5_14.png"],
      imageCaption: "图 P5.14",
      answer: true,
      explanation: "正确！将运放 $A$ 的两个输入端对调相当于在开环前向通路中额外引入了 $180^\\circ$ 反相：$u_{G1}(+) \\to u_{D1}(-)$ 接 $A(+)$ 且 $u_{D2}(+)$ 接 $A(-)$ $\\to$ 运放输出变为 $(-)$ $\\to u_E(-)$ $\\xrightarrow{R_f} u_{G2}(-)$，使净差模输入 $u_{G1} - u_{G2}$ 反而增大，彻底变为正反馈导致电路自锁饱和！",
      keyFormula: "$\\text{运放输入端对调} \\implies \\text{环路反相} \\implies \\text{负反馈变正反馈}$"
    },
    {
      id: "s5-q13",
      chapter: 5,
      sourceId: "c5-p5-14",
      sourceLabel: "习题 5.14 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 3,
      stem: "关于图 P5.14 压控恒流源电路的设计原理与电气性能，下列说法正确的有：",
      images: ["assets/circuits/p5_14.png"],
      imageCaption: "图 P5.14",
      options: [
        "输入级采用对称 MOSFET 差分放大电路，兼具极高输入电阻与抑制零点漂移的双重优势",
        "引入深度电流串联负反馈后，电路呈现极高输入电阻与极高输出电阻，近似理想压控恒流源（VCCS）",
        "其精确互导放大倍数公式为 $A_{gf} = \\frac{i_L}{u_I} \\approx \\frac{R_1 + R_f + R_6}{R_1 R_6}$",
        "增大取样电阻 $R_6$ 的阻值，可以在电源电压 $+V_{CC}$ 不变的情况下显著提高最大不失真输出电流 $i_{L\\max}$"
      ],
      answer: [0, 1, 2],
      explanation: "A、B、C 三项均完全正确！D 项错误：在固定电源电压 $+V_{CC}$ 下，取样电阻 $R_6$ 越大，相同电流在 $R_6$ 上消耗的压降 $i_{R6} R_6$ 越大，留给输出管集-射极和电流表的电压裕量越小，输出管越早进入饱和区，反而会**减小**最大不失真输出电流 $i_{L\\max}$。",
      keyFormula: "$A_{gf} = \\frac{i_L}{u_I} = \\frac{R_1 + R_f + R_6}{R_1 R_6}$"
    },

    // =========================================================================
    // c6-p6-4 习题 6.4 & 6.5：T 型反馈网络反相比例电路与四种故障诊断（7 题）
    // =========================================================================
    {
      id: "s6-q01",
      chapter: 6,
      sourceId: "c6-p6-4",
      sourceLabel: "习题 6.4 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "fill",
      difficulty: 2,
      stem: "图 P6.4 所示 T 型反馈反相比例运算电路中，$R_1 = 50\\text{ k}\\Omega$，$R_2 = R_3 = 100\\text{ k}\\Omega$，$R_4 = 2\\text{ k}\\Omega$，运放理想。试求电路的电压放大倍数（比例系数）$A_{uf} = u_O / u_I$（注意保留负号）：",
      images: ["assets/circuits/p6_4.png"],
      imageCaption: "图 P6.4 T型反馈网络反相比例电路",
      answer: {
        display: "-104",
        unit: "",
        numValue: -104,
        tolerance: 0.5,
        aliases: ["-104", "-104.0"]
      },
      explanation: "先求 T 型网络等效反馈电阻：$R_{eq} = R_2 + R_3 + \\frac{R_2 R_3}{R_4} = 100 + 100 + \\frac{100 \\times 100}{2} = 5200\\text{ k}\\Omega$。由此得反相比例放大倍数 $A_{uf} = -\\frac{R_{eq}}{R_1} = -\\frac{5200}{50} = -104$。",
      keyFormula: "$A_{uf} = -\\frac{R_2 + R_3 + R_2 R_3 / R_4}{R_1} = -104$"
    },
    {
      id: "s6-q02",
      chapter: 6,
      sourceId: "c6-p6-4",
      sourceLabel: "习题 6.4 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 1,
      stem: "在图 P6.4 所示电路中（$R_1 = 50\\text{ k}\\Omega, R_2 = R_3 = 100\\text{ k}\\Omega, R_4 = 2\\text{ k}\\Omega$），电路的输入电阻 $R_i$ 与 T 型网络的等效反馈电阻 $R_{eq}$ 分别为：",
      images: ["assets/circuits/p6_4.png"],
      imageCaption: "图 P6.4",
      options: [
        "$R_i = 50\\text{ k}\\Omega$，$R_{eq} = 5200\\text{ k}\\Omega$",
        "$R_i = 150\\text{ k}\\Omega$，$R_{eq} = 5000\\text{ k}\\Omega$",
        "$R_i = 50\\text{ k}\\Omega$，$R_{eq} = 202\\text{ k}\\Omega$",
        "$R_i = \\infty$，$R_{eq} = 5200\\text{ k}\\Omega$"
      ],
      answer: 0,
      explanation: "由于运放反相端虚地（$u_- = u_+ = 0$），信号源看进去的输入电阻就是 $R_i = R_1 = 50\\text{ k}\\Omega$；T 型网络等效反馈电阻 $R_{eq} = R_2 + R_3 + \\frac{R_2 R_3}{R_4} = 100 + 100 + 5000 = 5200\\text{ k}\\Omega$。",
      keyFormula: "$R_i = R_1 = 50\\text{ k}\\Omega,\\quad R_{eq} = 5200\\text{ k}\\Omega$"
    },
    {
      id: "s6-q03",
      chapter: 6,
      sourceId: "c6-p6-4",
      sourceLabel: "习题 6.5(1) · 故障诊断",
      isHomeworkCore: false,
      variantTag: "故障诊断",
      type: "fill",
      difficulty: 2,
      stem: "在图 P6.4 所示电路中，设运放最大不失真输出电压 $\\pm U_{OM} = \\pm 14\\text{ V}$，输入直流电压 $u_I = +2\\text{ V}$。若电阻 $R_2$ 发生**短路**故障，此时输出电压 $u_O$ 等于多少 $\\text{V}$？",
      images: ["assets/circuits/p6_4.png"],
      imageCaption: "图 P6.4",
      answer: {
        display: "-4 V",
        unit: "V",
        numValue: -4,
        tolerance: 0.1,
        aliases: ["-4", "-4.0", "-4V", "-4 V"]
      },
      explanation: "当 $R_2$ 短路时，节点 $M$ 直接连至反相端（虚地 $u_M = u_- = 0$），故接地电阻 $R_4$ 两端电压为零、无电流流过，等效反馈电阻退化为 $R_{eq} = R_3 = 100\\text{ k}\\Omega$。于是 $u_O = -\\frac{R_3}{R_1} u_I = -\\frac{100}{50} \\times 2 = -4\\text{ V}$（未饱和）。",
      keyFormula: "$R_2\\text{ 短路} \\implies u_M = 0 \\implies u_O = -\\frac{R_3}{R_1} u_I = -4\\text{ V}$"
    },
    {
      id: "s6-q04",
      chapter: 6,
      sourceId: "c6-p6-4",
      sourceLabel: "习题 6.5(3) · 故障诊断",
      isHomeworkCore: false,
      variantTag: "故障诊断",
      type: "single",
      difficulty: 2,
      stem: "在图 P6.4 所示电路中，设 $\\pm U_{OM} = \\pm 14\\text{ V}$，$u_I = +2\\text{ V}$。若电阻 $R_4$ 发生**短路**故障，输出电压 $u_O$ 将变为：",
      images: ["assets/circuits/p6_4.png"],
      imageCaption: "图 P6.4",
      options: [
        "$0\\text{ V}$",
        "$-4\\text{ V}$",
        "$-8\\text{ V}$",
        "$-14\\text{ V}$"
      ],
      answer: 3,
      explanation: "当 $R_4$ 短路时，节点 $M$ 被直接短路到地，输出端 $u_O$ 经 $R_3$ 接地而无法向反相端提供任何反馈信号，运放进入**开环**状态！此时 $u_+ = 0$，而反相端电位 $u_- = u_I\\frac{R_2}{R_1+R_2} = +1.33\\text{ V} > u_+$，故运放立刻负向饱和输出 $u_O = -U_{OM} = -14\\text{ V}$。",
      keyFormula: "$R_4\\text{ 短路} \\implies M\\text{ 接地、反馈中断开环} \\implies u_O = -U_{OM} = -14\\text{ V}$"
    },
    {
      id: "s6-q05",
      chapter: 6,
      sourceId: "c6-p6-4",
      sourceLabel: "习题 6.5(4) · 故障诊断",
      isHomeworkCore: false,
      variantTag: "故障诊断",
      type: "fill",
      difficulty: 2,
      stem: "在图 P6.4 所示电路中，设 $\\pm U_{OM} = \\pm 14\\text{ V}$，$u_I = +2\\text{ V}$。若电阻 $R_4$ 发生**断路**故障，此时输出电压 $u_O$ 等于多少 $\\text{V}$？",
      images: ["assets/circuits/p6_4.png"],
      imageCaption: "图 P6.4",
      answer: {
        display: "-8 V",
        unit: "V",
        numValue: -8,
        tolerance: 0.1,
        aliases: ["-8", "-8.0", "-8V", "-8 V"]
      },
      explanation: "当 $R_4$ 断路时，$R_2$ 与 $R_3$ 简单串联作为反馈电阻，$R_{eq} = R_2 + R_3 = 200\\text{ k}\\Omega$。此时 $u_O = -\\frac{R_2 + R_3}{R_1} u_I = -\\frac{200}{50} \\times 2 = -8\\text{ V}$（未超限幅 $\\pm 14\\text{ V}$）。",
      keyFormula: "$R_4\\text{ 断路} \\implies u_O = -\\frac{R_2 + R_3}{R_1} u_I = -8\\text{ V}$"
    },
    {
      id: "s6-q06",
      chapter: 6,
      sourceId: "c6-p6-4",
      sourceLabel: "习题 6.5(1)(2) · 故障诊断",
      isHomeworkCore: false,
      variantTag: "故障诊断",
      type: "judge",
      difficulty: 2,
      stem: "在图 P6.4 电路中（$R_2 = R_3 = 100\\text{ k}\\Omega$，理想运放，$u_I = +2\\text{ V}$，$\\pm U_{OM} = \\pm 14\\text{ V}$），发生“$R_2$ 短路”与发生“$R_3$ 短路”两种单一故障时，电路的输出电压 $u_O$ 数值完全相同。",
      images: ["assets/circuits/p6_4.png"],
      imageCaption: "图 P6.4",
      answer: true,
      explanation: "正确！$R_2$ 短路时 $u_M = u_- = 0$，反馈电阻仅剩 $R_3 = 100\\text{ k}\\Omega$；$R_3$ 短路时 $u_M = u_O$，$R_4$ 只是接在理想运放输出端的负载而不影响输出电压，反馈电阻仅剩 $R_2 = 100\\text{ k}\\Omega$。由于原电路中 $R_2 = R_3 = 100\\text{ k}\\Omega$，两种故障下均有 $u_O = -\\frac{100}{50} \\times 2 = -4\\text{ V}$，完全相同！",
      keyFormula: "$R_2\\text{ 短路}: -\\frac{R_3}{R_1}u_I = -4\\text{ V};\\quad R_3\\text{ 短路}: -\\frac{R_2}{R_1}u_I = -4\\text{ V}$"
    },
    {
      id: "s6-q07",
      chapter: 6,
      sourceId: "c6-p6-4",
      sourceLabel: "习题 6.4 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 3,
      stem: "关于图 P6.4 所示 T 型反馈网络反相比例运算电路的工程意义与参数配置，下列说法正确的有：",
      images: ["assets/circuits/p6_4.png"],
      imageCaption: "图 P6.4",
      options: [
        "可用中小阻值的精密电阻实现等效数 $\\text{M}\\Omega$ 的反馈电阻，避免超高阻值电阻带来的热噪声与精度差问题",
        "能够在获得高电压增益的同时，维持较高的输入电阻 $R_i = R_1$",
        "若要减小输出失调，同相端平衡电阻 $R_5$ 应按反相端对地直流等效电阻 $R_1 \\parallel [R_2 + (R_3 \\parallel R_4)] \\approx 33.6\\text{ k}\\Omega$ 选取",
        "同相端平衡电阻 $R_5$ 应直接等于 $R_1 \\parallel R_{eq} = 50\\text{ k}\\Omega \\parallel 5200\\text{ k}\\Omega \\approx 49.5\\text{ k}\\Omega$"
      ],
      answer: [0, 1, 2],
      explanation: "A、B、C 均正确！特别注意 C 与 D 的对比：计算直流输入偏置电流的平衡电阻 $R_5$ 时，应令 $u_I = 0$ 且理想运放输出端对地短路（$u_O = 0$），从反相端看进去的直流电阻是 $R_1$ 与 $R_2 + (R_3 \\parallel R_4)$ 的并联（约 $33.6\\text{ k}\\Omega$），而**不是** $R_1 \\parallel R_{eq}$！",
      keyFormula: "$R_5 = R_1 \\parallel [R_2 + (R_3 \\parallel R_4)] \\approx 33.6\\text{ k}\\Omega$"
    },

    // =========================================================================
    // c6-p6-8 习题 6.8：稳压管基准的运放浮地恒流源电路（6 题）
    // =========================================================================
    {
      id: "s6-q08",
      chapter: 6,
      sourceId: "c6-p6-8",
      sourceLabel: "习题 6.8(1) · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "fill",
      difficulty: 2,
      stem: "在图 P6.8 所示恒流源电路中，稳压管稳定电压 $U_Z = 6\\text{ V}$，$R_1 = R_2 = 10\\text{ k}\\Omega$，集成运放理想且工作在线性区。试求流过负载电阻 $R_L$ 的电流 $I_L$（单位：$\\text{mA}$）：",
      images: ["assets/circuits/p6_8.png"],
      imageCaption: "图 P6.8 稳压管基准运放恒流源电路",
      answer: {
        display: "0.6 mA",
        unit: "mA",
        numValue: 0.6,
        tolerance: 0.02,
        aliases: ["0.6", "0.6mA", "0.6 mA", "0.60", "0.60mA"]
      },
      explanation: "由同相端虚断得 $u_+ = U_Z = 6\\text{ V}$；由虚短得 $u_- = u_+ = 6\\text{ V}$；流过 $R_2$ 的电流 $I_{R2} = \\frac{u_-}{R_2} = \\frac{6\\text{ V}}{10\\text{ k}\\Omega} = 0.6\\text{ mA}$。再由反相端虚断，该电流全部由负载 $R_L$ 提供，故 $I_L = 0.6\\text{ mA}$。",
      keyFormula: "$I_L = \\frac{U_Z}{R_2} = \\frac{6\\text{ V}}{10\\text{ k}\\Omega} = 0.6\\text{ mA}$"
    },
    {
      id: "s6-q09",
      chapter: 6,
      sourceId: "c6-p6-8",
      sourceLabel: "习题 6.8(2) · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "在图 P6.8 所示电路中保持 $U_Z = 6\\text{ V}$ 不变，若要求输出恒流值 $I_L$ 的可调范围为 $1\\text{ mA} \\sim 10\\text{ mA}$，则采样电阻 $R_2$ 的取值范围应为：",
      images: ["assets/circuits/p6_8.png"],
      imageCaption: "图 P6.8",
      options: [
        "$60\\ \\Omega \\sim 600\\ \\Omega$",
        "$0.6\\text{ k}\\Omega \\sim 6\\text{ k}\\Omega$",
        "$1\\text{ k}\\Omega \\sim 10\\text{ k}\\Omega$",
        "$6\\text{ k}\\Omega \\sim 60\\text{ k}\\Omega$"
      ],
      answer: 1,
      explanation: "由 $I_L = \\frac{U_Z}{R_2}$ 得 $R_2 = \\frac{U_Z}{I_L}$。当 $I_L = 10\\text{ mA}$ 时 $R_2 = \\frac{6\\text{ V}}{10\\text{ mA}} = 0.6\\text{ k}\\Omega$；当 $I_L = 1\\text{ mA}$ 时 $R_2 = \\frac{6\\text{ V}}{1\\text{ mA}} = 6\\text{ k}\\Omega$。故 $R_2 \\in [0.6\\text{ k}\\Omega,\\, 6\\text{ k}\\Omega]$。",
      keyFormula: "$R_2 = \\frac{U_Z}{I_L} \\in [0.6\\text{ k}\\Omega,\\, 6\\text{ k}\\Omega]$"
    },
    {
      id: "s6-q10",
      chapter: 6,
      sourceId: "c6-p6-8",
      sourceLabel: "习题 6.8 · 组态判别",
      isHomeworkCore: false,
      variantTag: "组态判别",
      type: "single",
      difficulty: 1,
      stem: "图 P6.8 所示浮地负载恒流源电路中，通过负载 $R_L$ 与电阻 $R_2$ 引入集成运放的负反馈组态属于：",
      images: ["assets/circuits/p6_8.png"],
      imageCaption: "图 P6.8",
      options: [
        "电压串联负反馈",
        "电压并联负反馈",
        "电流串联负反馈",
        "电流并联负反馈"
      ],
      answer: 2,
      explanation: "反馈量 $u_- = I_L R_2$ 正比于流过负载 $R_L$ 的输出电流 $I_L$（将 $R_L$ 短路时 $I_L$ 依然流过 $R_2$，反馈存在），属于**电流反馈**；基准电压 $U_Z$ 接同相端，反馈电压 $u_-$ 接反相端（异端电压串联比较），属于**串联反馈**。故为**电流串联负反馈**。",
      keyFormula: "$u_- = I_L R_2\\text{ 与 }u_+ = U_Z\\text{ 串联比较} \\Rightarrow \\text{电流串联负反馈}$"
    },
    {
      id: "s6-q11",
      chapter: 6,
      sourceId: "c6-p6-8",
      sourceLabel: "习题 6.8 · 参数变式",
      isHomeworkCore: false,
      variantTag: "参数变式",
      type: "fill",
      difficulty: 3,
      stem: "在图 P6.8 中已知 $U_Z = 6\\text{ V}$，$R_2 = 10\\text{ k}\\Omega$（即 $I_L = 0.6\\text{ mA}$）。设集成运放的最大不失真输出电压为 $+U_{OM} = +12\\text{ V}$，则为保证负载电流 $I_L$ 维持 $0.6\\text{ mA}$ 恒定不变，负载电阻 $R_L$ 允许的最大阻值 $R_{L\\max}$ 为多少 $\\text{k}\\Omega$？",
      images: ["assets/circuits/p6_8.png"],
      imageCaption: "图 P6.8",
      answer: {
        display: "10 kΩ",
        unit: "kΩ",
        numValue: 10,
        tolerance: 0.2,
        aliases: ["10", "10.0", "10k", "10kΩ", "10 kΩ", "10kohm"]
      },
      explanation: "注意运放输出端对地电压并非 $U_O$，而是 $u_{OA} = u_- + U_O = U_Z + I_L R_L$！为防止运放正向饱和，必须满足 $U_Z + I_L R_L \\le U_{OM}$，即 $6 + 0.6\\text{ mA} \\cdot R_L \\le 12\\text{ V}$，解得 $R_{L\\max} = \\frac{12 - 6}{0.6\\text{ mA}} = 10\\text{ k}\\Omega$。",
      keyFormula: "$u_{OA} = U_Z + I_L R_L \\le U_{OM} \\implies R_{L\\max} = \\frac{U_{OM} - U_Z}{I_L} = 10\\text{ k}\\Omega$"
    },
    {
      id: "s6-q12",
      chapter: 6,
      sourceId: "c6-p6-8",
      sourceLabel: "习题 6.8 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 1,
      stem: "在图 P6.8 所示理想运放恒流源中，将同相端串联电阻 $R_1$ 的阻值减半（由 $10\\text{ k}\\Omega$ 改为 $5\\text{ k}\\Omega$），可使负载恒定电流 $I_L$ 增大一倍（由 $0.6\\text{ mA}$ 变为 $1.2\\text{ mA}$）。",
      images: ["assets/circuits/p6_8.png"],
      imageCaption: "图 P6.8",
      answer: false,
      explanation: "错误！理想运放同相端虚断（$i_+ = 0$），电阻 $R_1$ 上没有电流、不产生压降，$u_+$ 始终等于 $U_Z = 6\\text{ V}$，因此改变 $R_1$ 完全不会改变 $I_L$！要使 $I_L$ 增大一倍，应减小反相端采样电阻 $R_2$。",
      keyFormula: "$i_+ = 0 \\implies u_+ = U_Z\\text{ 与 }R_1\\text{ 无关},\\quad I_L = \\frac{U_Z}{R_2}$"
    },
    {
      id: "s6-q13",
      chapter: 6,
      sourceId: "c6-p6-8",
      sourceLabel: "习题 6.8 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 2,
      stem: "关于图 P6.8 所示稳压管基准运放恒流源电路，下列说法正确的有：",
      images: ["assets/circuits/p6_8.png"],
      imageCaption: "图 P6.8",
      options: [
        "负载电阻 $R_L$ 两端均不直接接地，属于“浮地负载”恒流源",
        "在运放处于线性区且不超过最大输出电流的范围内，调节 $R_L$ 时负载电压 $U_O = I_L R_L$ 随之线性变化而 $I_L$ 恒定",
        "若稳压管 $D_Z$ 发生断路故障，$u_+$ 将上升至 $+V_{CC}$，导致电路失控、$I_L$ 剧增甚至运放饱和",
        "只要增大电源电压 $+V_{CC}$，$I_L$ 就会随之成正比增大"
      ],
      answer: [0, 1, 2],
      explanation: "A、B、C 均正确！D 项错误：在稳压管 $D_Z$ 正常反向击穿稳压的范围内，改变 $+V_{CC}$ 只会改变限流电阻 $R$ 与稳压管 $D_Z$ 的电流，基准电压 $U_Z = 6\\text{ V}$ 保持稳定，因此恒流值 $I_L = U_Z / R_2$ 基本不受 $+V_{CC}$ 波动的影响。",
      keyFormula: "$U_O = I_L R_L,\\quad I_L = \\frac{U_Z}{R_2}\\text{（与 }+V_{CC}\\text{、}R_L\\text{ 无关）}$"
    },

    // =========================================================================
    // c6-p6-23 习题 6.23：状态变量型通用二阶有源滤波电路（6 题）
    // =========================================================================
    {
      id: "s6-q14",
      chapter: 6,
      sourceId: "c6-p6-23",
      sourceLabel: "习题 6.23 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "在图 P6.23 所示状态变量型二阶有源滤波电路中，若分别以 $u_{O1}$、$u_{O2}$、$u_{O3}$ 作为电路输出端，则它们对应的滤波类型依次为：",
      images: ["assets/circuits/p6_23.png"],
      imageCaption: "图 P6.23 状态变量型二阶有源滤波电路",
      options: [
        "低通（LPF）、带通（BPF）、高通（HPF）",
        "高通（HPF）、带通（BPF）、低通（LPF）",
        "带通（BPF）、高通（HPF）、低通（LPF）",
        "高通（HPF）、带阻（BEF）、低通（LPF）"
      ],
      answer: 1,
      explanation: "由于 $A_2$ 与 $A_3$ 均为反相积分器，在复频域有 $U_{O2} = -\\frac{1}{s R_6 C} U_{O1}$、$U_{O3} = \\frac{1}{s^2 R_6 R_7 C^2} U_{O1}$。联立 $A_1$ 求和方程后，三路传递函数分母相同，分子分别正比于 $s^2$（$u_{O1}$ 高通）、$s$（$u_{O2}$ 带通）和常数 $1$（$u_{O3}$ 低通），即“一高二带三低”！",
      keyFormula: "$u_{O1}\\propto s^2(\\text{HPF}),\\quad u_{O2}\\propto s(\\text{BPF}),\\quad u_{O3}\\propto 1(\\text{LPF})$"
    },
    {
      id: "s6-q15",
      chapter: 6,
      sourceId: "c6-p6-23",
      sourceLabel: "习题 6.23 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "single",
      difficulty: 1,
      stem: "在图 P6.23 所示电路中，由运放 $A_2$（含 $R_6, C$）和运放 $A_3$（含 $R_7, C$）分别构成的单元电路类型是：",
      images: ["assets/circuits/p6_23.png"],
      imageCaption: "图 P6.23",
      options: [
        "反相微分运算电路",
        "同相比例运算电路",
        "反相积分运算电路",
        "有源一阶高通滤波电路"
      ],
      answer: 2,
      explanation: "$A_2$ 与 $A_3$ 同相端均接地，输入经电阻（$R_6$ 或 $R_7$）接反相端，反馈支路均为纯电容 $C$，是标准的**反相积分运算电路**，传递函数分别为 $-\\frac{1}{s R_6 C}$ 与 $-\\frac{1}{s R_7 C}$。",
      keyFormula: "$H_{A2}(s) = -\\frac{1}{s R_6 C},\\quad H_{A3}(s) = -\\frac{1}{s R_7 C}$"
    },
    {
      id: "s6-q16",
      chapter: 6,
      sourceId: "c6-p6-23",
      sourceLabel: "习题 6.23 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "single",
      difficulty: 2,
      stem: "采用极限频率法分析图 P6.23：当输入正弦信号频率 $f \\to \\infty$ 时，两个积分电容 $C$ 均视为交流短路，此时三个输出端的幅值情况为：",
      images: ["assets/circuits/p6_23.png"],
      imageCaption: "图 P6.23",
      options: [
        "$u_{O1} = 0$，$u_{O2} = 0$，仅 $u_{O3} \\neq 0$",
        "$u_{O2} = 0$，$u_{O3} = 0$，仅 $u_{O1} \\neq 0$",
        "$u_{O1} = 0$，$u_{O3} = 0$，仅 $u_{O2} \\neq 0$",
        "$u_{O1}, u_{O2}, u_{O3}$ 均等于零"
      ],
      answer: 1,
      explanation: "当 $f \\to \\infty$ 时，积分电容 $C$ 容抗趋零（短路），$A_2$ 与 $A_3$ 的输出端均直接短接到各自的虚地反相端，故 $u_{O2} = 0$、$u_{O3} = 0$；此时 $A_1$ 退化为纯电阻同相比例电路，输出 $u_{O1} = k_1 u_I \\neq 0$，直观印证了 $u_{O1}$ 为高通输出！",
      keyFormula: "$f \\to \\infty \\implies C\\text{ 短路} \\implies u_{O2}=u_{O3}=0,\\; u_{O1} \\neq 0$"
    },
    {
      id: "s6-q17",
      chapter: 6,
      sourceId: "c6-p6-23",
      sourceLabel: "习题 6.23 · 参数变式",
      isHomeworkCore: false,
      variantTag: "参数变式",
      type: "fill",
      difficulty: 3,
      stem: "在图 P6.23 状态变量滤波器中，取 $R_3 = R_4 = 10\\text{ k}\\Omega$，两级积分器参数相同：$R_6 = R_7 = 10\\text{ k}\\Omega$，$C = 0.01\\ \\mu\\text{F}$。试求该二阶有源滤波器的特征频率 $f_0 = \\frac{1}{2\\pi R_6 C}$ 约为多少 $\\text{kHz}$（保留两位小数）？",
      images: ["assets/circuits/p6_23.png"],
      imageCaption: "图 P6.23",
      answer: {
        display: "1.59 kHz",
        unit: "kHz",
        numValue: 1.59,
        tolerance: 0.05,
        aliases: ["1.59", "1.59kHz", "1.59 kHz", "1.6", "1.6kHz", "1.6 kHz"]
      },
      explanation: "由传递函数特征分母 $s^2 R_6 R_7 C^2 + k_2 s R_7 C + \\frac{R_4}{R_3} = 0$，得特征角频率 $\\omega_0 = \\frac{1}{C}\\sqrt{\\frac{R_4}{R_3 R_6 R_7}}$。当 $R_3 = R_4$ 且 $R_6 = R_7 = 10\\text{ k}\\Omega$ 时，$f_0 = \\frac{1}{2\\pi R_6 C} = \\frac{1}{2\\pi \\times 10^4 \\times 10^{-8}} \\approx 1591.5\\text{ Hz} \\approx 1.59\\text{ kHz}$。",
      keyFormula: "$f_0 = \\frac{1}{2\\pi C}\\sqrt{\\frac{R_4}{R_3 R_6 R_7}} = \\frac{1}{2\\pi R_6 C} \\approx 1.59\\text{ kHz}$"
    },
    {
      id: "s6-q18",
      chapter: 6,
      sourceId: "c6-p6-23",
      sourceLabel: "习题 6.23 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 2,
      stem: "在图 P6.23 电路基础上，只需外接一级反相（或同相）求和电路，将高通输出 $u_{O1}$ 与低通输出 $u_{O3}$ 按同极性加权相加，即可方便地得到二阶有源带阻（陷波）滤波输出。",
      images: ["assets/circuits/p6_23.png"],
      imageCaption: "图 P6.23",
      answer: true,
      explanation: "正确！由传递函数 $H_1(s) = \\frac{k_1 s^2 R_6 R_7 C^2}{D(s)}$ 和 $H_3(s) = \\frac{k_1}{D(s)}$ 可见，$u_{O1}$ 与 $u_{O3}$ 经两级反相积分后符号同为正；将两者等权（或按需加权）同号叠加，分子即变为 $s^2 + \\omega_0^2$（在 $s = \\mathrm{j}\\omega_0$ 处零点抵消输出为零），从而构成标准二阶带阻（陷波）滤波器！",
      keyFormula: "$H_{\\text{BEF}}(s) = H_{\\text{HPF}}(s) + H_{\\text{LPF}}(s) \\propto \\frac{s^2 + \\omega_0^2}{s^2 + \\frac{\\omega_0}{Q}s + \\omega_0^2}$"
    },
    {
      id: "s6-q19",
      chapter: 6,
      sourceId: "c6-p6-23",
      sourceLabel: "习题 6.23 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 3,
      stem: "关于图 P6.23 状态变量型通用二阶有源滤波器的环路反馈与调谐特性，下列说法正确的有：",
      images: ["assets/circuits/p6_23.png"],
      imageCaption: "图 P6.23",
      options: [
        "$u_{O2}$ 经电阻 $R_5$ 反馈至 $A_1(+)$ 的支路因经过了反相级 $A_2$，总体构成负反馈（阻尼反馈）",
        "$u_{O3}$ 经电阻 $R_3$ 反馈至 $A_1(-)$ 的全局回路共经历三次反相，总体构成负反馈",
        "单独改变电阻 $R_5$ 可以独立调节滤波器的品质因数 $Q$，而不改变特征频率 $f_0$",
        "带通输出 $u_{O2}$ 与高通输出 $u_{O1}$ 在任意频率下始终保持同相位"
      ],
      answer: [0, 1, 2],
      explanation: "A、B、C 三项均完全正确（这也是状态变量滤波器便于独立调节 $f_0$ 与 $Q$ 的核心优点）！D 项错误：$u_{O2}$ 是 $u_{O1}$ 经反相积分器 $A_2$ 得到的，$\\dot{U}_{O2} = -\\frac{1}{\\mathrm{j}\\omega R_6 C}\\dot{U}_{O1} = \\frac{\\mathrm{j}}{\\omega R_6 C}\\dot{U}_{O1}$，两者相位相差 $90^\\circ$ 而非同相。",
      keyFormula: "$Q\\text{ 由 }R_5\\text{ 独立调节},\\quad f_0\\text{ 由 }R_6, R_7, C\\text{ 决定}$"
    },

    // =========================================================================
    // c7-p7-6 习题 7.6：RC 文氏电桥正弦波振荡电路（6 题）
    // =========================================================================
    {
      id: "s7-q01",
      chapter: 7,
      sourceId: "c7-p7-6",
      sourceLabel: "习题 7.6(1) · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "fill",
      difficulty: 2,
      stem: "图 P7.6 所示 RC 文氏电桥正弦波振荡电路中，反相端接地电阻 $R = 10\\text{ k}\\Omega$，反馈电阻 $R_f = 18\\text{ k}\\Omega$ 串联调节电位器 $R'_w$（最大 $5.1\\text{ k}\\Omega$）。为保证电路能够起振，电位器接入环路的阻值 $R'_w$ 至少应大于多少 $\\text{k}\\Omega$？",
      images: ["assets/circuits/p7_6.png"],
      imageCaption: "图 P7.6 RC 桥式正弦波振荡电路",
      answer: {
        display: "2 kΩ",
        unit: "kΩ",
        numValue: 2,
        tolerance: 0.05,
        aliases: ["2", "2.0", "2k", "2kΩ", "2 kΩ", "2kohm"]
      },
      explanation: "文氏电桥起振条件为同相放大倍数 $A_{uf} = 1 + \\frac{R_f + R'_w}{R} > 3$，即 $R_f + R'_w > 2R = 20\\text{ k}\\Omega$。已知 $R_f = 18\\text{ k}\\Omega$，故 $R'_w > 20 - 18 = 2\\text{ k}\\Omega$。",
      keyFormula: "$1 + \\frac{R_f + R'_w}{R} > 3 \\implies R'_w > 2R - R_f = 2\\text{ k}\\Omega$"
    },
    {
      id: "s7-q02",
      chapter: 7,
      sourceId: "c7-p7-6",
      sourceLabel: "习题 7.6(2) · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "图 P7.6 选频网络中，每臂串联有固定电阻 $R_1 = 10\\text{ k}\\Omega$ 与同轴双联电位器 $R_2$（$0 \\sim 100\\text{ k}\\Omega$），电容 $C = 0.01\\ \\mu\\text{F}$。调节 $R_2$ 时，电路的输出振荡频率调节范围约为：",
      images: ["assets/circuits/p7_6.png"],
      imageCaption: "图 P7.6",
      options: [
        "$159\\text{ Hz} \\sim 1.6\\text{ kHz}$",
        "$145\\text{ Hz} \\sim 1.6\\text{ kHz}$",
        "$14.5\\text{ Hz} \\sim 159\\text{ Hz}$",
        "$1.45\\text{ kHz} \\sim 16\\text{ kHz}$"
      ],
      answer: 1,
      explanation: "选频臂电阻 $R_{\\text{臂}} = R_1 + R_2 \\in [10\\text{ k}\\Omega,\\, 110\\text{ k}\\Omega]$。最高频率 $f_{\\max} = \\frac{1}{2\\pi \\times 10^4 \\times 10^{-8}} \\approx 1592\\text{ Hz} \\approx 1.6\\text{ kHz}$；最低频率 $f_{\\min} = \\frac{1}{2\\pi \\times 1.1\\times 10^5 \\times 10^{-8}} \\approx 144.7\\text{ Hz} \\approx 145\\text{ Hz}$。注意别漏加 $R_1 = 10\\text{ k}\\Omega$ 而错选 A！",
      keyFormula: "$f_0 = \\frac{1}{2\\pi(R_1+R_2)C} \\in [145\\text{ Hz},\\, 1.6\\text{ kHz}]$"
    },
    {
      id: "s7-q03",
      chapter: 7,
      sourceId: "c7-p7-6",
      sourceLabel: "习题 7.6 · 参数变式",
      isHomeworkCore: false,
      variantTag: "参数变式",
      type: "fill",
      difficulty: 2,
      stem: "若将图 P7.6 选频网络中的两只电容 $C$ 均由 $0.01\\ \\mu\\text{F}$ 更换为 $0.1\\ \\mu\\text{F}$（其余电阻不变，$R_1 = 10\\text{ k}\\Omega$，$R_2 = 0 \\sim 100\\text{ k}\\Omega$），则该振荡电路的最高振荡频率 $f_{\\max}$ 约为多少 $\\text{Hz}$（取整数）？",
      images: ["assets/circuits/p7_6.png"],
      imageCaption: "图 P7.6",
      answer: {
        display: "159 Hz",
        unit: "Hz",
        numValue: 159,
        tolerance: 3,
        aliases: ["159", "159Hz", "159 Hz", "160", "160Hz", "160 Hz"]
      },
      explanation: "电容 $C$ 增大为原来的 $10$ 倍，振荡频率整体降为原来的 $\\frac{1}{10}$。当 $R_2 = 0$ 时，$f_{\\max} = \\frac{1}{2\\pi \\times 10\\text{ k}\\Omega \\times 0.1\\ \\mu\\text{F}} = \\frac{1000}{2\\pi} \\approx 159.2\\text{ Hz}$。",
      keyFormula: "$f_{\\max} = \\frac{1}{2\\pi R_1 C} \\approx 159\\text{ Hz}$"
    },
    {
      id: "s7-q04",
      chapter: 7,
      sourceId: "c7-p7-6",
      sourceLabel: "习题 7.6 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "single",
      difficulty: 1,
      stem: "在图 P7.6 的 RC 串并联正反馈网络中，将定值电阻 $R_1 = 10\\text{ k}\\Omega$ 与可变电位器 $R_2$ 串联使用的主要目的是：",
      images: ["assets/circuits/p7_6.png"],
      imageCaption: "图 P7.6",
      options: [
        "提高电路在谐振频率处的正反馈系数，使其大于 $1/3$",
        "限定最高振荡频率，并防止 $R_2$ 调至零时电容直接短接运放输出端与同相端造成过载停振",
        "提供运放同相端的直流电源偏置",
        "替代非线性稳幅环节，自动消除波形削波失真"
      ],
      answer: 1,
      explanation: "若没有固定电阻 $R_1$，当双联电位器 $R_2$ 调到 $0$ 时，选频电阻变为零，并联臂电阻直接将同相端短接到地且串联电容将输出端直接短接到地，既无法限定最高频率 $f_{\\max}$ 又会使运放输出严重过载。",
      keyFormula: "$R_{\\text{臂}\\min} = R_1 = 10\\text{ k}\\Omega \\implies f_{\\max} = \\frac{1}{2\\pi R_1 C}$"
    },
    {
      id: "s7-q05",
      chapter: 7,
      sourceId: "c7-p7-6",
      sourceLabel: "习题 7.6 · 故障诊断",
      isHomeworkCore: false,
      variantTag: "故障诊断",
      type: "judge",
      difficulty: 2,
      stem: "在图 P7.6 所示电路中，若将电位器 $R'_w$ 调至最大阻值 $5.1\\text{ k}\\Omega$，由于同相放大倍数 $A_{uf} = 3.31$ 明显大于 $3$ 且电路缺乏非线性稳幅元件，输出正弦波会产生明显的双向顶部削波失真。",
      images: ["assets/circuits/p7_6.png"],
      imageCaption: "图 P7.6",
      answer: true,
      explanation: "正确！起振后幅值不断增长，因图 P7.6 负反馈支路为纯线性电阻，环路增益 $|\\dot{A}_{uf}\\dot{F}| = 3.31/3 \\approx 1.10 > 1$ 无法随幅值自动回落至 $1$，只能依赖运放进入饱和区限幅来维持稳态，因而输出波形会出现严重的双向削波失真。",
      keyFormula: "$A_{uf} = 1 + \\frac{18 + 5.1}{10} = 3.31 > 3\\text{（无稳幅环节} \\Rightarrow \\text{削波失真）}$"
    },
    {
      id: "s7-q06",
      chapter: 7,
      sourceId: "c7-p7-6",
      sourceLabel: "习题 7.6 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 2,
      stem: "为使图 P7.6 所示 RC 文氏电桥振荡电路既易于起振又能输出低失真的稳定正弦波，下列自动稳幅改进方案正确的有：",
      images: ["assets/circuits/p7_6.png"],
      imageCaption: "图 P7.6",
      options: [
        "在反馈支路 $R_f$ 两端并联两只反并联二极管（或串接小电阻后并联），随输出幅值增大自动减小等效反馈电阻",
        "用负温度系数（NTC）热敏电阻替代负反馈支路中的部分反馈电阻 $R_f$",
        "用正温度系数（PTC）热敏电阻（或小灯泡）替代反相端接地电阻 $R$",
        "将图中的正反馈支路与负反馈支路整体互换位置"
      ],
      answer: [0, 1, 2],
      explanation: "稳幅的核心原则是：当输出幅值 $u_O$ 增大时，自动减小同相比例放大倍数 $A_{uf} = 1 + \\frac{R_{f\\text{总}}}{R}$，使 $|\\dot{A}_{uf}\\dot{F}|$ 自动回落到 $1$。因此，随幅值/温度增大而阻值减小的元件（二极管并联、NTC 热敏电阻）应放在分子 $R_f$ 处；随幅值/温度增大而阻值增大的元件（PTC 热敏电阻、白炽灯丝）应放在分母 $R$ 处。A、B、C 均正确；D 项互换后在 $f_0$ 处变成强负反馈，彻底无法起振！",
      keyFormula: "$A_{uf} = 1 + \\frac{R_f(\\downarrow\\text{NTC/二极管})}{R(\\uparrow\\text{PTC})} \\to 3$"
    },

    // =========================================================================
    // c7-p7-9 习题 7.9：变压器反馈式 LC 正弦波振荡电路标同名端（7 题）
    // =========================================================================
    {
      id: "s7-q07",
      chapter: 7,
      sourceId: "c7-p7-9",
      sourceLabel: "习题 7.9(a) · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "在图 P7.9(a) 所示采用 PNP 晶体管与 $-V_{CC}$ 电源的变压器反馈式振荡电路中，为满足相位平衡条件（正反馈），变压器原、副边线圈的同名端应标在：",
      images: ["assets/circuits/p7_9.png"],
      imageCaption: "图 P7.9 四种变压器反馈式 LC 振荡电路",
      options: [
        "两线圈的**上端**（或两线圈的下端）",
        "原边线圈**上端**与副边线圈**下端**（或原边下端与副边上端）",
        "无论如何标注均无法满足相位平衡条件",
        "仅能标在原边下端与副边中间抽头处"
      ],
      answer: 0,
      explanation: "图 (a) 中发射极经 $C_e$ 交流接地，为**共射放大电路**（反相：$u_B(+) \\to u_C(-)$）。原边上端接 $-V_{CC}$（交流地）、下端接集电极为 $(-)$，故原边**上端**相对下端为正；副边下端接地、抽头与上端同相，为使反馈回基极为 $(+)$，须使副边**上端**相对下端为正。因此两线圈的**上端**（或同为下端）互为同名端！",
      keyFormula: "$\\text{图 (a) 共射反相} + \\text{原上/副下交流接地} \\implies \\text{上—上（或下—下）为同名端}$"
    },
    {
      id: "s7-q08",
      chapter: 7,
      sourceId: "c7-p7-9",
      sourceLabel: "习题 7.9(b) · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "在图 P7.9(b) 所示 NPN 晶体管变压器反馈式 LC 振荡电路中，为满足正反馈相位平衡条件，变压器一次线圈（左）与二次线圈（右）的同名端应标在：",
      images: ["assets/circuits/p7_9.png"],
      imageCaption: "图 P7.9",
      options: [
        "两线圈的**上端**（或两线圈的下端）",
        "一次线圈**上端**与二次线圈**下端**（或一次下端与二次上端）",
        "仅标在二次线圈接地端即可",
        "无法起振，该电路必为负反馈"
      ],
      answer: 1,
      explanation: "图 (b) 发射极经 $C_e$ 交流接地，为**共射放大电路**（反相：$u_B(+) \\to u_C(-)$）。原边上端接 $+V_{CC}$（交流地）、下端接集电极为 $(-)$，故原边上端高于下端；副边**上端**接地、下端经 $0.01\\ \\mu\\text{F}$ 接基极，要求副边**下端**为 $(+)$（高于上端）。因此**一次线圈上端与二次线圈下端**（或一次下端与二次上端）互为同名端！",
      keyFormula: "$\\text{图 (b) 共射反相} + \\text{原上/副上交流接地} \\implies \\text{上—下（异端）为同名端}$"
    },
    {
      id: "s7-q09",
      chapter: 7,
      sourceId: "c7-p7-9",
      sourceLabel: "习题 7.9(c) · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "分析图 P7.9(c) 所示电路（注意 $C_b = 0.1\\ \\mu\\text{F}$ 将基极交流接地，反馈经 $C_1$ 送入发射极），其晶体管放大组态及变压器同名端正确标注分别为：",
      images: ["assets/circuits/p7_9.png"],
      imageCaption: "图 P7.9",
      options: [
        "共射极反相放大；一次线圈上端与二次线圈下端互为同名端",
        "共基极同相放大；两线圈**上端**（或两线圈下端）互为同名端",
        "共基极反相放大；一次线圈上端与二次线圈下端互为同名端",
        "共集电极同相放大；两线圈上端互为同名端"
      ],
      answer: 1,
      explanation: "图 (c) 基极经 $C_b$ 交流接地、发射极输入、集电极输出，属于**共基放大电路**（同相：$u_E(+) \\to u_C(+)$）。原边上端接 $+V_{CC}$（交流地）、下端接集电极为 $(+)$；副边上端接地、下端接发射极，要求副边下端也为 $(+)$。故两线圈**下端**（等效于两线圈**上端**）互为同名端！",
      keyFormula: "$\\text{图 (c) 共基同相} + \\text{原上/副上交流接地} \\implies \\text{上—上（或下—下）为同名端}$"
    },
    {
      id: "s7-q10",
      chapter: 7,
      sourceId: "c7-p7-9",
      sourceLabel: "习题 7.9(d) · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "在图 P7.9(d) 所示 N 沟道 JFET 变压器反馈式振荡电路中（绕组水平放置），为满足正反馈相位平衡条件，上线圈（漏极侧）与下线圈（栅极侧）的同名端应标在：",
      images: ["assets/circuits/p7_9.png"],
      imageCaption: "图 P7.9",
      options: [
        "两线圈的**左端**（或两线圈的右端）",
        "上线圈**左端**与下线圈**右端**（或上线圈右端与下线圈左端）",
        "仅标在 $+V_{DD}$ 电源端与源极电阻 $R_s$ 下端",
        "由于 FET 电压增益为正，两线圈同端标点"
      ],
      answer: 1,
      explanation: "图 (d) 源极经 $C_s = 0.05\\ \\mu\\text{F}$ 交流接地，为**共源放大电路**（反相：$u_G(+) \\to u_D(-)$）。上线圈左端接 $+V_{DD}$（交流地）、右端接漏极为 $(-)$，故上线圈**左端**高于右端；下线圈左端接地、右端接栅极，要求下线圈**右端**为 $(+)$（高于左端）。故**上线圈左端与下线圈右端**（或上线圈右端与下线圈左端）互为同名端！",
      keyFormula: "$\\text{图 (d) 共源反相} + \\text{上左/下左交流接地} \\implies \\text{左上—右下（异端）为同名端}$"
    },
    {
      id: "s7-q11",
      chapter: 7,
      sourceId: "c7-p7-9",
      sourceLabel: "习题 7.9(b)(c) · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "single",
      difficulty: 2,
      stem: "对比图 P7.9(b) 与图 P7.9(c)，两电路中变压器原、副边线圈的交流接地端均位于各自线圈的**上端**，但图 (b) 需异端标同名端，图 (c) 却需同端标同名端，其根本原因是：",
      images: ["assets/circuits/p7_9.png"],
      imageCaption: "图 P7.9",
      options: [
        "图 (b) 选频电容为 $300\\text{ pF}$，图 (c) 为 $500\\text{ pF}$",
        "图 (b) 放大电路为共射组态（反相，$180^\\circ$ 相移），而图 (c) 为共基组态（同相，$0^\\circ$ 相移）",
        "图 (b) 采用负反馈，图 (c) 采用正反馈",
        "图 (b) 为串联谐振，图 (c) 为并联谐振"
      ],
      answer: 1,
      explanation: "正弦波振荡要求总环路相移 $\\varphi_A + \\varphi_F = 2n\\pi$。图 (b) 为共射放大（$\\varphi_A = 180^\\circ$），故需变压器反馈网络提供 $180^\\circ$ 反相（同端接地时需异端标同名端）；图 (c) 为共基放大（$\\varphi_A = 0^\\circ$），故需变压器反馈网络提供 $0^\\circ$ 同相（同端接地时需同端标同名端）。",
      keyFormula: "$\\text{共射}: \\varphi_A = 180^\\circ \\Rightarrow \\varphi_F = 180^\\circ;\\quad \\text{共基}: \\varphi_A = 0^\\circ \\Rightarrow \\varphi_F = 0^\\circ$"
    },
    {
      id: "s7-q12",
      chapter: 7,
      sourceId: "c7-p7-9",
      sourceLabel: "习题 7.9(a) · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 2,
      stem: "在图 P7.9(a) 中，因为放大管 $T$ 是 PNP 型三极管且供电电源为负电源 $-V_{CC}$，所以该共射放大电路的集电极输出电压与基极输入电压变为同相位（$0^\\circ$ 相移）。",
      images: ["assets/circuits/p7_9.png"],
      imageCaption: "图 P7.9",
      answer: false,
      explanation: "错误！无论 NPN 型配正电源，还是 PNP 型配负电源，只要处于共射组态（发射极交流接地），集电极交流电压与基极交流电压永远**反相**（$180^\\circ$ 相移）！验证：$u_B$ 升高 $\\implies u_{EB} = u_E - u_B$ 减小 $\\implies i_C$ 减小 $\\implies$ 集电极电位向 $-V_{CC}$ 方向下降（$-$）。",
      keyFormula: "$\\text{PNP 共射}: u_B(+) \\implies i_C\\downarrow \\implies u_C(-) \\text{（仍反相 }180^\\circ\\text{）}$"
    },
    {
      id: "s7-q13",
      chapter: 7,
      sourceId: "c7-p7-9",
      sourceLabel: "习题 7.9 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 3,
      stem: "综合审视图 P7.9(a)~(d) 四个变压器反馈式 LC 正弦波振荡电路，下列说法正确的有：",
      images: ["assets/circuits/p7_9.png"],
      imageCaption: "图 P7.9",
      options: [
        "图 (a) 与图 (d) 的 LC 选频谐振回路位于输入侧（基极/栅极侧），图 (b) 与图 (c) 的 LC 选频回路位于集电极侧",
        "图 (a) 采用可变电容 $15/250\\text{ pF}$ 与 $300\\text{ pF}$ 电容并联，可通过调节电容量连续改变振荡频率",
        "图 (a) 中从副边线圈抽头引出信号至基极，有利于阻抗匹配并减轻输入电阻对 LC 回路品质因数 $Q$ 的阻尼",
        "图 (c) 中若将基极旁路电容 $C_b$ 断路移除，电路依然保持共基同相放大状态且能正常起振"
      ],
      answer: [0, 1, 2],
      explanation: "A、B、C 三项均正确！D 项错误：图 (c) 之所以构成共基放大，全靠大电容 $C_b = 0.1\\ \\mu\\text{F}$ 将基极交流接地；一旦移除 $C_b$，基极不再交流接地，发射极信号难以在发射结建立有效激励，放大倍数骤降甚至相位改变，电路将无法正常起振。",
      keyFormula: "$C_e, C_b, C_s\\text{ 交流旁路接地确立放大组态，不可缺失}$"
    },

    // =========================================================================
    // c7-p7-13 习题 7.13：五种经典电压比较器电压传输特性（7 题）
    // =========================================================================
    {
      id: "s7-q14",
      chapter: 7,
      sourceId: "c7-p7-13",
      sourceLabel: "习题 7.13(a) · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "分析图 P7.13(a) 所示电压比较器（反相端接地，$u_I$ 与 $+3\\text{ V}$ 经两只相等的 $R_1 = 10\\text{ k}\\Omega$ 接入同相端，双向稳压管 $\\pm U_Z = \\pm 8\\text{ V}$），其类型、阈值电压 $U_T$ 及电压传输特性为：",
      images: ["assets/circuits/p7_13.png"],
      imageCaption: "图 P7.13 五种经典电压比较器",
      options: [
        "反相输入单限比较器，$U_T = -3\\text{ V}$；$u_I > -3\\text{ V}$ 时 $u_O = -8\\text{ V}$",
        "同相输入单限比较器，$U_T = -3\\text{ V}$；$u_I > -3\\text{ V}$ 时 $u_O = +8\\text{ V}$，$u_I < -3\\text{ V}$ 时 $u_O = -8\\text{ V}$",
        "同相输入单限比较器，$U_T = +3\\text{ V}$；$u_I > +3\\text{ V}$ 时 $u_O = +8\\text{ V}$",
        "同相输入单限比较器，$U_T = -1.5\\text{ V}$；$u_I > -1.5\\text{ V}$ 时 $u_O = +8\\text{ V}$"
      ],
      answer: 1,
      explanation: "仔细看图 (a)：输入信号 $u_I$ 接入运放的**同相端**（`+`），故为同相输入单限比较器！由分压得 $u_+ = \\frac{u_I + 3\\text{ V}}{2}$，令 $u_+ = u_- = 0$ 得阈值 $U_T = -3\\text{ V}$。当 $u_I > -3\\text{ V}$ 时 $u_+ > 0 \\implies u_O = +8\\text{ V}$；当 $u_I < -3\\text{ V}$ 时 $u_+ < 0 \\implies u_O = -8\\text{ V}$。",
      keyFormula: "$u_+ = \\frac{u_I + 3}{2} = 0 \\implies U_T = -3\\text{ V}\\text{（同相单限）}$"
    },
    {
      id: "s7-q15",
      chapter: 7,
      sourceId: "c7-p7-13",
      sourceLabel: "习题 7.13(b) · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "分析图 P7.13(b) 所示同相过零比较器（输出端对地并联一只 $U_Z = 5\\text{ V}$ 稳压管与一只**锗二极管**，两管阴极均朝上接 $u_O$），其输出高、低电平分别为：",
      images: ["assets/circuits/p7_13.png"],
      imageCaption: "图 P7.13",
      options: [
        "$u_I > 0$ 时 $u_O = +5\\text{ V}$；$u_I < 0$ 时 $u_O = -5\\text{ V}$",
        "$u_I > 0$ 时 $u_O = +5\\text{ V}$；$u_I < 0$ 时 $u_O \\approx -0.2\\text{ V}$",
        "$u_I > 0$ 时 $u_O = +5.2\\text{ V}$；$u_I < 0$ 时 $u_O = -5.2\\text{ V}$",
        "$u_I > 0$ 时 $u_O \\approx +0.2\\text{ V}$；$u_I < 0$ 时 $u_O = -5\\text{ V}$"
      ],
      answer: 1,
      explanation: "该电路为同相过零比较器（$U_T = 0\\text{ V}$）。当 $u_I > 0$ 时运放输出正饱和，$D_Z$ 反向稳压击穿而锗管反偏截止，故 $u_O = +U_Z = +5\\text{ V}$；当 $u_I < 0$ 时运放输出负饱和，两管均正偏，因锗管正向压降（$\\approx 0.2\\text{ V}$）远小于硅稳压管正向压降（$\\approx 0.7\\text{ V}$），锗管率先导通将输出钳位在 $u_O \\approx -0.2\\text{ V}$。",
      keyFormula: "$u_I > 0 \\implies +U_Z = +5\\text{ V};\\quad u_I < 0 \\implies -U_{D(\\text{Ge})} \\approx -0.2\\text{ V}$"
    },
    {
      id: "s7-q16",
      chapter: 7,
      sourceId: "c7-p7-13",
      sourceLabel: "习题 7.13(c) · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "fill",
      difficulty: 2,
      stem: "在图 P7.13(c) 所示反相滞回比较器中（基准电压 $+3\\text{ V}$，$R_1 = 10\\text{ k}\\Omega$，$R_2 = 20\\text{ k}\\Omega$，双向稳压限幅 $\\pm U_Z = \\pm 6\\text{ V}$），求其上阈值电压 $U_{T2}$ 为多少 $\\text{V}$？",
      images: ["assets/circuits/p7_13.png"],
      imageCaption: "图 P7.13",
      answer: {
        display: "4 V",
        unit: "V",
        numValue: 4,
        tolerance: 0.05,
        aliases: ["4", "+4", "4.0", "4V", "+4V", "4 V", "+4 V"]
      },
      explanation: "对同相端应用叠加定理：$u_+ = \\frac{R_2}{R_1+R_2}(+3\\text{ V}) + \\frac{R_1}{R_1+R_2} u_O = \\frac{20}{30}\\times 3 + \\frac{10}{30} u_O = 2 + \\frac{1}{3} u_O$。当 $u_O = +6\\text{ V}$ 时得上阈值 $U_{T2} = 2 + 2 = +4\\text{ V}$（当 $u_O = -6\\text{ V}$ 时得下阈值 $U_{T1} = 2 - 2 = 0\\text{ V}$，回差 $\\Delta U_T = 4\\text{ V}$）。",
      keyFormula: "$U_T = \\frac{R_2}{R_1+R_2} U_{REF} \\pm \\frac{R_1}{R_1+R_2} U_Z = 2 \\pm 2\\text{ V} \\implies U_{T2} = +4\\text{ V}$"
    },
    {
      id: "s7-q17",
      chapter: 7,
      sourceId: "c7-p7-13",
      sourceLabel: "习题 7.13(d) · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "fill",
      difficulty: 3,
      stem: "在图 P7.13(d) 所示同相滞回比较器中（反相端接基准 $+3\\text{ V}$，$R_1 = 10\\text{ k}\\Omega$，$R_2 = 20\\text{ k}\\Omega$，双向稳压限幅 $\\pm U_Z = \\pm 6\\text{ V}$），求其回差电压 $\\Delta U_T = U_{T2} - U_{T1}$ 为多少 $\\text{V}$？",
      images: ["assets/circuits/p7_13.png"],
      imageCaption: "图 P7.13",
      answer: {
        display: "6 V",
        unit: "V",
        numValue: 6,
        tolerance: 0.05,
        aliases: ["6", "6.0", "6V", "6 V"]
      },
      explanation: "令 $u_+ = \\frac{R_2}{R_1+R_2} u_I + \\frac{R_1}{R_1+R_2} u_O = u_- = +3\\text{ V}$，解得翻转条件 $u_I = \\left(1 + \\frac{R_1}{R_2}\\right)\\times 3 - \\frac{R_1}{R_2} u_O = 4.5 - 0.5 u_O$。代入 $u_O = \\pm 6\\text{ V}$ 得下阈值 $U_{T1} = 4.5 - 3 = +1.5\\text{ V}$、上阈值 $U_{T2} = 4.5 + 3 = +7.5\\text{ V}$，故回差 $\\Delta U_T = 7.5 - 1.5 = 6\\text{ V}$（亦可直接用 $\\Delta U_T = 2\\frac{R_1}{R_2} U_Z = 2 \\times 0.5 \\times 6 = 6\\text{ V}$）。",
      keyFormula: "$\\Delta U_T = 2\\frac{R_1}{R_2} U_Z = 2 \\times \\frac{10}{20} \\times 6 = 6\\text{ V}$"
    },
    {
      id: "s7-q18",
      chapter: 7,
      sourceId: "c7-p7-13",
      sourceLabel: "习题 7.13(d) · 大题改单选",
      isHomeworkCore: false,
      variantTag: "大题改单选",
      type: "single",
      difficulty: 3,
      stem: "在图 P7.13(d) 所示同相滞回比较器中（$R_1 = 10\\text{ k}\\Omega, R_2 = 20\\text{ k}\\Omega$，反相端 $+3\\text{ V}$，$\\pm U_Z = \\pm 6\\text{ V}$），其下阈值 $U_{T1}$、上阈值 $U_{T2}$ 及翻转方向分别为：",
      images: ["assets/circuits/p7_13.png"],
      imageCaption: "图 P7.13",
      options: [
        "$U_{T1} = 0\\text{ V},\\ U_{T2} = +4\\text{ V}$；$u_I$ 上升过 $4\\text{ V}$ 时由 $-6\\text{ V}$ 跳至 $+6\\text{ V}$",
        "$U_{T1} = +1.5\\text{ V},\\ U_{T2} = +7.5\\text{ V}$；$u_I$ 上升过 $7.5\\text{ V}$ 时由 $-6\\text{ V}$ 跳至 $+6\\text{ V}$",
        "$U_{T1} = +1.5\\text{ V},\\ U_{T2} = +7.5\\text{ V}$；$u_I$ 上升过 $7.5\\text{ V}$ 时由 $+6\\text{ V}$ 跳至 $-6\\text{ V}$",
        "$U_{T1} = -3\\text{ V},\\ U_{T2} = +3\\text{ V}$；$u_I$ 上升过 $3\\text{ V}$ 时由 $-6\\text{ V}$ 跳至 $+6\\text{ V}$"
      ],
      answer: 1,
      explanation: "由 $u_+ = u_- = 3\\text{ V}$ 解得 $u_I = 4.5 - 0.5 u_O$，故 $U_{T1} = +1.5\\text{ V}$（对应 $u_O = +6\\text{ V}$）、$U_{T2} = +7.5\\text{ V}$（对应 $u_O = -6\\text{ V}$）。因为 $u_I$ 接入同相端，属于**同相滞回**（逆时针回线）：$u_I$ 很小时 $u_O = -6\\text{ V}$，上升超过 $+7.5\\text{ V}$ 时由 $-6\\text{ V}$ 上跳至 $+6\\text{ V}$；下降低于 $+1.5\\text{ V}$ 时由 $+6\\text{ V}$ 下跳至 $-6\\text{ V}$。",
      keyFormula: "$U_{T1} = +1.5\\text{ V},\\; U_{T2} = +7.5\\text{ V}\\text{（同相逆时针回线）}$"
    },
    {
      id: "s7-q19",
      chapter: 7,
      sourceId: "c7-p7-13",
      sourceLabel: "习题 7.13(e) · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "分析图 P7.13(e) 所示窗口比较器（$A_1$ 同相端接 $+3\\text{ V}$，$A_2$ 反相端接 $-3\\text{ V}$，两二极管 $D_1, D_2$ 阴极均朝左接运放输出端，$u_O$ 经 $R_2$ 上拉至 $+V_{CC}$ 并由 $\\pm U_Z = \\pm 5\\text{ V}$ 限幅），其电压传输特性为：",
      images: ["assets/circuits/p7_13.png"],
      imageCaption: "图 P7.13",
      options: [
        "$-3\\text{ V} < u_I < +3\\text{ V}$ 时 $D_1, D_2$ 均截止，$u_O = +5\\text{ V}$；$u_I < -3\\text{ V}$ 或 $u_I > +3\\text{ V}$ 时 $u_O = -5\\text{ V}$",
        "$-3\\text{ V} < u_I < +3\\text{ V}$ 时 $u_O = -5\\text{ V}$；$u_I < -3\\text{ V}$ 或 $u_I > +3\\text{ V}$ 时 $u_O = +5\\text{ V}$",
        "$-3\\text{ V} < u_I < +3\\text{ V}$ 时 $u_O = 0\\text{ V}$；窗口外 $u_O = +5\\text{ V}$",
        "无论 $u_I$ 为何值，$D_1$ 与 $D_2$ 始终同时导通，输出恒为 $0\\text{ V}$"
      ],
      answer: 0,
      explanation: "在窗口内（$-3\\text{ V} < u_I < +3\\text{ V}$），$A_1(+)$ 高于 $A_1(-)$ 且 $A_2(+)$ 高于 $A_2(-)$，故两运放均输出 $+U_{OM}$，$D_1, D_2$ 均反偏截止，输出端由 $+V_{CC}$ 经 $R_2$ 上拉使 $D_Z$ 正向稳压，输出 $u_O = +5\\text{ V}$；一旦 $u_I > +3\\text{ V}$（$A_1$ 负饱和、$D_1$ 导通）或 $u_I < -3\\text{ V}$（$A_2$ 负饱和、$D_2$ 导通），输出被下拉使 $D_Z$ 反向稳压，输出 $u_O = -5\\text{ V}$。",
      keyFormula: "$|u_I| < 3\\text{ V} \\Rightarrow u_O = +5\\text{ V};\\quad |u_I| > 3\\text{ V} \\Rightarrow u_O = -5\\text{ V}$"
    },
    {
      id: "s7-q20",
      chapter: 7,
      sourceId: "c7-p7-13",
      sourceLabel: "习题 7.13 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 3,
      stem: "综合对比图 P7.13 中 (a)~(e) 五种电压比较器的结构与工作特性，下列说法正确的有：",
      images: ["assets/circuits/p7_13.png"],
      imageCaption: "图 P7.13",
      options: [
        "图 (c) 为反相滞回比较器，两阈值分别为 $0\\text{ V}$ 与 $+4\\text{ V}$，电压传输特性呈顺时针回线",
        "图 (d) 为同相滞回比较器，因引入了正反馈，具有回差 $\\Delta U_T = 6\\text{ V}$ 的抗干扰能力",
        "图 (e) 中当输入 $u_I = +4\\text{ V}$ 时，$A_1$ 输出负饱和使 $D_1$ 导通、$D_2$ 截止，输出 $u_O = -5\\text{ V}$",
        "图 (a) 与图 (b) 中均引入了深度正反馈，因此均具备双阈值回差特性"
      ],
      answer: [0, 1, 2],
      explanation: "A、B、C 三项均完全正确！D 项错误：图 (a)（同相单限）与图 (b)（同相过零）的运放均工作在纯**开环**状态，没有任何反馈通路，均只有单一阈值（分别为 $-3\\text{ V}$ 和 $0\\text{ V}$），不具备双阈值滞回特性。",
      keyFormula: "$(a)(b)\\text{ 开环单限};\\quad (c)(d)\\text{ 正反馈滞回};\\quad (e)\\text{ 双限窗口}$"
    }
  ]);
})();
