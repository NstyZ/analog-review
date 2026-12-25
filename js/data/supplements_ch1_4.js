/* ==========================================================================
   《模拟电子技术基础（第五版）》童诗白 · 华成英
   第 1–4 章课本经典拓展母题（14 道）与多题型精选训练题库（70 题）
   全部题目及数据均已逐项对照第五版官方习题答案与原版电路图核验
   ========================================================================== */
(function () {
  window.ANALOG_DATA = window.ANALOG_DATA || {};

  /* ------------------------------------------------------------------------
     1. 第 1–4 章课本拓展母题（14 道，hwTag: "课本拓展", isHomeworkCore: false）
     ------------------------------------------------------------------------ */
  window.ANALOG_DATA.coreProblems = (window.ANALOG_DATA.coreProblems || []).concat([
    /* ===================== 第 1 章拓展（4 母题） ===================== */
    {
      id: "c1-t3",
      chapter: 1,
      code: "自测题 三",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "六个典型二极管直流钳位与导通判别电路求解",
      importance: 3,
      prompt: "电路如图 T1.3 所示，设各电路中二极管均为硅管，正向导通压降 $U_D = 0.7\\text{ V}$，试分别求出各电路的输出电压 $U_{O1} \\sim U_{O6}$ 的值。",
      images: ["assets/circuits/t1_3.png"],
      solution: "统一分析步骤：先将二极管假设断开，求其阳极（正极）与阴极（负极）之间的开路电位差 $U_{\\text{开}}$；若 $U_{\\text{开}} > 0.7\\text{ V}$ 则二极管导通（等效为 $0.7\\text{ V}$ 恒压源），否则截止（等效为开路）。\n\n1. $U_{O1}$ 电路：左端 $+2\\text{ V}$ 接 D 阳极，阴极经 $R$ 接地。开路压差 $U_{\\text{开}} = 2 - 0 = 2\\text{ V} > 0.7\\text{ V}$，D 正偏导通：\n$$U_{O1} = 2 - 0.7 = 1.3\\text{ V}$$\n\n2. $U_{O2}$ 电路：左端 $+2\\text{ V}$ 接 D 阴极，阳极经 $R$ 接地。开路压差 $U_{\\text{开}} = 0 - 2 = -2\\text{ V} < 0$，D 反偏截止，电阻 $R$ 上无电流：\n$$U_{O2} = 0\\text{ V}$$\n\n3. $U_{O3}$ 电路：左支路 $+2\\text{ V}$ 经 $R$ 接输出端（D 阳极），右支路电源上负下正（$-2\\text{ V}$）接 D 阴极。断开 D 时 $U_{\\text{开}} = 2 - (-2) = 4\\text{ V} > 0.7\\text{ V}$，D 导通并将输出端钳位在：\n$$U_{O3} = -2 + 0.7 = -1.3\\text{ V}$$\n\n4. $U_{O4}$ 电路：左支路 $+2\\text{ V}$ 经 $R$ 接 D 阴极，右支路 $-2\\text{ V}$ 接 D 阳极。断开 D 时 $U_{\\text{开}} = -2 - 2 = -4\\text{ V} < 0$，D 截止，左支路无电流：\n$$U_{O4} = +2\\text{ V}$$\n\n5. $U_{O5}$ 电路：左支路 $+2\\text{ V}$ 接 D 阳极，输出端（D 阴极）经 $R$ 接右支路 $-2\\text{ V}$。断开 D 时 $U_{\\text{开}} = 2 - (-2) = 4\\text{ V} > 0.7\\text{ V}$，D 导通并将输出端钳位在：\n$$U_{O5} = 2 - 0.7 = 1.3\\text{ V}$$\n\n6. $U_{O6}$ 电路：左支路 $+2\\text{ V}$ 接 D 阴极，输出端（D 阳极）经 $R$ 接右支路 $-2\\text{ V}$。断开 D 时 $U_{\\text{开}} = -2 - 2 = -4\\text{ V} < 0$，D 截止，右支路无电流：\n$$U_{O6} = -2\\text{ V}$$",
      pitfall: "画等效回路时一定要看清电池长短线极性：图 T1.3 中第 3～6 个电路右侧电池均为短粗线在上、长细线在下，表示该电源上端电位为 $-2\\text{ V}$！一旦看反，第 3、5 题导通状态及第 6 题输出符号都会出错。"
    },
    {
      id: "c1-t6",
      chapter: 1,
      code: "自测题 六",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "由开启电压与各极电位判别增强型 MOS 管工作区域",
      importance: 3,
      prompt: "测得放大电路中三只增强型 MOS 管的开启电压 $U_{GS(\\text{th})}$ 及各电极对地直流电位如下表所示，试分别判断 $T_1$、$T_2$、$T_3$ 各工作在什么区域（恒流区、可变电阻区还是截止区）？\n- $T_1$：$U_{GS(\\text{th})} = 4\\text{ V}$，$U_S = -5\\text{ V}$，$U_G = 1\\text{ V}$，$U_D = 3\\text{ V}$\n- $T_2$：$U_{GS(\\text{th})} = -4\\text{ V}$，$U_S = 3\\text{ V}$，$U_G = 3\\text{ V}$，$U_D = 10\\text{ V}$\n- $T_3$：$U_{GS(\\text{th})} = -4\\text{ V}$，$U_S = 6\\text{ V}$，$U_G = 0\\text{ V}$，$U_D = 5\\text{ V}$",
      images: [],
      solution: "增强型 MOS 管工作区判据（先由 $U_{GS(\\text{th})}$ 符号定沟道，再算 $U_{GS}$、$U_{DS}$）：\n- N 沟道增强型（$U_{GS(\\text{th})} > 0$）：导通需 $U_{GS} > U_{GS(\\text{th})}$；恒流区需 $U_{DS} \\ge U_{GS} - U_{GS(\\text{th})}$（即 $U_{GD} \\le U_{GS(\\text{th})}$），否则为可变电阻区。\n- P 沟道增强型（$U_{GS(\\text{th})} < 0$）：导通需 $U_{GS} < U_{GS(\\text{th})}$；恒流区需 $|U_{DS}| \\ge |U_{GS} - U_{GS(\\text{th})}|$（即 $U_{DS} \\le U_{GS} - U_{GS(\\text{th})} < 0$），否则为可变电阻区。\n\n1. $T_1$：$U_{GS(\\text{th})} = +4\\text{ V} > 0$，为 N 沟道增强型 MOS 管。\n$$U_{GS} = U_G - U_S = 1 - (-5) = 6\\text{ V} > U_{GS(\\text{th})}(4\\text{ V}) \\quad (\\text{已导通})$$\n$$U_{DS} = U_D - U_S = 3 - (-5) = 8\\text{ V} > U_{GS} - U_{GS(\\text{th})} = 6 - 4 = 2\\text{ V}$$\n故 $T_1$ 工作在**恒流区**。\n\n2. $T_2$：$U_{GS(\\text{th})} = -4\\text{ V} < 0$，为 P 沟道增强型 MOS 管。\n$$U_{GS} = U_G - U_S = 3 - 3 = 0\\text{ V} > U_{GS(\\text{th})}(-4\\text{ V})$$\n未形成导电沟道，故 $T_2$ 工作在**截止区**。\n\n3. $T_3$：$U_{GS(\\text{th})} = -4\\text{ V} < 0$，为 P 沟道增强型 MOS 管。\n$$U_{GS} = U_G - U_S = 0 - 6 = -6\\text{ V} < U_{GS(\\text{th})}(-4\\text{ V}) \\quad (\\text{已导通})$$\n$$U_{DS} = U_D - U_S = 5 - 6 = -1\\text{ V}, \\quad U_{GS} - U_{GS(\\text{th})} = -6 - (-4) = -2\\text{ V}$$\n因为 $|U_{DS}|(1\\text{ V}) < |U_{GS} - U_{GS(\\text{th})}|(2\\text{ V})$（漏端尚未夹断），故 $T_3$ 工作在**可变电阻区**。",
      pitfall: "判断 P 沟道管时切忌直接套用 N 沟道的不等号方向！最不容易出错的统一判据是“先判是否导通，再比较 $|U_{DS}|$ 与 $|U_{GS} - U_{GS(\\text{th})}|$（在 $U_{DS}$ 极性正确的前提下）：大则恒流，小则可变电阻”。"
    },
    {
      id: "c1-p1-5",
      chapter: 1,
      code: "习题 1.5",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "两只不同稳压值稳压管串、并联组合的稳压值枚举",
      importance: 2,
      prompt: "现有两只稳压管，它们的稳定电压分别为 $U_{Z1} = 6\\text{ V}$ 和 $U_{Z2} = 8\\text{ V}$，正向导通电压均为 $U_D = 0.7\\text{ V}$。试问：\n(1) 若将它们串联相接，则可得到几种稳压值？各为多少？\n(2) 若将它们并联相接，则又可得到几种稳压值？各为多少？",
      images: [],
      solution: "(1) 两只稳压管**串联相接**，共有 **4 种**不同稳定电压值：\n① 两管同向正偏串联：$U_O = U_{D1} + U_{D2} = 0.7 + 0.7 = 1.4\\text{ V}$；\n② 反向串联（$D_{Z1}$ 反偏击穿、$D_{Z2}$ 正偏导通）：$U_O = U_{Z1} + U_{D2} = 6 + 0.7 = 6.7\\text{ V}$；\n③ 反向串联（$D_{Z2}$ 反偏击穿、$D_{Z1}$ 正偏导通）：$U_O = U_{Z2} + U_{D1} = 8 + 0.7 = 8.7\\text{ V}$；\n④ 两管同向反偏击穿串联：$U_O = U_{Z1} + U_{Z2} = 6 + 8 = 14\\text{ V}$。\n\n(2) 两只稳压管**并联相接**，共有 **2 种**不同稳定电压值：\n① 只要有一只管子（或两只管子）处于正向偏置，其低阻正向导通压降立即将并联端电压钳位在：$U_O = U_D = 0.7\\text{ V}$；\n② 两管同向反向偏置并联：当外加电压升高至 $6\\text{ V}$ 时，稳压值较低的 $D_{Z1}$ 率先反向击穿，将两端电压钳位在 $6\\text{ V}$，使 $D_{Z2}$（需 $8\\text{ V}$ 才击穿）始终处于截止状态，故仅能得到：$U_O = U_{Z1} = 6\\text{ V}$。",
      pitfall: "高频易错点：并联时遵循“低压优先钳位”原则——$0.7\\text{ V}$ 优先于一切击穿电压，$6\\text{ V}$ 优先于 $8\\text{ V}$，因此绝不可能通过并联获得 $8\\text{ V}$！"
    },
    {
      id: "c1-p1-8",
      chapter: 1,
      code: "习题 1.8",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "由电极电流大小与方向判别 BJT 管脚、管型及电流放大系数",
      importance: 3,
      prompt: "电路如图 P1.8 所示，已知两只晶体管均工作在放大区，图中标出了其中两个电极的直流电流数值与方向。试分别判断图 (a)、图 (b) 中晶体管的三个电极（b、c、e）、管型（NPN 还是 PNP）以及电流放大系数 $\\beta$。",
      images: ["assets/circuits/p1_8.png"],
      solution: "依据放大区晶体管的 KCL 关系 $I_E = I_B + I_C = (1 + \\beta)I_B$：\n- 发射极 e 电流最大，且其流向与基极 b、集电极 c 相反；\n- 发射极电流流出为 NPN 管，流入为 PNP 管；\n- 电流最小的一极为基极 b，另一极则为集电极 c，且 $\\beta = I_C / I_B$。\n\n1. 图 P1.8(a)：\n- 观察箭头：左极**流入** $10\\ \\mu\\text{A}$，下极**流入** $1\\text{ mA}$。\n- 由 KCL，未标出的上极必为**流出**电流，大小为 $1\\text{ mA} + 10\\ \\mu\\text{A} = 1.01\\text{ mA}$。\n- 电流最大且方向相反的上极为发射极 **e**（流出 $\\Rightarrow$ **NPN 型**）；电流最小的左极为基极 **b**（$I_B = 10\\ \\mu\\text{A}$）；下极为集电极 **c**（$I_C = 1\\text{ mA}$）。\n- 电流放大系数：\n$$\\beta = \\frac{I_C}{I_B} = \\frac{1\\text{ mA}}{10\\ \\mu\\text{A}} = 100$$\n\n2. 图 P1.8(b)：\n- 观察箭头：上极**流出** $100\\ \\mu\\text{A}$（即 $0.1\\text{ mA}$），下极**流入** $5.1\\text{ mA}$。\n- 由 KCL，未标出的左极必为**流出**电流，大小为 $5.1\\text{ mA} - 0.1\\text{ mA} = 5.0\\text{ mA}$。\n- 电流最大且方向相反的下极为发射极 **e**（流入 $\\Rightarrow$ **PNP 型**）；电流最小的上极为基极 **b**（$I_B = 100\\ \\mu\\text{A}$）；左极为集电极 **c**（$I_C = 5\\text{ mA}$）。\n- 电流放大系数：\n$$\\beta = \\frac{I_C}{I_B} = \\frac{5\\text{ mA}}{0.1\\text{ mA}} = 50$$",
      pitfall: "审图务必看清图 P1.8(a) 下极 $1\\text{ mA}$ 箭头指向管内（是集电极而非发射极，故 $\\beta = 100$ 而非 $99$），以及图 P1.8(b) 下极 $5.1\\text{ mA}$ 箭头同样指向管内（是 PNP 管发射极，故 $\\beta = 50$ 而非 $51$）。"
    },

    /* ===================== 第 2 章拓展（4 母题） ===================== */
    {
      id: "c2-p2-1",
      chapter: 2,
      code: "习题 2.1",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "基本共射放大电路常见接线错误诊断与改正",
      importance: 3,
      prompt: "分别改正图 P2.1(a)、(b)、(c)、(d) 所示各电路中的错误，使它们有可能放大正弦波信号。要求保留电路原来的共射接法。",
      images: ["assets/circuits/p2_1.png"],
      solution: "放大电路正常工作的三大前提：① 直流偏置使发射结正偏、集电结反偏；② 输入交流信号能有效加到基极-发射极之间（不被直流电源短路）；③ 集电极变化电流能转化为交流输出电压（输出端不被电源交流短路）且电解电容极性正确。\n\n1. 图 P2.1(a)（NPN 管）：\n- 错误：集电极电源极性接反（接了 $-V_{CC}$，使集电结正偏，无法放大）。\n- 改正：将集电极电源 **$-V_{CC}$ 改为 $+V_{CC}$**。\n\n2. 图 P2.1(b)（NPN 管）：\n- 错误：基极直接与 $+V_{CC}$ 相连，缺少基极偏置电阻 $R_b$（会导致基极电流过大烧毁发射结，且交流输入信号 $u_I$ 被 $+V_{CC}$ 对地交流短路）。\n- 改正：在 **$+V_{CC}$ 与基极之间串入基极偏置电阻 $R_b$**。\n\n3. 图 P2.1(c)（PNP 管）：\n- 错误 ①：$V_{BB}$ 上正下负，对 PNP 管使发射结反偏截止；\n- 错误 ②：交流信号源 $u_I$ 直接并联在基极与地之间，缺少耦合电容，其直流内阻会将基极直流电位短路到地。\n- 改正：**将 $V_{BB}$ 极性反接（上负下正）**，并在 **$u_I$ 与基极之间串入输入耦合电容 $C_1$**（若用电解电容应左正右负；亦可将 $u_I$ 串入 $R_b$ 与 $V_{BB}$ 支路）。\n\n4. 图 P2.1(d)（PNP 管）：\n- 错误 ①：集电极直接接 $-V_{CC}$，缺少集电极电阻 $R_c$，输出端交流对地短路，$u_O = 0$；\n- 错误 ②：基极直接接直流电源 $V_{BB}$，缺少基极电阻 $R_b$，交流输入信号被 $V_{BB}$ 对地短路；\n- 错误 ③：输入电解电容 $C_1$ 极性接反（PNP 基极直流电位 $U_{BQ} < 0$，低于左侧地电位，$C_1$ 应左正右负；注：输出电容右侧标“+”已符合 $0 > U_{CQ}$，极性正确）。\n- 改正：**集电极与 $-V_{CC}$ 间串入 $R_c$，基极与 $V_{BB}$ 间串入 $R_b$，并将 $C_1$ 极性反接为左正右负**。",
      pitfall: "检查图 P2.1(d) 时最容易忽略两处细节：① $V_{BB}$ 本身是上负下正，对 PNP 管极性是对的，错在缺 $R_b$；② 输出电解电容右正左负对 $-V_{CC}$ 供电的 PNP 管恰好是正确的，接反的只有 $C_1$！"
    },
    {
      id: "c2-p2-5",
      chapter: 2,
      code: "习题 2.5",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "阻容耦合共射电路直流通路与交流动态指标概念辨析（12 项经典正误判断）",
      importance: 3,
      prompt: "在图 P2.5 所示阻容耦合共射放大电路中，已知 $R_b = 510\\text{ k}\\Omega$，$R_c = 5\\text{ k}\\Omega$，$R_L = 5\\text{ k}\\Omega$，$R_s = 2\\text{ k}\\Omega$；晶体管的 $\\beta = 80$，$r_{be} = 1\\text{ k}\\Omega$，输入交流电压有效值 $U_i = 20\\text{ mV}$；静态时 $U_{BEQ} = 0.7\\text{ V}$，$U_{CEQ} = 4\\text{ V}$，$I_{BQ} = 20\\ \\mu\\text{A}$。判断下列 12 个结论是否正确（对的打“√”，错的打“×”）：\n(1) $\\dot{A}_u = -\\frac{4}{20 \\times 10^{-3}} = -200$；\n(2) $\\dot{A}_u = -\\frac{4}{0.7} \\approx -5.71$；\n(3) $\\dot{A}_u = -\\frac{80 \\times 5}{1} = -400$；\n(4) $\\dot{A}_u = -\\frac{80 \\times 2.5}{1} = -200$；\n(5) $R_i = \\frac{20}{20}\\text{ k}\\Omega = 1\\text{ k}\\Omega$；\n(6) $R_i = \\frac{0.7}{0.02}\\text{ k}\\Omega = 35\\text{ k}\\Omega$；\n(7) $R_i \\approx 3\\text{ k}\\Omega$；\n(8) $R_i \\approx 1\\text{ k}\\Omega$；\n(9) $R_o = 5\\text{ k}\\Omega$；\n(10) $R_o = 2.5\\text{ k}\\Omega$；\n(11) $U_s \\approx 20\\text{ mV}$；\n(12) $U_s \\approx 60\\text{ mV}$。",
      images: ["assets/circuits/p2_5.png"],
      solution: "核心铁律：电压放大倍数 $\\dot{A}_u$、输入电阻 $R_i$、输出电阻 $R_o$ 均属**交流动态指标**，必须严格使用交流微变等效电路求解，绝不可将静态直流工作点（$U_{BEQ}$、$U_{CEQ}$、$I_{BQ}$）与交流量混除；且 $R_i$ 不含信号源内阻 $R_s$，$R_o$ 不含外接负载电阻 $R_L$。\n\n一、动态指标标准计算：\n- 交流等效负载：$R'_L = R_c \\parallel R_L = 5\\text{ k}\\Omega \\parallel 5\\text{ k}\\Omega = 2.5\\text{ k}\\Omega$；\n- 电压放大倍数：\n$$\\dot{A}_u = -\\frac{\\beta R'_L}{r_{be}} = -\\frac{80 \\times 2.5}{1} = -200$$\n- 输入电阻（从放大电路输入端向右看，不含 $R_s$）：\n$$R_i = R_b \\parallel r_{be} = 510\\text{ k}\\Omega \\parallel 1\\text{ k}\\Omega \\approx 1\\text{ k}\\Omega$$\n- 输出电阻（断开 $R_L$ 从输出端向左看，不含 $R_L$）：\n$$R_o = R_c = 5\\text{ k}\\Omega$$\n- 信号源电压有效值（由输入分压关系 $U_i = \\frac{R_i}{R_s + R_i} U_s$ 反求）：\n$$U_s = \\frac{R_s + R_i}{R_i} U_i \\approx \\frac{2 + 1}{1} \\times 20\\text{ mV} = 60\\text{ mV}$$\n\n二、逐项判别结果（仅 **(4)、(8)、(9)、(12)** 正确，其余 8 项均错）：\n- **(1) ×**：虽数值碰巧等于 $-200$，但式子错误地用静态直流电压 $U_{CEQ} = 4\\text{ V}$ 除以交流有效值 $U_i = 20\\text{ mV}$，概念完全混淆；\n- **(2) ×**：用静态直流比值 $-U_{CEQ}/U_{BEQ}$ 冒充交流电压放大倍数，错误；\n- **(3) ×**：漏并联负载电阻 $R_L$，误用空载时的 $R_c = 5\\text{ k}\\Omega$ 代入（$-400$ 仅为空载增益）；\n- **(4) √**：正确使用交流等效负载 $R'_L = R_c \\parallel R_L = 2.5\\text{ k}\\Omega$ 算得 $\\dot{A}_u = -200$；\n- **(5) ×**：经典数值巧合陷阱！误将交流输入电压 $U_i = 20\\text{ mV}$ 与静态直流基极电流 $I_{BQ} = 20\\ \\mu\\text{A}$ 相除，物理意义完全错误；\n- **(6) ×**：用静态直流比值 $U_{BEQ}/I_{BQ} = 35\\text{ k}\\Omega$ 冒充交流输入电阻，错误；\n- **(7) ×**：误将信号源内阻 $R_s = 2\\text{ k}\\Omega$ 计入放大电路输入电阻（$R_s + R_i = 3\\text{ k}\\Omega$）；\n- **(8) √**：正确，$R_i = R_b \\parallel r_{be} \\approx 1\\text{ k}\\Omega$；\n- **(9) √**：正确，$R_o = R_c = 5\\text{ k}\\Omega$；\n- **(10) ×**：误将负载电阻 $R_L$ 并入输出电阻（$R_c \\parallel R_L = 2.5\\text{ k}\\Omega$）；\n- **(11) ×**：忽略了信号源内阻 $R_s = 2\\text{ k}\\Omega$ 上的分压损失；\n- **(12) √**：正确，$U_s = \\frac{R_s + R_i}{R_i} U_i \\approx 60\\text{ mV}$。",
      pitfall: "本题最阴险的两大“数值巧合陷阱”是第 (1) 项和第 (5) 项：$-U_{CEQ}/U_i$ 碰巧也等于 $-200$，$U_i/I_{BQ}$ 碰巧也等于 $1\\text{ k}\\Omega$，极易让人只看结果就打勾！记住：直流量与交流量绝对不能跨通道混算！"
    },
    {
      id: "c2-p2-11",
      chapter: 2,
      code: "习题 2.11",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "分压偏置带部分旁路共射放大电路 Q 点、动态指标及故障分析",
      importance: 3,
      prompt: "分压式射极偏置放大电路如图 P2.11 所示，已知 $V_{CC} = 12\\text{ V}$，$R_{b1} = 5\\text{ k}\\Omega$，$R_{b2} = 25\\text{ k}\\Omega$，$R_c = 5\\text{ k}\\Omega$，$R_L = 5\\text{ k}\\Omega$，$R_f = 300\\ \\Omega$，$R_e = 1\\text{ k}\\Omega$，晶体管 $\\beta = 100$，$r_{bb'} = 100\\ \\Omega$，$U_{BEQ} = 0.7\\text{ V}$，各电容对交流信号可视为短路。\n(1) 估算电路的静态工作点 $Q$ 及动态指标 $\\dot{A}_u$、$R_i$、$R_o$；\n(2) 若晶体管的 $\\beta$ 增大到 $200$，静态工作点将如何变化？\n(3) 若旁路电容 $C_e$ 开路，电路的 $\\dot{A}_u$、$R_i$ 和 $R_o$ 将如何变化？",
      images: ["assets/circuits/p2_11.png"],
      solution: "(1) 静态工作点与动态指标估算：\n检验分压稳定性条件：$R_{b1} \\parallel R_{b2} = 5 \\parallel 25 \\approx 4.17\\text{ k}\\Omega$，$(1 + \\beta)(R_f + R_e) = 101 \\times 1.3 = 131.3\\text{ k}\\Omega \\gg R_{b1} \\parallel R_{b2}$，可用近似分压法：\n$$U_{BQ} \\approx \\frac{R_{b1}}{R_{b1} + R_{b2}} V_{CC} = \\frac{5}{5 + 25} \\times 12 = 2\\text{ V}$$\n$$I_{EQ} = \\frac{U_{BQ} - U_{BEQ}}{R_f + R_e} = \\frac{2 - 0.7}{0.3 + 1} = 1\\text{ mA}, \\quad I_{BQ} = \\frac{I_{EQ}}{1 + \\beta} \\approx 10\\ \\mu\\text{A}$$\n$$U_{CEQ} \\approx V_{CC} - I_{EQ}(R_c + R_f + R_e) = 12 - 1 \\times (5 + 0.3 + 1) = 5.7\\text{ V}$$\n动态参数计算（$C_e$ 将 $R_e$ 交流旁路，交流发射极仅剩未旁路电阻 $R_f = 300\\ \\Omega$）：\n$$r_{be} = r_{bb'} + (1 + \\beta)\\frac{U_T}{I_{EQ}} = 100 + 101 \\times \\frac{26}{1} \\approx 2.73\\text{ k}\\Omega$$\n$$R'_L = R_c \\parallel R_L = 5 \\parallel 5 = 2.5\\text{ k}\\Omega$$\n$$\\dot{A}_u = -\\frac{\\beta R'_L}{r_{be} + (1 + \\beta)R_f} = -\\frac{100 \\times 2.5}{2.73 + 101 \\times 0.3} = -\\frac{250}{33.03} \\approx -7.6$$\n$$R_i = R_{b1} \\parallel R_{b2} \\parallel [r_{be} + (1 + \\beta)R_f] = 4.17 \\parallel 33.03 \\approx 3.7\\text{ k}\\Omega, \\quad R_o = R_c = 5\\text{ k}\\Omega$$\n\n(2) 若 $\\beta$ 增至 $200$：由于电路满足分压稳定条件，静态发射极电流 $I_{EQ} \\approx \\frac{U_{BQ} - U_{BEQ}}{R_f + R_e}$ 与 $\\beta$ 基本无关，因此 **$Q$ 点（$I_{CQ}$、$U_{CEQ}$）基本不变**（仅 $I_{BQ}$ 减小约一半）。\n\n(3) 若 $C_e$ 开路：直流通道不变，$Q$ 点不变；交流发射极串联电阻由 $R_f$ 变为 $R_f + R_e = 1.3\\text{ k}\\Omega$，故：\n- $R_i = 4.17 \\parallel [2.73 + 101 \\times 1.3] = 4.17 \\parallel 134 \\approx 4.04 \\sim 4.1\\text{ k}\\Omega$（**增大**）；\n- $\\dot{A}_u = -\\frac{100 \\times 2.5}{2.73 + 101 \\times 1.3} \\approx -1.87$（按 $-\\frac{R'_L}{R_f + R_e}$ 估算为 $-1.92$，**幅值显著减小**）；\n- $R_o = R_c = 5\\text{ k}\\Omega$（**不变**）。",
      pitfall: "最常见错误：① 算直流 $I_{EQ}$ 时漏加 $R_f$（只用 $R_e$ 除），或算交流 $\\dot{A}_u$ 时把 $R_f + R_e$ 全部当成未旁路；② 误以为 $C_e$ 开路会影响 $Q$ 点或 $R_o$。"
    },
    {
      id: "c2-p2-15",
      chapter: 2,
      code: "习题 2.15",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "结型场效应管（JFET）自给偏压共源放大电路图解与微变等效分析",
      importance: 3,
      prompt: "自给偏压共源放大电路及结型场效应管（JFET）的转移特性、输出特性曲线如图 P2.15(a)、(b)、(c) 所示。已知 $V_{DD} = 10\\text{ V}$，$R_d = 5\\text{ k}\\Omega$，$R_g = 1\\text{ M}\\Omega$，$R_s = 2\\text{ k}\\Omega$，电容 $C_1$、$C_2$、$C_3$ 对交流信号均可视为短路。由特性曲线读出 $U_{GS(\\text{off})} = -4\\text{ V}$，$I_{DSS} = 4\\text{ mA}$。\n(1) 利用图解法求解电路的静态工作点 $Q$；\n(2) 利用等效电路法求解 $\\dot{A}_u$、$R_i$ 和 $R_o$。",
      images: ["assets/circuits/p2_15.png"],
      solution: "(1) 静态工作点求解：\n栅极经 $R_g$ 接地且栅流 $I_G = 0$，故自给偏压方程为：\n$$u_{GS} = -i_D R_s = -2\\text{ k}\\Omega \\cdot i_D$$\n联立转移特性方程 $i_D = I_{DSS}\\left(1 - \\frac{u_{GS}}{U_{GS(\\text{off})}}\\right)^2 = 4\\left(1 + \\frac{u_{GS}}{4}\\right)^2\\text{ mA}$（或在图 P2.15(b) 中作过原点斜率为 $-1/R_s = -0.5\\text{ mS}$ 的偏置直线求交点）：\n当 $u_{GS} = -2\\text{ V}$ 时，$i_D = 4(1 - 0.5)^2 = 1\\text{ mA}$，且 $-i_D R_s = -1 \\times 2 = -2\\text{ V}$，恰好吻合！\n因此：\n$$I_{DQ} = 1\\text{ mA}, \\quad U_{GSQ} = -2\\text{ V}$$\n漏源静态电压：\n$$U_{DSQ} = V_{DD} - I_{DQ}(R_d + R_s) = 10 - 1 \\times (5 + 2) = 3\\text{ V}$$\n检验：$U_{DSQ}(3\\text{ V}) > U_{GSQ} - U_{GS(\\text{off})} = -2 - (-4) = 2\\text{ V}$，管子确实工作在恒流区。\n\n(2) 低频跨导与动态指标：\n$$g_m = -\\frac{2I_{DSS}}{U_{GS(\\text{off})}}\\left(1 - \\frac{U_{GSQ}}{U_{GS(\\text{off})}}\\right) = \\frac{2 \\times 4\\text{ mA}}{4\\text{ V}}\\left(1 - \\frac{-2}{-4}\\right) = 1\\text{ mS}$$\n由于 $C_3$ 将 $R_s$ 交流旁路且电路空载：\n$$\\dot{A}_u = -g_m R_d = -1\\text{ mS} \\times 5\\text{ k}\\Omega = -5$$\n$$R_i = R_g = 1\\text{ M}\\Omega, \\quad R_o = R_d = 5\\text{ k}\\Omega$$",
      pitfall: "① 算 $U_{DSQ}$ 时切忌漏减 $I_{DQ} R_s$！② 若 $C_3$ 开路，$R_s$ 不再旁路，此时 $\\dot{A}_u = -\\frac{g_m R_d}{1 + g_m R_s}$，但 $R_i$ 依然等于 $R_g = 1\\text{ M}\\Omega$（与 BJT 不同，场效应管栅极绝缘，源极电阻不会折合到输入端）。"
    },

    /* ===================== 第 3 章拓展（4 母题） ===================== */
    {
      id: "c3-t1",
      chapter: 3,
      code: "自测题 一",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "根据性能指标选配两级放大电路组态（共射/共集/共基/共源/共漏）",
      importance: 3,
      prompt: "现有基本放大电路：A. 共射电路、B. 共集电路、C. 共基电路、D. 共源电路、E. 共漏电路。试根据下列各项指标要求，分别选用其中两种组态构成两级放大电路：\n(1) 要求输入电阻 $R_i = 1 \\sim 2\\text{ k}\\Omega$，电压放大倍数 $|\\dot{A}_u| > 3000$；\n(2) 要求输入电阻 $R_i > 10\\text{ M}\\Omega$，电压放大倍数 $|\\dot{A}_u| > 300$；\n(3) 要求输入电阻 $R_i = 100 \\sim 200\\text{ k}\\Omega$，电压放大倍数 $|\\dot{A}_u| > 100$；\n(4) 要求电压放大倍数 $|\\dot{A}_u| > 10$，$R_i > 10\\text{ M}\\Omega$，$R_o < 100\\ \\Omega$；\n(5) 要求以高内阻信号源作电流-电压（I-V）转换，使 $|\\dot{U}_o / \\dot{I}_i| > 1000\\ \\Omega$ 且 $R_o < 100\\ \\Omega$。",
      images: [],
      solution: "多级选型核心法则：第一级定输入电阻 $R_i$，末级定输出电阻 $R_o$，共射/共源扛电压增益，共基专做低阻电流接收或宽频带。\n\n(1) **共射 + 共射（A, A）**：单级共射 $R_i$ 约 $1 \\sim 2\\text{ k}\\Omega$、增益约几十至上百，两级共射级联可使 $|\\dot{A}_u|$ 轻松超过 $3000$。\n(2) **共源 + 共射（D, A）**：第一级场效应管共源提供 $R_i > 10\\text{ M}\\Omega$ 并贡献一定电压增益，第二级 BJT 共射提供高电压增益，总增益 $|\\dot{A}_u| > 300$。\n(3) **共集 + 共射（B, A）**：第一级 BJT 共集（射极跟随器）将输入电阻提升至 $100 \\sim 200\\text{ k}\\Omega$ 量级（虽电压增益约 $1$），第二级共射提供 $|\\dot{A}_u| > 100$。\n(4) **共源 + 共集（D, B）**：第一级共源同时满足 $R_i > 10\\text{ M}\\Omega$ 与 $|\\dot{A}_u| > 10$；第二级 BJT 共集利用 $\\frac{r_{be}+R_d}{1+\\beta}$ 的缩减效应轻松实现 $R_o < 100\\ \\Omega$。\n(5) **共基 + 共集（C, B）**：高内阻信号源等效为电流源，第一级共基输入电阻极低（数十欧），电流传输比 $\\alpha \\approx 1$，经数千欧集电极电阻直接输出大电压（$|\\dot{U}_{o1}/\\dot{I}_i| \\approx R_c > 1000\\ \\Omega$）；第二级共集实现低输出电阻 $R_o < 100\\ \\Omega$。",
      pitfall: "第 (4) 问不要选“共漏 + 共集”（两级电压增益均小于 1，无法满足 $|A_u| > 10$）；第 (5) 问做 I-V 转换输入级必须输入电阻越低越好，故只能选**共基**而非共源或共集！"
    },
    {
      id: "c3-p3-4",
      chapter: 3,
      code: "习题 3.4",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "场效应管共源 + 晶体管共集两级直耦放大电路动态性能求解",
      importance: 3,
      prompt: "两级放大电路如图 P3.1(e) 所示（即习题 3.4 给定电路），已知第一级 JFET 的低频跨导 $g_m = 15\\text{ mS}$，$R_1 = 10\\text{ M}\\Omega$，$R_2 = 2\\text{ k}\\Omega$，$R_3 = 1\\text{ k}\\Omega$；第二级 BJT 的 $\\beta = 200$，$r_{be} = 3\\text{ k}\\Omega$，$R_4 = 5\\text{ k}\\Omega$，各电容对交流信号均可视为短路。试求电路的电压放大倍数 $\\dot{A}_u$、输入电阻 $R_i$ 和输出电阻 $R_o$。",
      images: ["assets/circuits/p3_1e.png"],
      solution: "1. 识别两级组态与耦合方式：\n- 第一级 $T_1$：结型场效应管**共源放大电路**（$C_2$ 将源极电阻 $R_3$ 交流旁路）；\n- 第二级 $T_2$：NPN 晶体管**共集放大电路（射极跟随器）**；\n- 两级之间采用**直接耦合**。\n\n2. 求输入电阻 $R_i$ 与第二级输入电阻 $R_{i2}$：\n$$R_i = R_1 = 10\\text{ M}\\Omega$$\n$$R_{i2} = r_{be} + (1 + \\beta)R_4 = 3 + 201 \\times 5 = 1008\\text{ k}\\Omega \\approx 1\\text{ M}\\Omega$$\n\n3. 分级求电压放大倍数 $\\dot{A}_u$：\n第一级等效漏极交流负载 $R'_{d1} = R_2 \\parallel R_{i2} = 2\\text{ k}\\Omega \\parallel 1008\\text{ k}\\Omega \\approx 2\\text{ k}\\Omega$：\n$$\\dot{A}_{u1} = -g_m R'_{d1} \\approx -15\\text{ mS} \\times 2\\text{ k}\\Omega = -30$$\n$$\\dot{A}_{u2} = \\frac{(1 + \\beta)R_4}{r_{be} + (1 + \\beta)R_4} = \\frac{1005}{1008} \\approx 0.997 \\approx 1$$\n$$\\dot{A}_u = \\dot{A}_{u1} \\cdot \\dot{A}_{u2} \\approx -30$$\n\n4. 求输出电阻 $R_o$：\n将输入端交流短路，从 $T_2$ 基极向左看，前级输出电阻 $R_{o1} = R_2 = 2\\text{ k}\\Omega$，折合到发射极并与 $R_4$ 并联：\n$$R_o = R_4 \\parallel \\frac{r_{be} + R_2}{1 + \\beta} = 5000 \\parallel \\frac{3000 + 2000}{201} = 5000 \\parallel 24.88 \\approx 24.8\\ \\Omega \\approx 25\\ \\Omega$$",
      pitfall: "计算末级共集电路的输出电阻 $R_o$ 时，**千万不能忘记前级输出电阻 $R_{o1} = R_2 = 2\\text{ k}\\Omega$**！若只算 $r_{be}/(1+\\beta) \\approx 15\\ \\Omega$ 会少掉 $10\\ \\Omega$ 导致结果严重偏小。"
    },
    {
      id: "c3-p3-5",
      chapter: 3,
      code: "习题 3.5",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "带调零电位器的长尾式双端输出差分放大电路静态与动态计算",
      importance: 3,
      prompt: "长尾式差分放大电路如图 P3.5 所示，已知 $V_{CC} = 12\\text{ V}$，$-V_{EE} = -6\\text{ V}$（即 $V_{EE} = 6\\text{ V}$），$R_c = 10\\text{ k}\\Omega$，$R_e = 5.1\\text{ k}\\Omega$，调零电位器 $R_w = 100\\ \\Omega$ 且滑动端位于中点。晶体管 $T_1$、$T_2$ 对称，$\\beta = 100$，$r_{bb'} = 100\\ \\Omega$，$U_{BEQ} = 0.7\\text{ V}$。试求：\n(1) 静态发射极电流 $I_{EQ}$ 及晶体管输入电阻 $r_{be}$；\n(2) 差模电压放大倍数 $A_d$ 和差模输入电阻 $R_i$。",
      images: ["assets/circuits/p3_5.png"],
      solution: "(1) 静态工作点与 $r_{be}$：\n令输入信号 $u_I = 0$（两管基极直流接地），电位器 $R_w$ 在中点，每侧串联 $R_w / 2 = 50\\ \\Omega$，流过 $R_e$ 的总电流为 $2I_{EQ}$。由单侧基-射-尾电阻直流通路列 KVL：\n$$U_{BEQ} + I_{EQ}\\frac{R_w}{2} + 2I_{EQ}R_e = V_{EE}$$\n$$I_{EQ} = \\frac{V_{EE} - U_{BEQ}}{\\frac{R_w}{2} + 2R_e} = \\frac{6 - 0.7}{0.05 + 2 \\times 5.1} = \\frac{5.3}{10.25\\text{ k}\\Omega} \\approx 0.517\\text{ mA}$$\n晶体管微变输入电阻：\n$$r_{be} = r_{bb'} + (1 + \\beta)\\frac{U_T}{I_{EQ}} = 100 + 101 \\times \\frac{26}{0.517} \\approx 5.18\\text{ k}\\Omega$$\n\n(2) 差模增益 $A_d$ 与差模输入电阻 $R_i$：\n在纯差模输入下，电路完全对称，$R_w$ 的中点（滑动端）为**交流地**，$R_e$ 对差模信号无影响；但每侧发射极各串有未旁路电阻 $R_w / 2 = 50\\ \\Omega$。\n画差模半电路（双端输出时 $A_d$ 等于单边半电路共射增益）：\n$$A_d = -\\frac{\\beta R_c}{r_{be} + (1 + \\beta)\\frac{R_w}{2}} = -\\frac{100 \\times 10}{5.18 + 101 \\times 0.05} = -\\frac{1000}{5.18 + 5.05} \\approx -97.8 \\approx -98$$\n差模输入电阻为两侧半电路输入电阻之和：\n$$R_i = 2\\left[r_{be} + (1 + \\beta)\\frac{R_w}{2}\\right] = 2 \\times (5.18 + 5.05) \\approx 20.5\\text{ k}\\Omega$$",
      pitfall: "三大高频丢分点：① 算 $I_{EQ}$ 时把 $2R_e$ 漏乘 2；② 算 $A_d$ 时忘记 $R_w/2$ 要乘以 $(1 + \\beta)$（$50\\ \\Omega$ 看似很小，乘以 $101$ 后高达 $5.05\\text{ k}\\Omega$，与 $r_{be}$ 几乎一样大，令 $|A_d|$ 直接减半！）；③ 算 $R_i$ 时漏乘前面的系数 $2$。"
    },
    {
      id: "c3-p3-9",
      chapter: 3,
      code: "习题 3.9",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "甲乙类 OCL 互补输出级放大电路最大不失真输入及 $R_3$ 开路/短路故障分析",
      importance: 3,
      prompt: "电路如图 P3.9 所示（双电源 $\\pm V_{CC} = \\pm 12\\text{ V}$ 供电的甲乙类互补对称输出级放大电路，$T_1$ 为前置共射推动级，$R_3$、$D_1$、$D_2$ 构成偏置支路，$T_2$、$T_3$ 为互补输出管）。已知电压放大倍数为 $-100$，输入电压 $u_I$ 为正弦波，$T_2$ 和 $T_3$ 管的饱和压降 $|U_{CES}| = 1\\text{ V}$。试问：\n(1) 在不失真的情况下，输入电压最大有效值 $U_{i\\max}$ 为多少？\n(2) 若 $U_i = 10\\text{ mV}$（有效值），则输出电压 $U_o$ 为多少？若此时 $R_3$ 开路，输出端电压变为多少？若 $R_3$ 短路，输出端电压又变为多少？",
      images: ["assets/circuits/p3_9.png"],
      solution: "(1) 最大不失真输出与输入电压有效值：\n图 P3.9 输出级为双电源 $\\pm V_{CC} = \\pm 12\\text{ V}$ 供电的甲乙类 OCL 互补射极跟随器，负载 $R_L$ 接地，静态输出电位 $U_{OQ} = 0\\text{ V}$。\n- 输出电压最大不失真振幅（峰值）：\n$$U_{oM} = V_{CC} - |U_{CES}| = 12 - 1 = 11\\text{ V}$$\n- 最大不失真输出电压**有效值**（官方答案核验）：\n$$U_{om} = \\frac{V_{CC} - |U_{CES}|}{\\sqrt{2}} = \\frac{11}{\\sqrt{2}} \\approx 7.78\\text{ V}$$\n- 已知电压放大倍数 $A_u = -100$，故最大不失真输入电压**有效值**：\n$$U_{i\\max} = \\frac{U_{om}}{|A_u|} = \\frac{7.78\\text{ V}}{100} \\approx 77.8\\text{ mV}$$\n\n(2) $U_i = 10\\text{ mV}$（有效值）时的正常工作与 $R_3$ 故障分析：\n- **正常情况**：由于 $U_i = 10\\text{ mV} < U_{i\\max} = 77.8\\text{ mV}$，输出波形不失真，交流输出电压有效值为：\n$$U_o = |A_u| \\cdot U_i = 100 \\times 10\\text{ mV} = 1\\text{ V}$$\n- **若 $R_3$ 开路**：$T_2$ 基极失去来自 $+V_{CC}$ 的正向偏置通路而可靠**截止**（$D_1$ 只能向下导通，无法向 $T_2$ 基极提供基流）；与此同时，推动管 $T_1$（NPN）仍由 $R_2$ 提供静态基流，其集电极直连 $T_3$（PNP）基极，$T_1$ 与 $T_3$ 形成等效电流放大系数极大的**复合管**（$\\beta \\approx \\beta_1 \\beta_3$），使 $T_3$ 迅速进入深度**饱和**状态。输出端被钳位在负向饱和直流电位：\n$$U_O = -V_{CC} + |U_{CES}| = -12 + 1 = -11\\text{ V}$$\n此时输出为 $-11\\text{ V}$ 直流电压，交流输出有效值 $U_o \\approx 0$，电路完全丧失放大能力。\n- **若 $R_3$ 短路**：$T_2$ 基极与 $D_1$ 阳极直接连至 $+V_{CC} = +12\\text{ V}$，基极交流电位被直流电源完全钳死（无信号摆动），且 $T_2$ 集电极同接 $+12\\text{ V}$ 而处于强导通状态，将输出端电位拉升并钳位在正向直流电位：\n$$U_O = +V_{CC} - U_{BE2} \\approx 12 - 0.7 = +11.3\\text{ V}$$\n此时输出为 $+11.3\\text{ V}$ 直流电压（交流输出有效值 $U_o \\approx 0$）；此外，$D_1$、$D_2$、$T_1$ 支路失去 $R_3$ 限流，且 $T_1$ 承受接近 $2V_{CC} - 1.4\\text{ V}$ 的高管压降，大电流极易造成 $D_1$、$D_2$ 或 $T_1$ 过流烧毁。",
      pitfall: "两大高频失分点：① 第 (1) 问求的是**有效值** $U_{i\\max}$，千万别漏除以 $\\sqrt{2}$ 误算成 $110\\text{ mV}$！② 第 (2) 问分析 $R_3$ 开路时，切忌只看到“$T_2$ 截止”就以为输出仅剩负半周正弦波或归零——$T_1$ 的集电极电流只能从 $T_3$ 基极抽出，使 $T_1$、$T_3$ 形成复合管将 $T_3$ 推入深度饱和，输出实为 $-11\\text{ V}$ 直流！而 $R_3$ 短路时输出被 $T_2$ 钳位在 $+V_{CC} - U_{BE2} \\approx +11.3\\text{ V}$ 直流。"
    },

    /* ===================== 第 4 章拓展（2 母题） ===================== */
    {
      id: "c4-t2",
      chapter: 4,
      code: "自测题 二",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "单管共射电路中频增益、密勒电容与上下限截止频率完整计算",
      importance: 3,
      prompt: "单管共射放大电路如图 T4.2 所示，已知 $V_{CC} = 12\\text{ V}$，$R_b = 500\\text{ k}\\Omega$，$R_c = 5\\text{ k}\\Omega$，$R_s = 1\\text{ k}\\Omega$，$C = 5\\ \\mu\\text{F}$；晶体管参数为 $U_{BEQ} = 0.7\\text{ V}$，$\\beta_0 = 80$，$r_{bb'} = 100\\ \\Omega$，$C_\\mu = 4\\text{ pF}$，$f_T = 50\\text{ MHz}$。试求：\n(1) 中频源电压放大倍数 $\\dot{A}_{usm}$ 及其分贝值 $20\\lg|\\dot{A}_{usm}|$；\n(2) 混合 $\\pi$ 模型参数 $C_\\pi$ 与折合到输入端的密勒等效电容 $C'_\\pi$；\n(3) 电路的下限截止频率 $f_L$ 与上限截止频率 $f_H$。",
      images: ["assets/circuits/t4_2.png"],
      solution: "(1) 静态工作点与中频源电压增益：\n$$I_{BQ} = \\frac{V_{CC} - U_{BEQ}}{R_b} = \\frac{12 - 0.7}{500\\text{ k}\\Omega} = 22.6\\ \\mu\\text{A}, \\quad I_{EQ} = (1 + \\beta_0)I_{BQ} \\approx 1.83\\text{ mA}$$\n$$r_{b'e} = (1 + \\beta_0)\\frac{U_T}{I_{EQ}} = 81 \\times \\frac{26}{1.83} \\approx 1.15\\text{ k}\\Omega, \\quad r_{be} = r_{bb'} + r_{b'e} \\approx 1.25\\text{ k}\\Omega$$\n$$R_i = R_b \\parallel r_{be} \\approx 1.25\\text{ k}\\Omega$$\n$$\\dot{A}_{usm} = -\\frac{R_i}{R_s + R_i} \\cdot \\frac{\\beta_0 R_c}{r_{be}} = -\\frac{1.25}{1 + 1.25} \\times \\frac{80 \\times 5}{1.25} \\approx -178$$\n分贝值：\n$$20\\lg|\\dot{A}_{usm}| = 20\\lg(178) \\approx 45\\text{ dB}$$\n\n(2) 结电容 $C_\\pi$ 与密勒等效电容 $C'_\\pi$：\n$$g_m = \\frac{\\beta_0}{r_{b'e}} \\approx 69.5\\text{ mS}\\quad (\\text{若按教材 } g_m = \\frac{I_{EQ}}{U_T} \\approx \\frac{1.8\\text{ mA}}{26\\text{ mV}} \\approx 69.2\\text{ mS})$$\n$$C_\\pi = \\frac{g_m}{2\\pi f_T} - C_\\mu \\approx 214 \\sim 217\\text{ pF}\\quad (\\text{官方参考值 } 214\\text{ pF})$$\n$$C'_\\pi = C_\\pi + (1 + g_m R_c)C_\\mu \\approx 214 + (1 + 69.2 \\times 5) \\times 4 \\approx 1602\\text{ pF}\\quad (\\text{采用 } g_m = I_{EQ}/U_T \\approx 69.2\\text{ mS})$$\n\n(3) 下限频率 $f_L$ 与上限频率 $f_H$：\n- 低频段仅有输入耦合电容 $C$ 起作用：\n$$f_L = \\frac{1}{2\\pi (R_s + R_i) C} = \\frac{1}{2\\pi (1 + 1.25)\\times 10^3 \\times 5\\times 10^{-6}} \\approx 14.2\\text{ Hz} \\approx 14\\text{ Hz}$$\n- 高频段 $C'_\\pi$ 两端看到的等效电阻为：\n$$R' = r_{b'e} \\parallel (r_{bb'} + R_b \\parallel R_s) \\approx 1.15\\text{ k}\\Omega \\parallel (0.1 + 1)\\text{ k}\\Omega \\approx 562\\ \\Omega$$\n$$f_H = \\frac{1}{2\\pi R' C'_\\pi} \\approx \\frac{1}{2\\pi \\times 562 \\times 1602 \\times 10^{-12}} \\approx 176.8\\text{ kHz}\\quad (\\text{教材 p.514 取整约为 } 175\\text{ kHz})$$",
      pitfall: "密勒效应威力惊人：本题 $C_\\mu$ 仅 $4\\text{ pF}$，但因 $g_m R_c \\approx 346$，折合到输入端竟暴增为约 $1388\\text{ pF}$（远大于 $C_\\pi \\approx 214\\text{ pF}$），成为限制 $f_H$ 的绝对主力！另外高频等效电阻中切记用 $r_{b'e}$ 与 $(r_{bb'} + R_b \\parallel R_s)$ 并联，而非把 $r_{bb'}$ 留在右侧。"
    },
    {
      id: "c4-p4-1",
      chapter: 4,
      code: "习题 4.1",
      hwTag: "课本拓展",
      isHomeworkCore: false,
      title: "阻容耦合共射电路上下限频率随 $R_b$、$R_L$、$R_s$ 变化的定性规律",
      importance: 3,
      prompt: "阻容耦合共射放大电路如图 P4.1 所示（虚线表示可选负载电阻 $R_L$）。试定性分析下列问题：\n(1) 电路空载（不接 $R_L$）时，写出下限截止频率 $f_L$ 与上限截止频率 $f_H$ 的表达式，说明 $C_2$ 是否影响空载 $f_L$；\n(2) 若减小 $R_b$（仍保持在放大区），$f_L$ 和 $f_H$ 将如何变化？\n(3) 若在输出端接上负载电阻 $R_L$，$f_L$ 和 $f_H$ 将如何变化？\n(4) 若信号源内阻 $R_s = 0$，$f_L$ 和 $f_H$ 又将如何变化？",
      images: ["assets/circuits/p4_1.png"],
      solution: "(1) 空载时（未接 $R_L$）的频率表达式：\n- 低频段：由于输出端开路，耦合电容 $C_2$ 支路无电流，**$C_2$ 不影响空载时的下限频率**，仅由输入回路决定：\n$$f_L = \\frac{1}{2\\pi (R_s + R_i) C_1}, \\quad R_i = R_b \\parallel r_{be}$$\n- 高频段：\n$$f_H = \\frac{1}{2\\pi R' C'_\\pi}, \\quad R' = r_{b'e} \\parallel (r_{bb'} + R_b \\parallel R_s), \\quad C'_\\pi = C_\\pi + (1 + g_m R_c)C_\\mu$$\n\n(2) 减小 $R_b$（保持放大区）：\n- $R_b \\downarrow \\Rightarrow I_{BQ} \\uparrow \\Rightarrow I_{EQ} \\uparrow \\Rightarrow r_{be} \\downarrow \\Rightarrow R_i \\downarrow$，故 **$f_L$ 增大**；\n- 同时 $I_{EQ} \\uparrow \\Rightarrow g_m \\uparrow$，导致 $C_\\pi$ 与密勒电容 $(1 + g_m R_c)C_\\mu$ 均显著增大，主导时间常数 $R' C'_\\pi$ 增大，故 **$f_H$ 减小**。\n\n(3) 接上负载电阻 $R_L$：\n- 低频段：输出电容 $C_2$ 所在回路闭合，引入第二个低频极点 $f_{L2} = \\frac{1}{2\\pi(R_c + R_L)C_2}$，与输入极点叠加使总下限频率 **$f_L$ 增大**；\n- 高频段：交流等效负载由 $R_c$ 减小为 $R'_L = R_c \\parallel R_L$，密勒电容 $C'_\\pi = C_\\pi + (1 + g_m R'_L)C_\\mu$ 显著减小，故上限频率 **$f_H$ 增大**。\n\n(4) 信号源内阻 $R_s = 0$：\n- 低频段：$R_s + R_i$ 减小为 $R_i$，故 **$f_L$ 增大**；\n- 高频段：$R'$ 减小为 $r_{b'e} \\parallel r_{bb'}$，故 **$f_H$ 增大**。",
      pitfall: "反直觉陷阱：$R_s = 0$（换成理想电压源）并不是让“全频带都变好”——它确实使高频 $f_H$ 增大（高频变宽），却同时使低频时间常数 $(R_s + R_i)C_1$ 变小，导致下限频率 $f_L$ 增大（低频特性反而变差）！"
    }
  ]);

  /* ------------------------------------------------------------------------
     2. 第 1–4 章课本拓展多题型训练题库（70 题：s1-q01 .. s4-q10）
     ------------------------------------------------------------------------ */
  window.ANALOG_DATA.questions = (window.ANALOG_DATA.questions || []).concat([
    /* ===================== 第 1 章拓展题（20 题：s1-q01 .. s1-q20） ===================== */
    // --- c1-t3 (5 题) ---
    {
      id: "s1-q01",
      chapter: 1,
      sourceId: "c1-t3",
      sourceLabel: "自测题 三 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 1,
      stem: "如图 T1.3 所示，设硅二极管正向导通压降 $U_D = 0.7\\text{ V}$，则前两个电路的输出电压 $U_{O1}$ 和 $U_{O2}$ 分别为（ ）。",
      images: ["assets/circuits/t1_3.png"],
      imageCaption: "图 T1.3 六个二极管直流电路（$U_D = 0.7\\text{ V}$）",
      options: [
        "$U_{O1} = 0.7\\text{ V},\\; U_{O2} = 2\\text{ V}$",
        "$U_{O1} = 2\\text{ V},\\; U_{O2} = 0\\text{ V}$",
        "$U_{O1} = 1.3\\text{ V},\\; U_{O2} = -1.3\\text{ V}$",
        "$U_{O1} = 1.3\\text{ V},\\; U_{O2} = 0\\text{ V}$"
      ],
      answer: 3,
      explanation: "在 $U_{O1}$ 电路中，$+2\\text{ V}$ 电源正偏加在二极管阳极，D 导通且压降为 $0.7\\text{ V}$，故电阻 $R$ 上电压 $U_{O1} = 2 - 0.7 = 1.3\\text{ V}$；在 $U_{O2}$ 电路中，D 反接处于截止状态，回路无电流，故 $U_{O2} = 0\\text{ V}$。",
      keyFormula: "$U_{O1} = 2 - U_D = 1.3\\text{ V},\\; U_{O2} = 0\\text{ V}$"
    },
    {
      id: "s1-q02",
      chapter: 1,
      sourceId: "c1-t3",
      sourceLabel: "自测题 三 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 2,
      stem: "在图 T1.3 所示电路中（设硅管 $U_D = 0.7\\text{ V}$），求第三个电路的输出电压 $U_{O3}$（单位：$\\text{V}$，注意正负号）。",
      images: ["assets/circuits/t1_3.png"],
      imageCaption: "图 T1.3 六个二极管直流电路（注意右侧电池极性）",
      answer: {
        display: "-1.3 V",
        unit: "V",
        numValue: -1.3,
        tolerance: 0.05,
        aliases: ["-1.3", "-1.3V", "-1.30"]
      },
      explanation: "先断开二极管 D，其阳极经电阻 $R$ 接左支路 $+2\\text{ V}$，阴极接右支路 $-2\\text{ V}$（电池上负下正），开路正向压差 $U_{\\text{开}} = 2 - (-2) = 4\\text{ V} > 0.7\\text{ V}$，故 D 导通。导通后输出端电位被右支路钳位为 $U_{O3} = -2 + 0.7 = -1.3\\text{ V}$。",
      keyFormula: "$U_{O3} = -2\\text{ V} + U_D$"
    },
    {
      id: "s1-q03",
      chapter: 1,
      sourceId: "c1-t3",
      sourceLabel: "自测题 三 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "在图 T1.3 所示电路中（$U_D = 0.7\\text{ V}$），输出电压 $U_{O4}$ 和 $U_{O6}$ 的值分别为（ ）。",
      images: ["assets/circuits/t1_3.png"],
      imageCaption: "图 T1.3 六个二极管直流电路",
      options: [
        "$U_{O4} = 1.3\\text{ V},\\; U_{O6} = -1.3\\text{ V}$",
        "$U_{O4} = 2\\text{ V},\\; U_{O6} = -2\\text{ V}$",
        "$U_{O4} = -2\\text{ V},\\; U_{O6} = 2\\text{ V}$",
        "$U_{O4} = 2\\text{ V},\\; U_{O6} = 0\\text{ V}$"
      ],
      answer: 1,
      explanation: "在 $U_{O4}$ 电路中，D 阴极经 $R$ 接 $+2\\text{ V}$、阳极接 $-2\\text{ V}$，D 反偏截止，左支路无电流，故 $U_{O4} = +2\\text{ V}$；在 $U_{O6}$ 电路中，D 阴极接 $+2\\text{ V}$、阳极经 $R$ 接 $-2\\text{ V}$，D 同样反偏截止，右支路无电流，故 $U_{O6} = -2\\text{ V}$。",
      keyFormula: "$\\text{D 截止} \\Rightarrow I_R = 0 \\Rightarrow U_{O4} = +2\\text{ V},\\; U_{O6} = -2\\text{ V}$"
    },
    {
      id: "s1-q04",
      chapter: 1,
      sourceId: "c1-t3",
      sourceLabel: "自测题 三 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 2,
      stem: "判断：在图 T1.3 的 $U_{O5}$ 电路中，由于右支路存在 $-2\\text{ V}$ 电源，二极管 D 处于反偏截止状态，因此输出电压 $U_{O5} = -2\\text{ V}$。",
      images: ["assets/circuits/t1_3.png"],
      imageCaption: "图 T1.3 六个二极管直流电路",
      answer: false,
      explanation: "错误。在 $U_{O5}$ 电路中，D 的阳极接左支路 $+2\\text{ V}$，阴极经电阻 $R$ 接右支路 $-2\\text{ V}$，因此 D 承受 $+4\\text{ V}$ 正向开路压差而强烈正偏导通！导通后输出端直接由左支路钳位在 $U_{O5} = 2 - 0.7 = +1.3\\text{ V}$。",
      keyFormula: "$U_{\\text{开}} = 2 - (-2) = 4\\text{ V} > 0.7\\text{ V} \\Rightarrow U_{O5} = 1.3\\text{ V}$"
    },
    {
      id: "s1-q05",
      chapter: 1,
      sourceId: "c1-t3",
      sourceLabel: "自测题 三 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 2,
      stem: "在图 T1.3 的六个二极管电路中，二极管处于正向导通状态的电路有（ ）。",
      images: ["assets/circuits/t1_3.png"],
      imageCaption: "图 T1.3 六个二极管直流电路",
      options: [
        "$U_{O1}$ 所在电路",
        "$U_{O2}$ 所在电路",
        "$U_{O3}$ 所在电路",
        "$U_{O5}$ 所在电路"
      ],
      answer: [0, 2, 3],
      explanation: "逐一用“先断开求阳阴极开路压差”判断：$U_{O1}$ 电路 $U_{\\text{开}} = +2\\text{ V}$（导通）；$U_{O2}$ 电路 $U_{\\text{开}} = -2\\text{ V}$（截止）；$U_{O3}$ 电路 $U_{\\text{开}} = +4\\text{ V}$（导通）；$U_{O4}$ 电路 $U_{\\text{开}} = -4\\text{ V}$（截止）；$U_{O5}$ 电路 $U_{\\text{开}} = +4\\text{ V}$（导通）；$U_{O6}$ 电路 $U_{\\text{开}} = -4\\text{ V}$（截止）。",
      keyFormula: "$\\text{导通判据：}U_A(\\text{开路}) - U_K(\\text{开路}) > U_{on}$"
    },

    // --- c1-t6 (5 题) ---
    {
      id: "s1-q06",
      chapter: 1,
      sourceId: "c1-t6",
      sourceLabel: "自测题 六 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "测得三只增强型 MOS 管参数及对地电位如下：$T_1$（$U_{GS(\\text{th})}=4\\text{ V}, U_S=-5\\text{ V}, U_G=1\\text{ V}, U_D=3\\text{ V}$）；$T_2$（$U_{GS(\\text{th})}=-4\\text{ V}, U_S=3\\text{ V}, U_G=3\\text{ V}, U_D=10\\text{ V}$）；$T_3$（$U_{GS(\\text{th})}=-4\\text{ V}, U_S=6\\text{ V}, U_G=0\\text{ V}, U_D=5\\text{ V}$）。则 $T_1$、$T_2$、$T_3$ 依次工作在（ ）。",
      options: [
        "可变电阻区、截止区、恒流区",
        "恒流区、恒流区、可变电阻区",
        "恒流区、截止区、可变电阻区",
        "截止区、可变电阻区、恒流区"
      ],
      answer: 2,
      explanation: "$T_1$ 为 N 沟道增强型：$U_{GS}=6\\text{ V}>4\\text{ V}$，$U_{DS}=8\\text{ V}>U_{GS}-U_{GS(\\text{th})}=2\\text{ V}$，恒流区；$T_2$ 为 P 沟道增强型：$U_{GS}=0\\text{ V}>-4\\text{ V}$，未导通，截止区；$T_3$ 为 P 沟道增强型：$U_{GS}=-6\\text{ V}<-4\\text{ V}$，$U_{DS}=-1\\text{ V}$，$|U_{DS}|=1\\text{ V}<|U_{GS}-U_{GS(\\text{th})}|=2\\text{ V}$，可变电阻区。",
      keyFormula: "$T_1\\text{：恒流区}$，$T_2\\text{：截止区}$，$T_3\\text{：可变电阻区}$"
    },
    {
      id: "s1-q07",
      chapter: 1,
      sourceId: "c1-t6",
      sourceLabel: "自测题 六 · 参数变式",
      isHomeworkCore: false,
      variantTag: "参数变式",
      type: "fill",
      difficulty: 2,
      stem: "对于自测题六中的 N 沟道增强型 MOS 管 $T_1$，已知 $U_{GS(\\text{th})} = 4\\text{ V}$，$U_S = -5\\text{ V}$，$U_G = 1\\text{ V}$。若保持 $U_S$、$U_G$ 不变而调节漏极电位 $U_D$，为使 $T_1$ 仍工作在恒流区，漏极电位 $U_D$ 最低不能低于多少（单位：$\\text{V}$，注意正负号）？",
      answer: {
        display: "-3 V",
        unit: "V",
        numValue: -3,
        tolerance: 0.05,
        aliases: ["-3", "-3V", "-3.0"]
      },
      explanation: "先求 $U_{GS} = U_G - U_S = 1 - (-5) = 6\\text{ V} > 4\\text{ V}$。N 沟道增强型 MOS 管进入恒流区的临界条件为 $U_{DS} \\ge U_{GS} - U_{GS(\\text{th})} = 6 - 4 = 2\\text{ V}$，即 $U_D - U_S \\ge 2\\text{ V}$，因此 $U_D \\ge U_S + 2 = -5 + 2 = -3\\text{ V}$。",
      keyFormula: "$U_{D\\min} = U_S + (U_{GS} - U_{GS(\\text{th})}) = U_G - U_{GS(\\text{th})}$"
    },
    {
      id: "s1-q08",
      chapter: 1,
      sourceId: "c1-t6",
      sourceLabel: "自测题 六 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "single",
      difficulty: 2,
      stem: "在自测题六中，$T_3$ 满足 $U_{GS(\\text{th})} = -4\\text{ V}$、$U_S = 6\\text{ V}$、$U_G = 0\\text{ V}$、$U_D = 5\\text{ V}$。若保持 $U_S$ 和 $U_G$ 不变，欲使 $T_3$ 从可变电阻区进入恒流区，其漏极电位 $U_D$ 应满足（ ）。",
      options: [
        "$U_D \\ge 8\\text{ V}$",
        "$U_D \\le 4\\text{ V}$",
        "$U_D \\ge 4\\text{ V}$",
        "$U_D \\le 5\\text{ V}$"
      ],
      answer: 1,
      explanation: "$T_3$ 为 P 沟道增强型管，$U_{GS} = 0 - 6 = -6\\text{ V}$，过驱动电压 $U_{GS} - U_{GS(\\text{th})} = -6 - (-4) = -2\\text{ V}$。进入恒流区要求漏端预夹断，即 $U_{DS} \\le -2\\text{ V} \\Rightarrow U_D - U_S \\le -2\\text{ V} \\Rightarrow U_D \\le 6 - 2 = 4\\text{ V}$（等价于 $U_{GD} \\ge U_{GS(\\text{th})} = -4\\text{ V}$）。",
      keyFormula: "$\\text{PMOS 恒流区：}U_{DS} \\le U_{GS} - U_{GS(\\text{th})} < 0$"
    },
    {
      id: "s1-q09",
      chapter: 1,
      sourceId: "c1-t6",
      sourceLabel: "自测题 六 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 1,
      stem: "判断：增强型 MOS 管的开启电压 $U_{GS(\\text{th})} = -4\\text{ V} < 0$ 表明该管为 P 沟道增强型管；只要栅源电压 $U_{GS} = 0\\text{ V}$，无论漏极电位多高，该管都处于截止区。",
      answer: true,
      explanation: "正确。开启电压 $U_{GS(\\text{th})}$ 是增强型 MOS 管的专属参数：$U_{GS(\\text{th})} > 0$ 为 N 沟道增强型，$U_{GS(\\text{th})} < 0$ 为 P 沟道增强型。增强型管在 $U_{GS} = 0\\text{ V}$ 时不存在导电沟道，必然工作在截止区（忽略击穿）。",
      keyFormula: "$\\text{PMOS 增强型导通条件：}U_{GS} < U_{GS(\\text{th})} < 0$"
    },
    {
      id: "s1-q10",
      chapter: 1,
      sourceId: "c1-t6",
      sourceLabel: "自测题 六 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 2,
      stem: "关于增强型 MOS 管工作在恒流区（放大区）的电压条件，下列表述正确的有（ ）。",
      options: [
        "N 沟道增强型管需满足 $U_{GS} > U_{GS(\\text{th})} > 0$ 且 $U_{DS} \\ge U_{GS} - U_{GS(\\text{th})}$",
        "N 沟道增强型管进入恒流区的漏端夹断条件等价于 $U_{GD} \\le U_{GS(\\text{th})}$",
        "P 沟道增强型管只要满足 $U_{GS} = 0\\text{ V}$ 且 $U_{DS} < -4\\text{ V}$ 即可进入恒流区",
        "P 沟道增强型管需满足 $U_{GS} < U_{GS(\\text{th})} < 0$ 且 $U_{DS} \\le U_{GS} - U_{GS(\\text{th})} < 0$"
      ],
      answer: [0, 1, 3],
      explanation: "N 沟道增强型管在 $U_{GS} > U_{GS(\\text{th})}$ 的前提下，漏端夹断条件为 $U_{GD} = U_{GS} - U_{DS} \\le U_{GS(\\text{th})}$，移项即 $U_{DS} \\ge U_{GS} - U_{GS(\\text{th})}$（A、B 正确）；P 沟道增强型管各极电压符号全部取反，导通需 $U_{GS} < U_{GS(\\text{th})}$ 且恒流需 $U_{DS} \\le U_{GS} - U_{GS(\\text{th})}$（D 正确）；增强型管在 $U_{GS}=0$ 时无沟道必截止（C 错误）。",
      keyFormula: "$\\text{NMOS：}U_{DS} \\ge U_{GS}-U_{GS(\\text{th})};\\quad \\text{PMOS：}U_{DS} \\le U_{GS}-U_{GS(\\text{th})}$"
    },

    // --- c1-p1-5 (5 题) ---
    {
      id: "s1-q11",
      chapter: 1,
      sourceId: "c1-p1-5",
      sourceLabel: "习题 1.5 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 1,
      stem: "两只稳压管的稳定电压分别为 $U_{Z1} = 6\\text{ V}$ 和 $U_{Z2} = 8\\text{ V}$，正向导通压降均为 $0.7\\text{ V}$。若将两管串联相接，共可得到几种稳定电压值？分别为多少？（ ）",
      options: [
        "2 种：$6.7\\text{ V}$、$8.7\\text{ V}$",
        "3 种：$1.4\\text{ V}$、$6.7\\text{ V}$、$14\\text{ V}$",
        "4 种：$1.4\\text{ V}$、$6.7\\text{ V}$、$8.7\\text{ V}$、$14\\text{ V}$",
        "4 种：$0.7\\text{ V}$、$6\\text{ V}$、$8\\text{ V}$、$14\\text{ V}$"
      ],
      answer: 2,
      explanation: "串联有 4 种偏置组合：两管同向正偏得 $0.7+0.7=1.4\\text{ V}$；反向串联得 $6+0.7=6.7\\text{ V}$ 或 $8+0.7=8.7\\text{ V}$；两管同向反偏击穿得 $6+8=14\\text{ V}$。",
      keyFormula: "$U_{O(\\text{串})} \\in \\{1.4,\\; 6.7,\\; 8.7,\\; 14\\}\\text{ V}$"
    },
    {
      id: "s1-q12",
      chapter: 1,
      sourceId: "c1-p1-5",
      sourceLabel: "习题 1.5 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "将 $U_{Z1} = 6\\text{ V}$、$U_{Z2} = 8\\text{ V}$（$U_D = 0.7\\text{ V}$）的两只稳压管并联相接时，共可得到几种稳定电压值？分别为多少？（ ）",
      options: [
        "3 种：$0.7\\text{ V}$、$6\\text{ V}$、$8\\text{ V}$",
        "2 种：$0.7\\text{ V}$、$6\\text{ V}$",
        "2 种：$6\\text{ V}$、$8\\text{ V}$",
        "1 种：$0.7\\text{ V}$"
      ],
      answer: 1,
      explanation: "并联时端电压相等，电压较低的导通机制先起作用并钳位：只要任一管正偏即被钳位在 $0.7\\text{ V}$；两管均反偏时，$6\\text{ V}$ 稳压管先击穿钳位在 $6\\text{ V}$，$8\\text{ V}$ 管无法击穿。故仅有 $0.7\\text{ V}$ 和 $6\\text{ V}$ 两种。",
      keyFormula: "$U_{O(\\text{并})} \\in \\{U_D,\\; \\min(U_{Z1}, U_{Z2})\\} = \\{0.7\\text{ V},\\; 6\\text{ V}\\}$"
    },
    {
      id: "s1-q13",
      chapter: 1,
      sourceId: "c1-p1-5",
      sourceLabel: "习题 1.5 · 参数变式",
      isHomeworkCore: false,
      variantTag: "参数变式",
      type: "fill",
      difficulty: 1,
      stem: "现有两只稳压管，$U_{Z1} = 5.1\\text{ V}$，$U_{Z2} = 9.1\\text{ V}$，正向压降均为 $U_D = 0.7\\text{ V}$。若将两只稳压管串联相接，可获得的**最大**稳定电压为多少（单位：$\\text{V}$）？",
      answer: {
        display: "14.2 V",
        unit: "V",
        numValue: 14.2,
        tolerance: 0.05,
        aliases: ["14.2", "14.2V"]
      },
      explanation: "当两只稳压管同向串联且均处于反向击穿状态时，端电压为两管稳定电压之和，取得最大值：$U_{O\\max} = U_{Z1} + U_{Z2} = 5.1 + 9.1 = 14.2\\text{ V}$。",
      keyFormula: "$U_{O\\max} = U_{Z1} + U_{Z2}$"
    },
    {
      id: "s1-q14",
      chapter: 1,
      sourceId: "c1-p1-5",
      sourceLabel: "习题 1.5 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 2,
      stem: "判断：将 $U_{Z1} = 6\\text{ V}$ 与 $U_{Z2} = 8\\text{ V}$ 两只稳压管同向并联并施加反向电压时，因为两管均处于反偏状态，电路输出电压可以稳定在 $8\\text{ V}$。",
      answer: false,
      explanation: "错误。两管并联时电压相同，当电压升至 $6\\text{ V}$ 时，$U_{Z1} = 6\\text{ V}$ 的稳压管立即击穿进入低阻稳压区，将两端电压死死钳位在 $6\\text{ V}$，$8\\text{ V}$ 管永远无法达到其击穿电压。",
      keyFormula: "$\\text{并联反偏钳位：}U_O = \\min(U_{Z1}, U_{Z2}) = 6\\text{ V}$"
    },
    {
      id: "s1-q15",
      chapter: 1,
      sourceId: "c1-p1-5",
      sourceLabel: "习题 1.5 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 2,
      stem: "用 $U_{Z1} = 6\\text{ V}$、$U_{Z2} = 8\\text{ V}$（$U_D = 0.7\\text{ V}$）两只稳压管组成串联或并联稳压组合，下列电压值中能够获得的有（ ）。",
      options: [
        "$1.4\\text{ V}$",
        "$6.7\\text{ V}$",
        "$8.0\\text{ V}$",
        "$14.0\\text{ V}$"
      ],
      answer: [0, 1, 3],
      explanation: "两管组合的全部可能稳压值为：串联可得 $1.4\\text{ V}$、$6.7\\text{ V}$、$8.7\\text{ V}$、$14\\text{ V}$；并联可得 $0.7\\text{ V}$、$6\\text{ V}$。唯有单独使用 $D_{Z2}$ 才得 $8\\text{ V}$，两管无论串联还是并联都无法得到 $8.0\\text{ V}$。",
      keyFormula: "$\\{0.7,\\; 1.4,\\; 6,\\; 6.7,\\; 8.7,\\; 14\\}\\text{ V}$"
    },

    // --- c1-p1-8 (5 题) ---
    {
      id: "s1-q16",
      chapter: 1,
      sourceId: "c1-p1-8",
      sourceLabel: "习题 1.8 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "如图 P1.8(a) 所示工作在放大区的晶体管，已知左极流入 $10\\ \\mu\\text{A}$，下极流入 $1\\text{ mA}$。则该管的管型及左、下、上三个电极依次为（ ）。",
      images: ["assets/circuits/p1_8.png"],
      imageCaption: "图 P1.8 晶体管各电极电流方向与大小",
      options: [
        "NPN 型；左为 b，下为 c，上为 e",
        "NPN 型；左为 b，下为 e，上为 c",
        "PNP 型；左为 b，下为 c，上为 e",
        "PNP 型；左为 c，下为 b，上为 e"
      ],
      answer: 0,
      explanation: "图中左极流入 $10\\ \\mu\\text{A}$、下极流入 $1\\text{ mA}$，由 KCL 知上极必然流出 $1.01\\text{ mA}$。电流最大且与另两极流向相反的上极为发射极 e（流出电流 $\\Rightarrow$ NPN 管）；电流最小的左极为基极 b，下极为集电极 c。",
      keyFormula: "$I_E = I_B + I_C = 1.01\\text{ mA（流出）} \\Rightarrow \\text{NPN}$"
    },
    {
      id: "s1-q17",
      chapter: 1,
      sourceId: "c1-p1-8",
      sourceLabel: "习题 1.8 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 2,
      stem: "求图 P1.8(a) 所示晶体管的电流放大系数 $\\beta$（填整数）。",
      images: ["assets/circuits/p1_8.png"],
      imageCaption: "图 P1.8(a) 左极流入 10 μA，下极流入 1 mA",
      answer: {
        display: "100",
        unit: "",
        numValue: 100,
        tolerance: 0.5,
        aliases: ["100", "100.0"]
      },
      explanation: "由箭头方向知左极流入 $I_B = 10\\ \\mu\\text{A}$，下极流入 $I_C = 1\\text{ mA} = 1000\\ \\mu\\text{A}$（上极流出 $I_E = 1.01\\text{ mA}$），故电流放大系数 $\\beta = \\frac{I_C}{I_B} = \\frac{1000\\ \\mu\\text{A}}{10\\ \\mu\\text{A}} = 100$。",
      keyFormula: "$\\beta = \\frac{I_C}{I_B}$"
    },
    {
      id: "s1-q18",
      chapter: 1,
      sourceId: "c1-p1-8",
      sourceLabel: "习题 1.8 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "如图 P1.8(b) 所示工作在放大区的晶体管，已知上极流出 $100\\ \\mu\\text{A}$，下极流入 $5.1\\text{ mA}$。则该管的管型及上、下、左三个电极依次为（ ）。",
      images: ["assets/circuits/p1_8.png"],
      imageCaption: "图 P1.8(b) 上极流出 100 μA，下极流入 5.1 mA",
      options: [
        "NPN 型；上为 b，下为 e，左为 c",
        "PNP 型；上为 c，下为 e，左为 b",
        "PNP 型；上为 b，下为 e，左为 c",
        "NPN 型；上为 b，下为 c，左为 e"
      ],
      answer: 2,
      explanation: "下极流入 $5.1\\text{ mA}$、上极流出 $0.1\\text{ mA}$，由 KCL 知左极必然流出 $5.1 - 0.1 = 5.0\\text{ mA}$。下极电流最大且方向与另两极相反，为发射极 e，因发射极电流流入管子故为 PNP 型；电流最小的上极为基极 b，左极为集电极 c。",
      keyFormula: "$I_E = 5.1\\text{ mA（流入）} \\Rightarrow \\text{PNP},\\; I_C = 5\\text{ mA}$"
    },
    {
      id: "s1-q19",
      chapter: 1,
      sourceId: "c1-p1-8",
      sourceLabel: "习题 1.8 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 2,
      stem: "求图 P1.8(b) 所示晶体管的电流放大系数 $\\beta$（填整数）。",
      images: ["assets/circuits/p1_8.png"],
      imageCaption: "图 P1.8(b) 上极流出 100 μA，下极流入 5.1 mA",
      answer: {
        display: "50",
        unit: "",
        numValue: 50,
        tolerance: 0.5,
        aliases: ["50", "50.0"]
      },
      explanation: "由 KCL 得 $I_B = 100\\ \\mu\\text{A} = 0.1\\text{ mA}$，$I_E = 5.1\\text{ mA}$，$I_C = I_E - I_B = 5.0\\text{ mA}$，因此 $\\beta = \\frac{I_C}{I_B} = \\frac{5.0}{0.1} = 50$（亦可由 $1 + \\beta = I_E / I_B = 51$ 直接得 $\\beta = 50$）。",
      keyFormula: "$\\beta = \\frac{I_E}{I_B} - 1$"
    },
    {
      id: "s1-q20",
      chapter: 1,
      sourceId: "c1-p1-8",
      sourceLabel: "习题 1.8 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 2,
      stem: "结合图 P1.8 与放大区 BJT 电极电流规律，下列说法正确的有（ ）。",
      images: ["assets/circuits/p1_8.png"],
      imageCaption: "图 P1.8 晶体管电流判别",
      options: [
        "放大区晶体管三个电极中，电流最大且流向与另两极相反的一定是发射极 e",
        "发射极电流流出管子为 NPN 型，发射极电流流入管子为 PNP 型",
        "图 P1.8(a) 未标注的上极流出电流为 $1.01\\text{ mA}$，图 P1.8(b) 未标注的左极流出电流为 $5\\text{ mA}$",
        "图 P1.8(a) 的 $\\beta = 99$，图 P1.8(b) 的 $\\beta = 51$"
      ],
      answer: [0, 1, 2],
      explanation: "A、B 为放大区 BJT 管脚与管型的通用 KCL 判据，正确；由图 P1.8 箭头方向算得 (a) 上极流出 $1.01\\text{ mA}$、$\\beta = 100$，(b) 左极流出 $5\\text{ mA}$、$\\beta = 50$，故 C 正确、D 错误。",
      keyFormula: "$I_E = I_B + I_C,\\quad I_C = \\beta I_B$"
    },

    /* ===================== 第 2 章拓展题（20 题：s2-q01 .. s2-q20） ===================== */
    // --- c2-p2-1 (5 题) ---
    {
      id: "s2-q01",
      chapter: 2,
      sourceId: "c2-p2-1",
      sourceLabel: "习题 2.1 · 排错诊断",
      isHomeworkCore: false,
      variantTag: "排错诊断",
      type: "single",
      difficulty: 1,
      stem: "观察图 P2.1(a) 所示基本共射放大电路，其不能正常放大的根本原因及正确改正方法是（ ）。",
      images: ["assets/circuits/p2_1.png"],
      imageCaption: "图 P2.1 四个共射电路接线排错",
      options: [
        "基极偏置电源极性接反，应反接 $V_{BB}$",
        "发射极直接接地错误，必须串入发射极电阻 $R_e$",
        "缺少输入耦合电容，必须在 $R_b$ 左侧串入电容",
        "NPN 管的集电极电源极性接反，应将 $-V_{CC}$ 改为 $+V_{CC}$"
      ],
      answer: 3,
      explanation: "图 P2.1(a) 中晶体管为 NPN 型，基极回路电池长线在上（正偏发射结）是正确的，且输入信号 $u_i$ 与偏置电池串联不会短路直流；唯一错误是集电极接了负电源 $-V_{CC}$，导致集电结不能反偏，应改为 $+V_{CC}$。",
      keyFormula: "$\\text{NPN 管放大区要求：}U_C > U_B > U_E \\Rightarrow +V_{CC}$"
    },
    {
      id: "s2-q02",
      chapter: 2,
      sourceId: "c2-p2-1",
      sourceLabel: "习题 2.1 · 排错诊断",
      isHomeworkCore: false,
      variantTag: "排错诊断",
      type: "single",
      difficulty: 1,
      stem: "图 P2.1(b) 所示共射电路存在的严重接线错误是（ ）。",
      images: ["assets/circuits/p2_1.png"],
      imageCaption: "图 P2.1 四个共射电路接线排错",
      options: [
        "输入电容 $C_1$ 和输出电容 $C_2$ 的极性全部接反",
        "集电极电源 $+V_{CC}$ 应改为 $-V_{CC}$",
        "基极直接与 $+V_{CC}$ 相连而缺少基极电阻 $R_b$，导致发射结过流且输入交流信号被短路",
        "集电极电阻 $R_c$ 应拆除以增大输出电流"
      ],
      answer: 2,
      explanation: "图 P2.1(b) 为 NPN 管，$+V_{CC}$ 与两只电解电容极性（$C_1$ 右正、$C_2$ 左正）均正确；但基极直接用导线连到了 $+V_{CC}$，没有限流偏置电阻 $R_b$，不仅会烧毁发射结，还把 $u_I$ 经 $+V_{CC}$ 对地交流短路。应在 $+V_{CC}$ 与基极间串入 $R_b$。",
      keyFormula: "$R_b\\text{ 作用：限定 } I_{BQ}\\text{ 并隔离交流信号对电源短路}$"
    },
    {
      id: "s2-q03",
      chapter: 2,
      sourceId: "c2-p2-1",
      sourceLabel: "习题 2.1 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 2,
      stem: "图 P2.1(c) 采用 PNP 晶体管，欲使其正常放大交流信号，必须进行的改正措施有（ ）。",
      images: ["assets/circuits/p2_1.png"],
      imageCaption: "图 P2.1(c) PNP 共射电路排错",
      options: [
        "将基极偏置电源 $V_{BB}$ 极性反接（改为上负下正），使发射结正偏",
        "在输入信号 $u_I$ 与基极之间串入耦合电容 $C_1$（避免 $u_I$ 将基极直流短路到地）",
        "将集电极电源 $-V_{CC}$ 改为 $+V_{CC}$",
        "拆除集电极电阻 $R_c$，让集电极直连 $-V_{CC}$"
      ],
      answer: [0, 1],
      explanation: "PNP 管需要 $-V_{CC}$ 使集电结反偏（故 C 错），且必须保留 $R_c$ 实现电流到电压转换（故 D 错）。图 (c) 的两处错误在于：$V_{BB}$ 上正下负使 PNP 发射结反偏截止，应反接；$u_I$ 直接跨接在基极与地间会短路直流偏置，应串入耦合电容 $C_1$。",
      keyFormula: "$\\text{PNP 偏置：}U_E(0) > U_B(-V) > U_C(-V_{CC})$"
    },
    {
      id: "s2-q04",
      chapter: 2,
      sourceId: "c2-p2-1",
      sourceLabel: "习题 2.1 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 3,
      stem: "仔细观察图 P2.1(d) 所示 PNP 管电路，下列关于该图接线错误的诊断中正确的有（ ）。",
      images: ["assets/circuits/p2_1.png"],
      imageCaption: "图 P2.1(d) PNP 共射电路排错",
      options: [
        "输出电解电容极性接反，应改为左正右负",
        "基极直接连到直流电源 $V_{BB}$，缺少基极电阻 $R_b$，交流输入信号被 $V_{BB}$ 对地短路",
        "输入电解电容 $C_1$ 极性接反，对负电源供电的 PNP 管应改为左正右负",
        "集电极直接连到 $-V_{CC}$，缺少集电极电阻 $R_c$，交流输出被电源对地短路"
      ],
      answer: [1, 2, 3],
      explanation: "图 (d) 中 $T$ 为 PNP 管，$V_{BB}$ 上负下正极性正确，但存在三处错误：① 缺 $R_c$；② 缺 $R_b$；③ 基极静态电位 $U_{BQ} < 0$，输入电容 $C_1$ 右端标“+”接反，应左正右负。而集电极静态电位 $U_{CQ} < 0$、输出侧为 $0\\text{ V}$，输出电容右端标“+”恰好是正确的（A 错误）。",
      keyFormula: "$\\text{电解电容极性原则：正极接直流电位较高的一端}$"
    },
    {
      id: "s2-q05",
      chapter: 2,
      sourceId: "c2-p2-1",
      sourceLabel: "习题 2.1 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 2,
      stem: "判断：在单电源阻容耦合共射电路中，采用极性电解电容作耦合电容时，若为 $+V_{CC}$ 供电的 NPN 管电路，输入电容 $C_1$ 应右正左负、输出电容 $C_2$ 应左正右负；若为 $-V_{CC}$ 供电的 PNP 管电路，两只电容的极性恰好相反。",
      answer: true,
      explanation: "正确。NPN 管单正电源供电时，$U_{BQ} > 0$ 且 $U_{CQ} > 0$，晶体管侧电位高于信号源/负载地电位，故 $C_1$ 右正左负、$C_2$ 左正右负；PNP 管单负电源供电时，$U_{BQ} < 0$ 且 $U_{CQ} < 0$，晶体管侧电位低于地电位，故两只电容极性正好相反。",
      keyFormula: "$\\text{NPN}(+V_{CC}):\\; U_B, U_C > 0;\\quad \\text{PNP}(-V_{CC}):\\; U_B, U_C < 0$"
    },

    // --- c2-p2-11 (5 题) ---
    {
      id: "s2-q06",
      chapter: 2,
      sourceId: "c2-p2-11",
      sourceLabel: "习题 2.11 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 2,
      stem: "图 P2.11 所示分压偏置电路中，$V_{CC} = 12\\text{ V}$，$R_{b1} = 5\\text{ k}\\Omega$，$R_{b2} = 25\\text{ k}\\Omega$，$R_c = 5\\text{ k}\\Omega$，$R_f = 300\\ \\Omega$，$R_e = 1\\text{ k}\\Omega$，$\\beta = 100$，$U_{BEQ} = 0.7\\text{ V}$。用近似分压法估算静态管压降 $U_{CEQ}$（单位：$\\text{V}$，保留一位小数）。",
      images: ["assets/circuits/p2_11.png"],
      imageCaption: "图 P2.11 分压式射极偏置放大电路",
      answer: {
        display: "5.7 V",
        unit: "V",
        numValue: 5.7,
        tolerance: 0.25,
        aliases: ["5.7", "5.7V", "5.9", "5.9V"]
      },
      explanation: "由近似分压法：$U_{BQ} = \\frac{5}{5+25} \\times 12 = 2\\text{ V}$，$I_{EQ} = \\frac{2 - 0.7}{0.3 + 1} = 1\\text{ mA}$。集射极回路 $U_{CEQ} \\approx V_{CC} - I_{EQ}(R_c + R_f + R_e) = 12 - 1 \\times (5 + 0.3 + 1) = 5.7\\text{ V}$。（若用戴维南精确法得 $5.9\\text{ V}$，误差很小。）",
      keyFormula: "$U_{CEQ} \\approx V_{CC} - I_{EQ}(R_c + R_f + R_e)$"
    },
    {
      id: "s2-q07",
      chapter: 2,
      sourceId: "c2-p2-11",
      sourceLabel: "习题 2.11 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 2,
      stem: "在图 P2.11 电路中（已知 $I_{EQ} \\approx 1\\text{ mA}$，$r_{bb'} = 100\\ \\Omega$，$\\beta = 100$，$R_c = R_L = 5\\text{ k}\\Omega$，$R_f = 300\\ \\Omega$，$C_e$ 正常将 $R_e$ 旁路），估算电压放大倍数 $\\dot{A}_u$（保留一位小数，注意负号）。",
      images: ["assets/circuits/p2_11.png"],
      imageCaption: "图 P2.11 分压式射极偏置放大电路",
      answer: {
        display: "-7.6",
        unit: "",
        numValue: -7.6,
        tolerance: 0.25,
        aliases: ["-7.6", "-7.57", "-7.5"]
      },
      explanation: "先算 $r_{be} = 100 + 101 \\times 26 / 1 \\approx 2.73\\text{ k}\\Omega$，$R'_L = R_c \\parallel R_L = 2.5\\text{ k}\\Omega$。由于 $R_f = 0.3\\text{ k}\\Omega$ 未被旁路：$\\dot{A}_u = -\\frac{\\beta R'_L}{r_{be} + (1 + \\beta)R_f} = -\\frac{100 \\times 2.5}{2.73 + 101 \\times 0.3} = -\\frac{250}{33.03} \\approx -7.6$。",
      keyFormula: "$\\dot{A}_u = -\\frac{\\beta (R_c \\parallel R_L)}{r_{be} + (1 + \\beta)R_f}$"
    },
    {
      id: "s2-q08",
      chapter: 2,
      sourceId: "c2-p2-11",
      sourceLabel: "习题 2.11 · 大题改单选",
      isHomeworkCore: false,
      variantTag: "大题改单选",
      type: "single",
      difficulty: 2,
      stem: "图 P2.11 电路正常工作时（$r_{be} \\approx 2.73\\text{ k}\\Omega$，$\\beta = 100$，$R_f = 300\\ \\Omega$），其输入电阻 $R_i$ 与输出电阻 $R_o$ 分别约为（ ）。",
      images: ["assets/circuits/p2_11.png"],
      imageCaption: "图 P2.11 分压式射极偏置放大电路",
      options: [
        "$R_i \\approx 3.7\\text{ k}\\Omega,\\; R_o = 2.5\\text{ k}\\Omega$",
        "$R_i \\approx 1.65\\text{ k}\\Omega,\\; R_o = 2.5\\text{ k}\\Omega$",
        "$R_i \\approx 33.0\\text{ k}\\Omega,\\; R_o = 5\\text{ k}\\Omega$",
        "$R_i \\approx 3.7\\text{ k}\\Omega,\\; R_o = 5\\text{ k}\\Omega$"
      ],
      answer: 3,
      explanation: "从基极向右看输入电阻 $R'_i = r_{be} + (1 + \\beta)R_f = 2.73 + 30.3 = 33.03\\text{ k}\\Omega$，与偏置电阻 $R_{b1} \\parallel R_{b2} = 5 \\parallel 25 = 4.17\\text{ k}\\Omega$ 并联得 $R_i = 4.17 \\parallel 33.03 \\approx 3.7\\text{ k}\\Omega$；输出电阻不含负载 $R_L$，即 $R_o = R_c = 5\\text{ k}\\Omega$。",
      keyFormula: "$R_i = R_{b1} \\parallel R_{b2} \\parallel [r_{be} + (1 + \\beta)R_f],\\; R_o = R_c$"
    },
    {
      id: "s2-q09",
      chapter: 2,
      sourceId: "c2-p2-11",
      sourceLabel: "习题 2.11 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 2,
      stem: "判断：在图 P2.11 电路中，若将晶体管更换为 $\\beta = 200$ 的同型号管子，由于 $\\beta$ 增大了一倍，静态集电极电流 $I_{CQ}$ 也将随之增大一倍，导致晶体管进入饱和区。",
      images: ["assets/circuits/p2_11.png"],
      imageCaption: "图 P2.11 分压式射极偏置放大电路",
      answer: false,
      explanation: "错误。图 P2.11 是典型的分压式射极偏置稳定电路，满足 $(1 + \\beta)(R_f + R_e) \\gg R_{b1} \\parallel R_{b2}$，故 $U_{BQ} \\approx 2\\text{ V}$ 基本固定，$I_{EQ} \\approx \\frac{U_{BQ} - U_{BEQ}}{R_f + R_e} \\approx 1\\text{ mA}$ 几乎不随 $\\beta$ 变化，静态工作点保持稳定。",
      keyFormula: "$I_{CQ} \\approx I_{EQ} \\approx \\frac{U_{BQ} - U_{BEQ}}{R_f + R_e}\\text{（与 }\\beta\\text{ 基本无关）}$"
    },
    {
      id: "s2-q10",
      chapter: 2,
      sourceId: "c2-p2-11",
      sourceLabel: "习题 2.11 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 2,
      stem: "若图 P2.11 中的发射极旁路电容 $C_e$ 发生开路故障，则电路各项性能的变化情况正确的有（ ）。",
      images: ["assets/circuits/p2_11.png"],
      imageCaption: "图 P2.11 旁路电容 $C_e$ 开路故障分析",
      options: [
        "静态工作点 $Q$ 保持不变",
        "输出电阻 $R_o$ 增大为 $R_c + R_f + R_e = 6.3\\text{ k}\\Omega$",
        "电压放大倍数幅值 $|\\dot{A}_u|$ 显著减小（$\\dot{A}_u$ 约由 $-7.6$ 变为 $-1.9$）",
        "输入电阻 $R_i$ 增大（约由 $3.7\\text{ k}\\Omega$ 增至 $4.1\\text{ k}\\Omega$）"
      ],
      answer: [0, 2, 3],
      explanation: "$C_e$ 在直流通路中本就视为开路，故 $Q$ 点不变（A 正确）；在交流通路中未旁路发射极电阻由 $R_f = 0.3\\text{ k}\\Omega$ 增至 $R_f + R_e = 1.3\\text{ k}\\Omega$，强串联负反馈使 $R_i = 4.17 \\parallel (2.73 + 131.3) \\approx 4.04 \\sim 4.1\\text{ k}\\Omega$ 增大（D 正确），$\\dot{A}_u \\approx -\\frac{250}{134} \\approx -1.87$（估算 $-1.92$）大幅减小（C 正确）；输出电阻仍为 $R_o = R_c = 5\\text{ k}\\Omega$（B 错误）。",
      keyFormula: "$C_e\\text{ 开路} \\Rightarrow R'_e = R_f + R_e \\Rightarrow |\\dot{A}_u|\\downarrow,\\; R_i\\uparrow,\\; Q, R_o\\text{ 不变}$"
    },

    // --- c2-p2-15 (5 题) ---
    {
      id: "s2-q11",
      chapter: 2,
      sourceId: "c2-p2-15",
      sourceLabel: "习题 2.15 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "在图 P2.15 所示 JFET 自给偏压共源放大电路中，$V_{DD} = 10\\text{ V}$，$R_d = 5\\text{ k}\\Omega$，$R_s = 2\\text{ k}\\Omega$，由转移特性知 $U_{GS(\\text{off})} = -4\\text{ V}$、$I_{DSS} = 4\\text{ mA}$。则电路的静态工作点 $(I_{DQ},\\; U_{GSQ},\\; U_{DSQ})$ 为（ ）。",
      images: ["assets/circuits/p2_15.png"],
      imageCaption: "图 P2.15 JFET 自给偏压共源放大电路及特性曲线",
      options: [
        "$I_{DQ} = 1\\text{ mA},\\; U_{GSQ} = -2\\text{ V},\\; U_{DSQ} = 3\\text{ V}$",
        "$I_{DQ} = 1\\text{ mA},\\; U_{GSQ} = -2\\text{ V},\\; U_{DSQ} = 5\\text{ V}$",
        "$I_{DQ} = 2\\text{ mA},\\; U_{GSQ} = -1\\text{ V},\\; U_{DSQ} = 3\\text{ V}$",
        "$I_{DQ} = 0.5\\text{ mA},\\; U_{GSQ} = -1\\text{ V},\\; U_{DSQ} = 6.5\\text{ V}$"
      ],
      answer: 0,
      explanation: "联立自给偏压方程 $u_{GS} = -i_D R_s = -2i_D$ 与转移特性 $i_D = 4(1 + u_{GS}/4)^2$，解得 $I_{DQ} = 1\\text{ mA}$、$U_{GSQ} = -2\\text{ V}$；进而 $U_{DSQ} = V_{DD} - I_{DQ}(R_d + R_s) = 10 - 1 \\times (5 + 2) = 3\\text{ V}$。",
      keyFormula: "$U_{GSQ} = -I_{DQ} R_s,\\quad U_{DSQ} = V_{DD} - I_{DQ}(R_d + R_s)$"
    },
    {
      id: "s2-q12",
      chapter: 2,
      sourceId: "c2-p2-15",
      sourceLabel: "习题 2.15 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 2,
      stem: "在图 P2.15 电路中，已知 $I_{DSS} = 4\\text{ mA}$，$U_{GS(\\text{off})} = -4\\text{ V}$，静态工作点 $U_{GSQ} = -2\\text{ V}$、$I_{DQ} = 1\\text{ mA}$。求该工作点处的低频跨导 $g_m$（单位：$\\text{mS}$）。",
      images: ["assets/circuits/p2_15.png"],
      imageCaption: "图 P2.15 JFET 特性曲线",
      answer: {
        display: "1 mS",
        unit: "mS",
        numValue: 1,
        tolerance: 0.05,
        aliases: ["1", "1.0", "1mS", "1.0mS"]
      },
      explanation: "结型场效应管在恒流区的低频跨导公式为 $g_m = -\\frac{2I_{DSS}}{U_{GS(\\text{off})}}\\left(1 - \\frac{U_{GSQ}}{U_{GS(\\text{off})}}\\right) = \\frac{2 \\times 4}{4}\\left(1 - \\frac{-2}{-4}\\right) = 1\\text{ mS}$。",
      keyFormula: "$g_m = \\frac{2I_{DSS}}{|U_{GS(\\text{off})}|}\\left(1 - \\frac{U_{GSQ}}{U_{GS(\\text{off})}}\\right)$"
    },
    {
      id: "s2-q13",
      chapter: 2,
      sourceId: "c2-p2-15",
      sourceLabel: "习题 2.15 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 1,
      stem: "图 P2.15(a) 中 $g_m = 1\\text{ mS}$，$R_d = 5\\text{ k}\\Omega$，$C_3$ 将 $R_s$ 交流旁路，求空载时的电压放大倍数 $\\dot{A}_u$（注意正负号）。",
      images: ["assets/circuits/p2_15.png"],
      imageCaption: "图 P2.15(a) JFET 共源放大电路",
      answer: {
        display: "-5",
        unit: "",
        numValue: -5,
        tolerance: 0.1,
        aliases: ["-5", "-5.0"]
      },
      explanation: "因为源极电阻 $R_s$ 被 $C_3$ 交流旁路且输出端空载，共源电路电压放大倍数为 $\\dot{A}_u = -g_m R_d = -1\\text{ mS} \\times 5\\text{ k}\\Omega = -5$。",
      keyFormula: "$\\dot{A}_u = -g_m R_d$"
    },
    {
      id: "s2-q14",
      chapter: 2,
      sourceId: "c2-p2-15",
      sourceLabel: "习题 2.15 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 1,
      stem: "判断：在图 P2.15(a) 所示自给偏压共源电路中，栅极电阻 $R_g = 1\\text{ M}\\Omega$ 既为栅极提供了零电位直流通路（从而建立负栅源偏压 $U_{GSQ} = -I_{DQ}R_s$），同时也决定了电路的输入电阻 $R_i = R_g = 1\\text{ M}\\Omega$。",
      images: ["assets/circuits/p2_15.png"],
      imageCaption: "图 P2.15(a) JFET 共源放大电路",
      answer: true,
      explanation: "正确。虽然 JFET 静态栅极电流几乎为零，但绝不能省去 $R_g$：没有 $R_g$ 时栅极悬空，无法确定静态电位；接入 $R_g$ 后 $U_{GQ} = 0$，形成自给偏压 $U_{GSQ} = -I_{DQ}R_s$，且因栅源间交流阻抗极大，输入电阻 $R_i = R_g = 1\\text{ M}\\Omega$。",
      keyFormula: "$I_G \\approx 0 \\Rightarrow U_{GQ} = 0,\\; R_i = R_g$"
    },
    {
      id: "s2-q15",
      chapter: 2,
      sourceId: "c2-p2-15",
      sourceLabel: "习题 2.15 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 2,
      stem: "若将图 P2.15(a) 中的源极旁路电容 $C_3$ 拆去（开路），则电路的各项指标变化正确的有（ ）。",
      images: ["assets/circuits/p2_15.png"],
      imageCaption: "图 P2.15(a) 拆去 $C_3$ 后的影响",
      options: [
        "静态工作点 $Q$ 保持不变",
        "电压放大倍数变为 $\\dot{A}_u = -\\frac{g_m R_d}{1 + g_m R_s} \\approx -1.67$",
        "输入电阻 $R_i$ 会大幅增大为 $R_g + (1 + g_m R_s)R_s$",
        "输入电阻 $R_i$ 仍保持为 $1\\text{ M}\\Omega$"
      ],
      answer: [0, 1, 3],
      explanation: "拆去 $C_3$ 不影响直流通道，$Q$ 点不变（A 正确）；交流通路中 $R_s = 2\\text{ k}\\Omega$ 引入电流串联负反馈，$\\dot{A}_u = -\\frac{g_m R_d}{1 + g_m R_s} = -\\frac{5}{1 + 2} \\approx -1.67$（B 正确）；由于场效应管栅源绝缘无输入电流，$R_s$ 不影响栅极输入电阻，$R_i$ 仍为 $R_g = 1\\text{ M}\\Omega$（D 正确，C 错误）。",
      keyFormula: "$\\text{带 } R_s \\text{ 共源：}\\dot{A}_u = -\\frac{g_m R_d}{1 + g_m R_s},\\; R_i = R_g$"
    },

    // --- c2-p2-5 (5 题) ---
    {
      id: "s2-q16",
      chapter: 2,
      sourceId: "c2-p2-5",
      sourceLabel: "习题 2.5 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "在图 P2.5 所示阻容耦合共射放大电路中，已知 $R_b = 510\\text{ k}\\Omega$，$R_c = 5\\text{ k}\\Omega$，$R_L = 5\\text{ k}\\Omega$，$R_s = 2\\text{ k}\\Omega$，晶体管 $\\beta = 80$，$r_{be} = 1\\text{ k}\\Omega$，$U_i = 20\\text{ mV}$，静态时 $U_{BEQ} = 0.7\\text{ V}$，$U_{CEQ} = 4\\text{ V}$，$I_{BQ} = 20\\ \\mu\\text{A}$。关于电压放大倍数 $\\dot{A}_u$ 的计算表达式及结果，完全正确的是（ ）。",
      images: ["assets/circuits/p2_5.png"],
      imageCaption: "图 P2.5 阻容耦合共射放大电路",
      options: [
        "$\\dot{A}_u = -\\frac{80 \\times 2.5}{1} = -200$",
        "$\\dot{A}_u = -\\frac{80 \\times 5}{1} = -400$",
        "$\\dot{A}_u = -\\frac{4}{20 \\times 10^{-3}} = -200$",
        "$\\dot{A}_u = -\\frac{4}{0.7} \\approx -5.71$"
      ],
      answer: 0,
      explanation: "带负载时交流等效集电极负载电阻为 $R'_L = R_c \\parallel R_L = 5 \\parallel 5 = 2.5\\text{ k}\\Omega$，故 $\\dot{A}_u = -\\frac{\\beta R'_L}{r_{be}} = -\\frac{80 \\times 2.5}{1} = -200$（A 正确）。B 漏并联 $R_L$；C 虽数值碰巧等于 $-200$，却错误地用静态直流电压 $U_{CEQ} = 4\\text{ V}$ 除以交流有效值 $U_i = 20\\text{ mV}$；D 用直流量之比冒充交流增益，均错误。",
      keyFormula: "$\\dot{A}_u = -\\frac{\\beta R'_L}{r_{be}},\\quad R'_L = R_c \\parallel R_L$"
    },
    {
      id: "s2-q17",
      chapter: 2,
      sourceId: "c2-p2-5",
      sourceLabel: "习题 2.5 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 2,
      stem: "判断：在图 P2.5 电路中，因为输入交流电压有效值 $U_i = 20\\text{ mV}$、静态基极直流电流 $I_{BQ} = 20\\ \\mu\\text{A}$，所以可以按公式 $R_i = \\frac{U_i}{I_{BQ}} = \\frac{20\\text{ mV}}{20\\ \\mu\\text{A}} = 1\\text{ k}\\Omega$ 计算电路的输入电阻 $R_i$。",
      images: ["assets/circuits/p2_5.png"],
      imageCaption: "图 P2.5 阻容耦合共射放大电路",
      answer: false,
      explanation: "错误。这是习题 2.5 中最经典的“数值巧合陷阱”！输入电阻 $R_i$ 是交流动态参数，定义为交流输入电压与交流输入电流之比，应由微变等效电路求得 $R_i = R_b \\parallel r_{be} = 510\\text{ k}\\Omega \\parallel 1\\text{ k}\\Omega \\approx 1\\text{ k}\\Omega$。虽然 $20\\text{ mV} / 20\\ \\mu\\text{A}$ 的商恰好也等于 $1\\text{ k}\\Omega$，但将交流电压 $U_i$ 与静态直流电流 $I_{BQ}$ 相除在物理概念上是完全错误的。",
      keyFormula: "$R_i = \\frac{\\dot{U}_i}{\\dot{I}_i} = R_b \\parallel r_{be}$"
    },
    {
      id: "s2-q18",
      chapter: 2,
      sourceId: "c2-p2-5",
      sourceLabel: "习题 2.5 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 2,
      stem: "在图 P2.5 所示电路中，已知信号源内阻 $R_s = 2\\text{ k}\\Omega$，$R_b = 510\\text{ k}\\Omega$，$r_{be} = 1\\text{ k}\\Omega$，测得放大电路输入端交流电压有效值 $U_i = 20\\text{ mV}$。估算信号源电动势的有效值 $U_s$（单位：$\\text{mV}$，取整数）。",
      images: ["assets/circuits/p2_5.png"],
      imageCaption: "图 P2.5 输入回路分压关系",
      answer: {
        display: "60 mV",
        unit: "mV",
        numValue: 60,
        tolerance: 1,
        aliases: ["60", "60mV", "60.0", "60.1"]
      },
      explanation: "先求放大电路输入电阻：$R_i = R_b \\parallel r_{be} = 510\\text{ k}\\Omega \\parallel 1\\text{ k}\\Omega \\approx 1\\text{ k}\\Omega$。由输入回路分压公式 $U_i = \\frac{R_i}{R_s + R_i} U_s$，反解得 $U_s = \\frac{R_s + R_i}{R_i} U_i \\approx \\frac{2 + 1}{1} \\times 20\\text{ mV} = 60\\text{ mV}$（不能忽略 $R_s$ 上的 $40\\text{ mV}$ 压降而误答 $20\\text{ mV}$）。",
      keyFormula: "$R_i = R_b \\parallel r_{be},\\quad U_s = \\frac{R_s + R_i}{R_i} U_i$"
    },
    {
      id: "s2-q19",
      chapter: 2,
      sourceId: "c2-p2-5",
      sourceLabel: "习题 2.5 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "single",
      difficulty: 2,
      stem: "在图 P2.5 所示共射放大电路中（$R_s = 2\\text{ k}\\Omega$，$R_b = 510\\text{ k}\\Omega$，$r_{be} = 1\\text{ k}\\Omega$，$R_c = 5\\text{ k}\\Omega$，$R_L = 5\\text{ k}\\Omega$），该放大电路的输入电阻 $R_i$ 和输出电阻 $R_o$ 分别约为（ ）。",
      images: ["assets/circuits/p2_5.png"],
      imageCaption: "图 P2.5 输入电阻与输出电阻端口界定",
      options: [
        "$R_i \\approx 3\\text{ k}\\Omega,\\; R_o = 5\\text{ k}\\Omega$",
        "$R_i \\approx 3\\text{ k}\\Omega,\\; R_o = 2.5\\text{ k}\\Omega$",
        "$R_i \\approx 1\\text{ k}\\Omega,\\; R_o = 2.5\\text{ k}\\Omega$",
        "$R_i \\approx 1\\text{ k}\\Omega,\\; R_o = 5\\text{ k}\\Omega$"
      ],
      answer: 3,
      explanation: "输入电阻 $R_i$ 是从放大电路输入端口向右看进去的等效交流电阻，不包含信号源内阻 $R_s$，故 $R_i = R_b \\parallel r_{be} = 510 \\parallel 1 \\approx 1\\text{ k}\\Omega$；输出电阻 $R_o$ 是在断开负载 $R_L$ 后从输出端口向左看进去的等效内阻，不包含 $R_L$，故 $R_o = R_c = 5\\text{ k}\\Omega$。",
      keyFormula: "$R_i = R_b \\parallel r_{be},\\quad R_o = R_c$"
    },
    {
      id: "s2-q20",
      chapter: 2,
      sourceId: "c2-p2-5",
      sourceLabel: "习题 2.5 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 3,
      stem: "对照图 P2.5 电路参数（$R_s = 2\\text{ k}\\Omega$，$R_b = 510\\text{ k}\\Omega$，$R_c = R_L = 5\\text{ k}\\Omega$，$\\beta = 80$，$r_{be} = 1\\text{ k}\\Omega$，$U_i = 20\\text{ mV}$，$U_{BEQ} = 0.7\\text{ V}$，$U_{CEQ} = 4\\text{ V}$，$I_{BQ} = 20\\ \\mu\\text{A}$），下列判断结论正确的有（ ）。",
      images: ["assets/circuits/p2_5.png"],
      imageCaption: "图 P2.5 阻容耦合共射放大电路综合辨析",
      options: [
        "电压放大倍数 $\\dot{A}_u = -\\frac{80 \\times 2.5}{1} = -200$",
        "输入电阻按静态比值计算为 $R_i = \\frac{0.7}{0.02}\\text{ k}\\Omega = 35\\text{ k}\\Omega$",
        "输出电阻 $R_o = 5\\text{ k}\\Omega$，不受外接负载电阻 $R_L$ 影响",
        "信号源电压有效值 $U_s \\approx 60\\text{ mV}$，源电压放大倍数 $\\dot{A}_{us} = \\frac{\\dot{U}_o}{\\dot{U}_s} \\approx -66.7$"
      ],
      answer: [0, 2, 3],
      explanation: "A 正确，$R'_L = R_c \\parallel R_L = 2.5\\text{ k}\\Omega$，故 $\\dot{A}_u = -80 \\times 2.5 / 1 = -200$；B 错误，$U_{BEQ}/I_{BQ}$ 是静态直流比值而非交流输入电阻，正确值应为 $R_i = R_b \\parallel r_{be} \\approx 1\\text{ k}\\Omega$；C 正确，$R_o = R_c = 5\\text{ k}\\Omega$ 与 $R_L$ 无关；D 正确，$U_s = \\frac{2 + 1}{1} \\times 20 = 60\\text{ mV}$，且 $\\dot{A}_{us} = \\frac{R_i}{R_s + R_i}\\dot{A}_u \\approx \\frac{1}{3} \\times (-200) \\approx -66.7$。",
      keyFormula: "$\\dot{A}_u = -\\frac{\\beta(R_c \\parallel R_L)}{r_{be}},\\quad \\dot{A}_{us} = \\frac{R_i}{R_s + R_i}\\dot{A}_u$"
    },

    /* ===================== 第 3 章拓展题（20 题：s3-q01 .. s3-q20） ===================== */
    // --- c3-t1 (5 题) ---
    {
      id: "s3-q01",
      chapter: 3,
      sourceId: "c3-t1",
      sourceLabel: "自测题 一 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 1,
      stem: "欲选用基本组态构成一个两级放大电路，要求输入电阻 $R_i > 10\\text{ M}\\Omega$ 且电压放大倍数 $|\\dot{A}_u| > 300$，最合理的两级组合（第一级 + 第二级）是（ ）。",
      options: [
        "共射 + 共射",
        "共源 + 共射",
        "共集 + 共射",
        "共源 + 共漏"
      ],
      answer: 1,
      explanation: "要达到 $R_i > 10\\text{ M}\\Omega$，输入级必须采用场效应管电路（共源或共漏）；同时要求总电压增益 $|\\dot{A}_u| > 300$，选用第一级共源（提供高 $R_i$ 且有一定增益）+ 第二级共射（提供高增益）最为合理。",
      keyFormula: "$R_i > 10\\text{ M}\\Omega,\\; |\\dot{A}_u| > 300 \\Rightarrow \\text{共源 + 共射}$"
    },
    {
      id: "s3-q02",
      chapter: 3,
      sourceId: "c3-t1",
      sourceLabel: "自测题 一 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "欲构成两级放大电路，要求同时满足 $|\\dot{A}_u| > 10$、$R_i > 10\\text{ M}\\Omega$、$R_o < 100\\ \\Omega$，应选用的两级组态（第一级 + 第二级）为（ ）。",
      options: [
        "共集 + 共射",
        "共漏 + 共集",
        "共源 + 共集",
        "共射 + 共基"
      ],
      answer: 2,
      explanation: "第一级选共源既保证 $R_i > 10\\text{ M}\\Omega$ 又提供 $|\\dot{A}_{u1}| > 10$；第二级选 BJT 共集（射极跟随器）可将输出电阻降至 $100\\ \\Omega$ 以下且几乎不损失电压增益（$|\\dot{A}_{u2}| \\approx 1$）。共漏 + 共集两级增益均小于 1，无法满足 $|\\dot{A}_u| > 10$。",
      keyFormula: "$R_i > 10\\text{ M}\\Omega,\\; |\\dot{A}_u| > 10,\\; R_o < 100\\ \\Omega \\Rightarrow \\text{共源 + 共集}$"
    },
    {
      id: "s3-q03",
      chapter: 3,
      sourceId: "c3-t1",
      sourceLabel: "自测题 一 · 逆向设计",
      isHomeworkCore: false,
      variantTag: "逆向设计",
      type: "single",
      difficulty: 3,
      stem: "现需利用高内阻信号源实现电流-电压（I-V）转换，要求两级电路满足互阻增益 $|\\dot{U}_o / \\dot{I}_i| > 1000\\ \\Omega$ 且输出电阻 $R_o < 100\\ \\Omega$，应选用的两级组态为（ ）。",
      options: [
        "共基 + 共集",
        "共源 + 共集",
        "共集 + 共射",
        "共射 + 共基"
      ],
      answer: 0,
      explanation: "高内阻信号源等效为电流源，I-V 转换输入级要求输入电阻极低以充分吸收输入电流，**共基电路**输入电阻仅数十欧、电流放大约 1 倍、集电极电阻 $R_c$ 即可实现 $|\\dot{U}_{o1}/\\dot{I}_i| \\approx R_c > 1000\\ \\Omega$；输出级配**共集电路**实现 $R_o < 100\\ \\Omega$。",
      keyFormula: "$\\text{低 } R_i\\text{（共基）} + \\text{低 } R_o\\text{（共集）} \\Rightarrow \\text{高性能 I-V 转换}$"
    },
    {
      id: "s3-q04",
      chapter: 3,
      sourceId: "c3-t1",
      sourceLabel: "自测题 一 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 1,
      stem: "判断：若要求两级放大电路输入电阻 $R_i = 100 \\sim 200\\text{ k}\\Omega$ 且电压放大倍数 $|\\dot{A}_u| > 100$，选用第一级为共集电路、第二级为共射电路是合适的。",
      answer: true,
      explanation: "正确。BJT 共集电路（射极跟随器）的输入电阻典型值正好在 $100 \\sim 200\\text{ k}\\Omega$ 量级，且其输出电阻低、能很好地驱动第二级共射电路实现 $|\\dot{A}_u| > 100$。",
      keyFormula: "$R_i = 100 \\sim 200\\text{ k}\\Omega,\\; |\\dot{A}_u| > 100 \\Rightarrow \\text{共集 + 共射}$"
    },
    {
      id: "s3-q05",
      chapter: 3,
      sourceId: "c3-t1",
      sourceLabel: "自测题 一 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 2,
      stem: "下列两级放大电路选型方案与其目标指标匹配正确的有（ ）。",
      options: [
        "高内阻 I-V 转换且 $R_o < 100\\ \\Omega \\rightarrow$ 共源 + 共漏",
        "$R_i > 10\\text{ M}\\Omega,\\; |\\dot{A}_u| > 300 \\rightarrow$ 共源 + 共射",
        "$R_i = 100 \\sim 200\\text{ k}\\Omega,\\; |\\dot{A}_u| > 100 \\rightarrow$ 共集 + 共射",
        "$R_i = 1 \\sim 2\\text{ k}\\Omega,\\; |\\dot{A}_u| > 3000 \\rightarrow$ 共射 + 共射"
      ],
      answer: [1, 2, 3],
      explanation: "B、C、D 均严格符合五种基本组态的输入/输出电阻与增益特征；A 错误，因为共源输入电阻极高（兆欧级），极不利于从电流源接收电流信号，I-V 转换输入级应选低输入电阻的共基电路。",
      keyFormula: "$R_i\\text{ 排序：共源/共漏} \\gg \\text{共集} > \\text{共射} \\gg \\text{共基}$"
    },

    // --- c3-p3-4 (5 题) ---
    {
      id: "s3-q06",
      chapter: 3,
      sourceId: "c3-p3-4",
      sourceLabel: "习题 3.4 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "single",
      difficulty: 1,
      stem: "观察图 P3.1(e) 所示两级放大电路，其第一级组态、第二级组态以及级间耦合方式依次为（ ）。",
      images: ["assets/circuits/p3_1e.png"],
      imageCaption: "图 P3.1(e)（习题 3.4 两级放大电路）",
      options: [
        "共源电路、共射电路、阻容耦合",
        "共源电路、共基电路、直接耦合",
        "共漏电路、共集电路、直接耦合",
        "共源电路、共集电路、直接耦合"
      ],
      answer: 3,
      explanation: "$T_1$ 从栅极输入、漏极输出（源极经 $C_2$ 交流接地），为 JFET 共源电路；$T_1$ 漏极直接连至 $T_2$ 基极，属直接耦合；$T_2$ 从基极输入、发射极经 $C_3$ 输出（集电极接电源交流接地），为 BJT 共集电路。",
      keyFormula: "$T_1\\text{（共源）} \\xrightarrow{\\text{直耦}} T_2\\text{（共集）}$"
    },
    {
      id: "s3-q07",
      chapter: 3,
      sourceId: "c3-p3-4",
      sourceLabel: "习题 3.4 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 2,
      stem: "在图 P3.1(e) 所示电路中，已知第二级 BJT 参数 $\\beta = 200$，$r_{be} = 3\\text{ k}\\Omega$，$R_4 = 5\\text{ k}\\Omega$。求第二级的输入电阻 $R_{i2}$（单位：$\\text{k}\\Omega$，取整数）。",
      images: ["assets/circuits/p3_1e.png"],
      imageCaption: "图 P3.1(e) 两级放大电路",
      answer: {
        display: "1008 kΩ",
        unit: "kΩ",
        numValue: 1008,
        tolerance: 12,
        aliases: ["1008", "1008kΩ", "1008kohm", "1003"]
      },
      explanation: "第二级为共集电路（无外接负载），其输入电阻为 $R_{i2} = r_{be} + (1 + \\beta)R_4 = 3 + 201 \\times 5 = 1008\\text{ k}\\Omega \\approx 1\\text{ M}\\Omega$，远大于前级漏极电阻 $R_2 = 2\\text{ k}\\Omega$，对第一级几乎无负载效应。",
      keyFormula: "$R_{i2} = r_{be} + (1 + \\beta)R_4$"
    },
    {
      id: "s3-q08",
      chapter: 3,
      sourceId: "c3-p3-4",
      sourceLabel: "习题 3.4 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 2,
      stem: "在图 P3.1(e) 电路中，已知 $g_m = 15\\text{ mS}$，$R_2 = 2\\text{ k}\\Omega$，$\\beta = 200$，$r_{be} = 3\\text{ k}\\Omega$，$R_4 = 5\\text{ k}\\Omega$。求总电压放大倍数 $\\dot{A}_u$（保留整数，注意正负号）。",
      images: ["assets/circuits/p3_1e.png"],
      imageCaption: "图 P3.1(e) 两级放大电路",
      answer: {
        display: "-30",
        unit: "",
        numValue: -30,
        tolerance: 0.5,
        aliases: ["-30", "-29.9", "-29.85"]
      },
      explanation: "第一级等效负载 $R'_{d1} = R_2 \\parallel R_{i2} = 2\\text{ k}\\Omega \\parallel 1008\\text{ k}\\Omega \\approx 2\\text{ k}\\Omega$，故 $\\dot{A}_{u1} = -g_m R'_{d1} \\approx -15 \\times 2 = -30$；第二级共集电路 $\\dot{A}_{u2} = \\frac{1005}{1008} \\approx 1$，因此总增益 $\\dot{A}_u = \\dot{A}_{u1}\\dot{A}_{u2} \\approx -30$。",
      keyFormula: "$\\dot{A}_u = -g_m(R_2 \\parallel R_{i2}) \\cdot \\dot{A}_{u2}$"
    },
    {
      id: "s3-q09",
      chapter: 3,
      sourceId: "c3-p3-4",
      sourceLabel: "习题 3.4 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 3,
      stem: "求图 P3.1(e) 两级放大电路的输出电阻 $R_o$（已知 $R_2 = 2\\text{ k}\\Omega$，$r_{be} = 3\\text{ k}\\Omega$，$\\beta = 200$，$R_4 = 5\\text{ k}\\Omega$，单位：$\\Omega$，保留整数或一位小数）。",
      images: ["assets/circuits/p3_1e.png"],
      imageCaption: "图 P3.1(e) 两级放大电路",
      answer: {
        display: "24.8 Ω（约 25 Ω）",
        unit: "Ω",
        numValue: 24.8,
        tolerance: 0.8,
        aliases: ["25", "24.8", "24.75", "25Ω", "24.8Ω"]
      },
      explanation: "末级为共集电路，其前级（第一级共源）输出电阻为 $R_{o1} = R_2 = 2\\text{ k}\\Omega$。折合到 $T_2$ 发射极并与 $R_4$ 并联得：$R_o = R_4 \\parallel \\frac{r_{be} + R_2}{1 + \\beta} = 5000 \\parallel \\frac{3000 + 2000}{201} = 5000 \\parallel 24.88 \\approx 24.8\\ \\Omega \\approx 25\\ \\Omega$。",
      keyFormula: "$R_o = R_4 \\parallel \\frac{r_{be} + R_{o1}}{1 + \\beta}$"
    },
    {
      id: "s3-q10",
      chapter: 3,
      sourceId: "c3-p3-4",
      sourceLabel: "习题 3.4 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 1,
      stem: "判断：图 P3.1(e) 中两级之间采用了直接耦合，因此第二级的输入电阻会直接影响整个放大电路的总输入电阻 $R_i$，使其远小于 $R_1 = 10\\text{ M}\\Omega$。",
      images: ["assets/circuits/p3_1e.png"],
      imageCaption: "图 P3.1(e) 两级放大电路",
      answer: false,
      explanation: "错误。第一级是 JFET 共源放大电路，栅极与漏/源极之间处于反偏绝缘状态，输入回路与输出回路单向隔离，无论第二级如何耦合，电路总输入电阻恒为 $R_i = R_1 = 10\\text{ M}\\Omega$。",
      keyFormula: "$R_i = R_1 = 10\\text{ M}\\Omega$"
    },

    // --- c3-p3-5 (5 题) ---
    {
      id: "s3-q11",
      chapter: 3,
      sourceId: "c3-p3-5",
      sourceLabel: "习题 3.5 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 2,
      stem: "图 P3.5 长尾式差分放大电路中，$-V_{EE} = -6\\text{ V}$（即 $V_{EE} = 6\\text{ V}$），$R_e = 5.1\\text{ k}\\Omega$，$R_w = 100\\ \\Omega$（滑动端在中点），$U_{BEQ} = 0.7\\text{ V}$。求单管静态发射极电流 $I_{EQ}$（单位：$\\text{mA}$，保留三位小数）。",
      images: ["assets/circuits/p3_5.png"],
      imageCaption: "图 P3.5 长尾式双端输出差分放大电路",
      answer: {
        display: "0.517 mA",
        unit: "mA",
        numValue: 0.517,
        tolerance: 0.01,
        aliases: ["0.517", "0.52", "0.517mA", "0.52mA"]
      },
      explanation: "静态时两管基极电位均为 $0\\text{ V}$，流过 $R_e$ 的总电流为 $2I_{EQ}$，每侧经过半个调零电阻 $R_w/2 = 50\\ \\Omega$。故 $I_{EQ} = \\frac{V_{EE} - U_{BEQ}}{R_w/2 + 2R_e} = \\frac{6 - 0.7}{0.05 + 10.2} = \\frac{5.3}{10.25} \\approx 0.517\\text{ mA}$。",
      keyFormula: "$I_{EQ} = \\frac{V_{EE} - U_{BEQ}}{\\frac{R_w}{2} + 2R_e}$"
    },
    {
      id: "s3-q12",
      chapter: 3,
      sourceId: "c3-p3-5",
      sourceLabel: "习题 3.5 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 2,
      stem: "图 P3.5 中 $\\beta = 100$，$r_{bb'} = 100\\ \\Omega$，$I_{EQ} \\approx 0.517\\text{ mA}$（常温 $U_T = 26\\text{ mV}$），求晶体管输入电阻 $r_{be}$（单位：$\\text{k}\\Omega$，保留两位小数）。",
      images: ["assets/circuits/p3_5.png"],
      imageCaption: "图 P3.5 长尾式差分放大电路",
      answer: {
        display: "5.18 kΩ",
        unit: "kΩ",
        numValue: 5.18,
        tolerance: 0.1,
        aliases: ["5.18", "5.2", "5.18kΩ", "5.18kohm"]
      },
      explanation: "代入 $r_{be}$ 估算公式：$r_{be} = r_{bb'} + (1 + \\beta)\\frac{U_T}{I_{EQ}} = 100 + 101 \\times \\frac{26}{0.517} \\approx 100 + 5079 = 5179\\ \\Omega \\approx 5.18\\text{ k}\\Omega$。",
      keyFormula: "$r_{be} = r_{bb'} + (1 + \\beta)\\frac{U_T}{I_{EQ}}$"
    },
    {
      id: "s3-q13",
      chapter: 3,
      sourceId: "c3-p3-5",
      sourceLabel: "习题 3.5 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 3,
      stem: "图 P3.5 中 $R_c = 10\\text{ k}\\Omega$，$R_w = 100\\ \\Omega$（滑动端在中点），$\\beta = 100$，$r_{be} \\approx 5.18\\text{ k}\\Omega$。求双端输出时的差模电压放大倍数 $A_d$（保留整数，注意负号）。",
      images: ["assets/circuits/p3_5.png"],
      imageCaption: "图 P3.5 长尾式差分放大电路",
      answer: {
        display: "-98",
        unit: "",
        numValue: -97.8,
        tolerance: 1.5,
        aliases: ["-98", "-97.8", "-97.75", "-97.7"]
      },
      explanation: "差模状态下 $R_w$ 滑动端为交流地，每侧发射极串入 $R_w/2 = 50\\ \\Omega$。双端输出差模增益等于单侧半电路共射增益：$A_d = -\\frac{\\beta R_c}{r_{be} + (1 + \\beta)R_w/2} = -\\frac{100 \\times 10}{5.18 + 101 \\times 0.05} = -\\frac{1000}{10.23} \\approx -97.8 \\approx -98$。",
      keyFormula: "$A_d = -\\frac{\\beta R_c}{r_{be} + (1 + \\beta)\\frac{R_w}{2}}$"
    },
    {
      id: "s3-q14",
      chapter: 3,
      sourceId: "c3-p3-5",
      sourceLabel: "习题 3.5 · 大题改单选",
      isHomeworkCore: false,
      variantTag: "大题改单选",
      type: "single",
      difficulty: 2,
      stem: "图 P3.5 双端输入、双端输出差分放大电路中（$r_{be} \\approx 5.18\\text{ k}\\Omega$，$R_w = 100\\ \\Omega$，$\\beta = 100$，$R_c = 10\\text{ k}\\Omega$），其差模输入电阻 $R_i$ 与双端输出电阻 $R_o$ 分别约为（ ）。",
      images: ["assets/circuits/p3_5.png"],
      imageCaption: "图 P3.5 长尾式差分放大电路",
      options: [
        "$R_i \\approx 10.2\\text{ k}\\Omega,\\; R_o = 10\\text{ k}\\Omega$",
        "$R_i \\approx 10.4\\text{ k}\\Omega,\\; R_o = 20\\text{ k}\\Omega$",
        "$R_i \\approx 20.5\\text{ k}\\Omega,\\; R_o = 20\\text{ k}\\Omega$",
        "$R_i \\approx 20.5\\text{ k}\\Omega,\\; R_o = 10\\text{ k}\\Omega$"
      ],
      answer: 2,
      explanation: "差模输入电阻为左右对称两半电路串联：$R_i = 2[r_{be} + (1 + \\beta)R_w/2] = 2 \\times (5.18 + 5.05) \\approx 20.5\\text{ k}\\Omega$；双端输出电阻为两管集电极电阻串联：$R_o = 2R_c = 20\\text{ k}\\Omega$。",
      keyFormula: "$R_i = 2\\left[r_{be} + (1 + \\beta)\\frac{R_w}{2}\\right],\\quad R_o = 2R_c$"
    },
    {
      id: "s3-q15",
      chapter: 3,
      sourceId: "c3-p3-5",
      sourceLabel: "习题 3.5 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 3,
      stem: "关于图 P3.5 中调零电位器 $R_w$、尾电阻 $R_e$ 以及输出方式对电路性能的影响，下列说法正确的有（ ）。",
      images: ["assets/circuits/p3_5.png"],
      imageCaption: "图 P3.5 长尾式差分放大电路",
      options: [
        "$R_w$ 滑动端对差模信号处于交流地电位，使每侧发射极引入 $R_w/2$ 的差模交流负反馈",
        "若将 $R_w$ 短路（$R_w = 0$），电路的差模增益 $|A_d|$ 将明显增大，同时差模输入电阻 $R_i$ 减小",
        "$R_e$ 对纯差模信号无影响，但对共模信号产生强直流与交流负反馈，从而有效抑制零点漂移",
        "若改为仅从 $T_1$ 集电极对地单端输出，差模增益幅值 $|A_d|$ 仍保持约 $98$ 不变"
      ],
      answer: [0, 1, 2],
      explanation: "A、C 准确描述了长尾差放中 $R_w$ 与 $R_e$ 的差/共模分工；短路 $R_w$ 后分母中的 $(1+\\beta)R_w/2 = 5.05\\text{ k}\\Omega$ 消失，$|A_d|$ 增至约 $193$、$R_i$ 降至约 $10.4\\text{ k}\\Omega$（B 正确）；改为单端输出后差模增益减半至约 $49$（D 错误）。",
      keyFormula: "$|A_{d(\\text{单端})}| = \\frac{1}{2}|A_{d(\\text{双端})}|$"
    },

    // --- c3-p3-9 (5 题) ---
    {
      id: "s3-q16",
      chapter: 3,
      sourceId: "c3-p3-9",
      sourceLabel: "习题 3.9 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 2,
      stem: "图 P3.9 所示 $\\pm 12\\text{ V}$ 双电源供电甲乙类互补输出级放大电路中，已知总电压放大倍数 $A_u = -100$，输入 $u_I$ 为正弦波，输出管 $T_2$、$T_3$ 的饱和压降 $|U_{CES}| = 1\\text{ V}$。求在不失真情况下允许输入正弦波电压的最大有效值 $U_{i\\max}$（单位：$\\text{mV}$，保留一位小数）。",
      images: ["assets/circuits/p3_9.png"],
      imageCaption: "图 P3.9 甲乙类 OCL 互补输出级放大电路",
      answer: {
        display: "77.8 mV",
        unit: "mV",
        numValue: 77.8,
        tolerance: 0.5,
        aliases: ["77.8", "77.8mV", "77.78", "77.78mV", "78"]
      },
      explanation: "双电源 OCL 互补输出级的最大不失真输出振幅为 $V_{CC} - |U_{CES}| = 12 - 1 = 11\\text{ V}$，对应的最大不失真输出有效值 $U_{om} = \\frac{11}{\\sqrt{2}} \\approx 7.78\\text{ V}$。再除以电压放大倍数幅值 $|A_u| = 100$，得最大不失真输入有效值 $U_{i\\max} = \\frac{7.78\\text{ V}}{100} \\approx 77.8\\text{ mV}$。",
      keyFormula: "$U_{om} = \\frac{V_{CC} - |U_{CES}|}{\\sqrt{2}},\\quad U_{i\\max} = \\frac{U_{om}}{|A_u|}$"
    },
    {
      id: "s3-q17",
      chapter: 3,
      sourceId: "c3-p3-9",
      sourceLabel: "习题 3.9 · 故障诊断",
      isHomeworkCore: false,
      variantTag: "故障诊断",
      type: "single",
      difficulty: 3,
      stem: "在图 P3.9 电路中，已知电源 $\\pm V_{CC} = \\pm 12\\text{ V}$、$|U_{CES}| = 1\\text{ V}$，输入正弦波有效值 $U_i = 10\\text{ mV}$。若此时电阻 $R_3$ 发生**开路**故障，则电路状态与输出端电压 $U_O$ 变为（ ）。",
      images: ["assets/circuits/p3_9.png"],
      imageCaption: "图 P3.9 电阻 $R_3$ 开路故障分析",
      options: [
        "$T_2$、$T_3$ 均截止，输出端电位恒为 $0\\text{ V}$",
        "$T_2$ 截止，$T_1$ 与 $T_3$ 组成复合管使 $T_3$ 深度饱和，输出为直流电压 $U_O = -11\\text{ V}$（交流输出为零）",
        "$T_2$ 截止、$T_3$ 正常放大，输出为仅保留负半周的半波整流波形（有效值约 $0.707\\text{ V}$）",
        "$T_2$ 深度饱和、$T_3$ 截止，输出为直流电压 $U_O = +11\\text{ V}$"
      ],
      answer: 1,
      explanation: "当 $R_3$ 开路时，$T_2$ 基极失去来自 $+V_{CC}$ 的正偏通路（二极管 $D_1$ 只能向下导通，无法向 $T_2$ 基极供电），故 $T_2$ 截止；与此同时，$T_1$ 仍经 $R_2$ 获得静态偏流，其集电极直接从 PNP 管 $T_3$ 基极抽取电流，$T_1$ 与 $T_3$ 组成等效 $\\beta$ 极大的复合管，将 $T_3$ 推入深度饱和区，输出端被拉至直流电位 $U_O = -V_{CC} + |U_{CES}| = -12 + 1 = -11\\text{ V}$，无交流信号输出。",
      keyFormula: "$U_O = -V_{CC} + |U_{CES}|$"
    },
    {
      id: "s3-q18",
      chapter: 3,
      sourceId: "c3-p3-9",
      sourceLabel: "习题 3.9 · 故障诊断",
      isHomeworkCore: false,
      variantTag: "故障诊断",
      type: "single",
      difficulty: 3,
      stem: "在图 P3.9 电路中（$\\pm V_{CC} = \\pm 12\\text{ V}$，$|U_{CES}| = 1\\text{ V}$，硅管导通压降 $U_{BE} \\approx 0.7\\text{ V}$），输入 $U_i = 10\\text{ mV}$ 时若电阻 $R_3$ 发生**短路**故障，则输出端电压 $U_O$ 将变为（ ）。",
      images: ["assets/circuits/p3_9.png"],
      imageCaption: "图 P3.9 电阻 $R_3$ 短路故障分析",
      options: [
        "输出交流电压仍为 $U_o = 1\\text{ V}$，但出现明显交越失真",
        "输出端被拉至负向饱和直流电压 $U_O = -11\\text{ V}$",
        "$T_2$ 基极直连 $+V_{CC}$ 而被直流钳死，输出端变为正向直流电压 $U_O \\approx +11.3\\text{ V}$（且 $D_1$、$D_2$、$T_1$ 支路过流易损）",
        "放大倍数翻倍，输出交流有效值增至 $U_o = 2\\text{ V}$"
      ],
      answer: 2,
      explanation: "当 $R_3$ 短路时，$T_2$ 基极直接连到 $+12\\text{ V}$ 电源，交流电位恒为零且集电极同接 $+12\\text{ V}$，导致 $T_2$ 强导通并将输出端直流电位钳位在 $U_O = +V_{CC} - U_{BE2} \\approx 12 - 0.7 = +11.3\\text{ V}$（无交流输出）；同时 $D_1$、$D_2$、$T_1$ 支路失去 $R_3$ 限流，极易过流烧毁元件。",
      keyFormula: "$U_O = +V_{CC} - U_{BE2}$"
    },
    {
      id: "s3-q19",
      chapter: 3,
      sourceId: "c3-p3-9",
      sourceLabel: "习题 3.9 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 1,
      stem: "判断：在图 P3.9 所示电路中，串联在 $T_2$ 与 $T_3$ 两管基极之间的两只二极管 $D_1$、$D_2$ 用来建立合适的静态偏置电压（约 $2U_D \\approx 1.4\\text{ V}$），使输出级工作在甲乙类状态，从而消除乙类互补输出级的交越失真。",
      images: ["assets/circuits/p3_9.png"],
      imageCaption: "图 P3.9 二极管 $D_1$、$D_2$ 偏置作用",
      answer: true,
      explanation: "正确。$D_1$、$D_2$ 在静态电流流过时产生约 $1.4\\text{ V}$ 的正向压降，恰好补偿 $T_2$（NPN）和 $T_3$（PNP）两个发射结的开启电压，使两管静态时均处于微导通状态（甲乙类），有效克服了乙类互补功放在输入过零附近的交越失真，同时二极管正向压降具有负温度系数，还能在一定程度上抑制温度漂移。",
      keyFormula: "$U_{B2} - U_{B3} = U_{D1} + U_{D2} \\approx U_{BE2(\\text{on})} + |U_{BE3(\\text{on})}|$"
    },
    {
      id: "s3-q20",
      chapter: 3,
      sourceId: "c3-p3-9",
      sourceLabel: "习题 3.9 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 2,
      stem: "关于图 P3.9 所示甲乙类 OCL 互补输出级放大电路（$\\pm V_{CC} = \\pm 12\\text{ V}$，$A_u = -100$，$|U_{CES}| = 1\\text{ V}$），下列说法正确的有（ ）。",
      images: ["assets/circuits/p3_9.png"],
      imageCaption: "图 P3.9 甲乙类 OCL 互补输出级综合分析",
      options: [
        "电路正常工作且输入正弦波 $U_i = 10\\text{ mV}$（有效值）时，无失真输出电压有效值 $U_o = 1\\text{ V}$，且输出与输入反相",
        "输出级最大不失真输出电压有效值 $U_{om} = \\frac{12 - 1}{\\sqrt{2}} \\approx 7.78\\text{ V}$，对应峰值为 $11\\text{ V}$",
        "因为最大不失真输出峰值为 $11\\text{ V}$、$|A_u| = 100$，所以最大不失真输入电压有效值 $U_{i\\max} = 110\\text{ mV}$",
        "$T_2$、$T_3$ 组成互补射极跟随器，输入电压 $u_I$ 的负半周使 $T_1$ 集电极电位上升，经 $T_2$ 导通向负载 $R_L$ 输出正半周电压"
      ],
      answer: [0, 1, 3],
      explanation: "A 正确，$10\\text{ mV} < U_{i\\max} = 77.8\\text{ mV}$，输出无失真，$U_o = 100 \\times 10\\text{ mV} = 1\\text{ V}$，且由 $T_1$ 共射级倒相；B 正确，$U_{oM} = 11\\text{ V}$，$U_{om} = 11 / \\sqrt{2} \\approx 7.78\\text{ V}$；C 错误，$110\\text{ mV}$ 是最大不失真输入电压峰值而非有效值，有效值应为 $77.8\\text{ mV}$；D 正确，$T_1$ 反相推动，当 $u_I$ 负半周时 $T_1$ 集电极电位升高，驱动 $T_2$ 导通输出正半周。",
      keyFormula: "$U_{om} = \\frac{V_{CC} - |U_{CES}|}{\\sqrt{2}},\\quad U_o = |A_u| U_i$"
    },

    /* ===================== 第 4 章拓展题（10 题：s4-q01 .. s4-q10） ===================== */
    // --- c4-t2 (5 题) ---
    {
      id: "s4-q01",
      chapter: 4,
      sourceId: "c4-t2",
      sourceLabel: "自测题 二 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 2,
      stem: "图 T4.2 共射放大电路中，$V_{CC} = 12\\text{ V}$，$R_b = 500\\text{ k}\\Omega$，$R_c = 5\\text{ k}\\Omega$，$R_s = 1\\text{ k}\\Omega$，$U_{BEQ} = 0.7\\text{ V}$，$\\beta_0 = 80$，$r_{bb'} = 100\\ \\Omega$。估算中频源电压放大倍数 $\\dot{A}_{usm} = \\dot{U}_o / \\dot{U}_s$（保留整数，注意负号）。",
      images: ["assets/circuits/t4_2.png"],
      imageCaption: "图 T4.2 单管共射电路频率响应分析",
      answer: {
        display: "-178",
        unit: "",
        numValue: -178,
        tolerance: 3,
        aliases: ["-178", "-177.5", "-177.8", "-177"]
      },
      explanation: "$I_{BQ} = (12 - 0.7)/500\\text{ k}\\Omega = 22.6\\ \\mu\\text{A}$，$I_{EQ} = 81 \\times 22.6\\ \\mu\\text{A} \\approx 1.83\\text{ mA}$，$r_{be} = 100 + 81 \\times 26 / 1.83 \\approx 1.25\\text{ k}\\Omega$，$R_i = R_b \\parallel r_{be} \\approx 1.25\\text{ k}\\Omega$。中频源电压增益 $\\dot{A}_{usm} = -\\frac{R_i}{R_s + R_i} \\cdot \\frac{\\beta_0 R_c}{r_{be}} = -\\frac{1.25}{2.25} \\times \\frac{80 \\times 5}{1.25} \\approx -178$。",
      keyFormula: "$\\dot{A}_{usm} = -\\frac{R_i}{R_s + R_i} \\cdot \\frac{\\beta_0 R_c}{r_{be}}$"
    },
    {
      id: "s4-q02",
      chapter: 4,
      sourceId: "c4-t2",
      sourceLabel: "自测题 二 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 1,
      stem: "在图 T4.2 共射放大电路中，已知中频源电压放大倍数 $\\dot{A}_{usm} \\approx -178$，求其中频增益的分贝值 $20\\lg|\\dot{A}_{usm}|$（单位：$\\text{dB}$，保留整数或一位小数）。",
      images: ["assets/circuits/t4_2.png"],
      imageCaption: "图 T4.2 单管共射放大电路",
      answer: {
        display: "45 dB",
        unit: "dB",
        numValue: 45,
        tolerance: 0.4,
        aliases: ["45", "45.0", "45dB", "45.0dB"]
      },
      explanation: "中频源电压增益分贝值为 $20\\lg|\\dot{A}_{usm}| = 20\\lg(178) \\approx 20 \\times 2.2504 \\approx 45.0\\text{ dB}$。",
      keyFormula: "$20\\lg|\\dot{A}_{usm}|$"
    },
    {
      id: "s4-q03",
      chapter: 4,
      sourceId: "c4-t2",
      sourceLabel: "自测题 二 · 大题改单选",
      isHomeworkCore: false,
      variantTag: "大题改单选",
      type: "single",
      difficulty: 3,
      stem: "在图 T4.2 电路中，已知 $C_\\mu = 4\\text{ pF}$，$f_T = 50\\text{ MHz}$，$R_c = 5\\text{ k}\\Omega$，$g_m \\approx 69\\text{ mS}$。则基射结电容 $C_\\pi$ 和折合到输入端的密勒等效电容 $C'_\\pi$ 分别最接近（ ）。",
      images: ["assets/circuits/t4_2.png"],
      imageCaption: "图 T4.2 高频混合 $\\pi$ 模型参数估算",
      options: [
        "$C_\\pi \\approx 214\\text{ pF},\\; C'_\\pi \\approx 218\\text{ pF}$",
        "$C_\\pi \\approx 214\\text{ pF},\\; C'_\\pi \\approx 1602\\text{ pF}$",
        "$C_\\pi \\approx 69\\text{ pF},\\; C'_\\pi \\approx 1457\\text{ pF}$",
        "$C_\\pi \\approx 1602\\text{ pF},\\; C'_\\pi \\approx 214\\text{ pF}$"
      ],
      answer: 1,
      explanation: "由 $f_T \\approx \\frac{g_m}{2\\pi(C_\\pi + C_\\mu)}$ 得 $C_\\pi = \\frac{g_m}{2\\pi f_T} - C_\\mu \\approx 214 \\sim 217\\text{ pF}$；计入共射密勒倍增效应，$C'_\\pi = C_\\pi + (1 + g_m R_c)C_\\mu \\approx 214 + (1 + 69 \\times 5) \\times 4 \\approx 1602\\text{ pF}$。",
      keyFormula: "$C_\\pi = \\frac{g_m}{2\\pi f_T} - C_\\mu,\\quad C'_\\pi = C_\\pi + (1 + g_m R_c)C_\\mu$"
    },
    {
      id: "s4-q04",
      chapter: 4,
      sourceId: "c4-t2",
      sourceLabel: "自测题 二 · 大题改填空",
      isHomeworkCore: false,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 2,
      stem: "在图 T4.2 电路中，已知 $R_s = 1\\text{ k}\\Omega$，$R_i \\approx 1.25\\text{ k}\\Omega$，输入耦合电容 $C = 5\\ \\mu\\text{F}$。求电路的下限截止频率 $f_L$（单位：$\\text{Hz}$，保留整数或一位小数）。",
      images: ["assets/circuits/t4_2.png"],
      imageCaption: "图 T4.2 低频下限截止频率计算",
      answer: {
        display: "14.2 Hz（约 14 Hz）",
        unit: "Hz",
        numValue: 14.15,
        tolerance: 0.5,
        aliases: ["14", "14.1", "14.2", "14.15", "14Hz", "14.2Hz"]
      },
      explanation: "图 T4.2 输出端直接耦合（无输出耦合电容），低频段仅有电容 $C$ 决定下限频率：$f_L = \\frac{1}{2\\pi(R_s + R_i)C} = \\frac{1}{2\\pi \\times 2.25\\times 10^3 \\times 5\\times 10^{-6}} \\approx 14.15\\text{ Hz} \\approx 14\\text{ Hz}$。",
      keyFormula: "$f_L = \\frac{1}{2\\pi (R_s + R_i) C}$"
    },
    {
      id: "s4-q05",
      chapter: 4,
      sourceId: "c4-t2",
      sourceLabel: "自测题 二 · 大题改单选",
      isHomeworkCore: false,
      variantTag: "大题改单选",
      type: "single",
      difficulty: 3,
      stem: "在图 T4.2 电路中（$r_{b'e} \\approx 1.15\\text{ k}\\Omega$，$r_{bb'} = 100\\ \\Omega$，$R_b = 500\\text{ k}\\Omega$，$R_s = 1\\text{ k}\\Omega$，$C'_\\pi \\approx 1602\\text{ pF}$），电路的上限截止频率 $f_H$ 约为（ ）。",
      images: ["assets/circuits/t4_2.png"],
      imageCaption: "图 T4.2 高频上限截止频率计算",
      options: [
        "$175\\text{ kHz}$",
        "$50\\text{ MHz}$",
        "$1.3\\text{ MHz}$",
        "$89\\text{ kHz}$"
      ],
      answer: 0,
      explanation: "高频等效电阻 $R' = r_{b'e} \\parallel (r_{bb'} + R_b \\parallel R_s) \\approx 1.15\\text{ k}\\Omega \\parallel (0.1 + 1)\\text{ k}\\Omega \\approx 562\\ \\Omega$，因此上限截止频率 $f_H = \\frac{1}{2\\pi R' C'_\\pi} \\approx \\frac{1}{2\\pi \\times 562 \\times 1602\\times 10^{-12}} \\approx 176.8\\text{ kHz}$（教材 p.514 取整约为 $175\\text{ kHz}$；注：若按 $g_m = I_{EQ}/U_T \\approx 69.2\\text{ mS}$ 得 $C'_\\pi \\approx 1602\\text{ pF}$，按 $\\beta_0/r_{b'e} \\approx 69.5\\text{ mS}$ 结果极为接近）。",
      keyFormula: "$f_H = \\frac{1}{2\\pi [r_{b'e} \\parallel (r_{bb'} + R_b \\parallel R_s)] C'_\\pi}$"
    },

    // --- c4-p4-1 (5 题) ---
    {
      id: "s4-q06",
      chapter: 4,
      sourceId: "c4-p4-1",
      sourceLabel: "习题 4.1 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "在图 P4.1 所示阻容耦合共射放大电路中，当电路空载（虚线所示负载电阻 $R_L$ 未接入）时，其下限截止频率 $f_L$ 的正确表达式为（ ）。",
      images: ["assets/circuits/p4_1.png"],
      imageCaption: "图 P4.1 阻容耦合共射放大电路",
      options: [
        "$f_L = \\frac{1}{2\\pi (R_s + R_i) C_1}$",
        "$f_L = \\frac{1}{2\\pi R_c C_2}$",
        "$f_L = \\frac{1}{2\\pi (R_s + R_i) C_1} + \\frac{1}{2\\pi R_c C_2}$",
        "$f_L = \\frac{1}{2\\pi R_i (C_1 + C_2)}$"
      ],
      answer: 0,
      explanation: "空载时输出端开路，输出耦合电容 $C_2$ 所在支路无电流，不构成高通时间常数，因此 $C_2$ 对空载下限频率无影响，仅由输入回路决定：$f_L = \\frac{1}{2\\pi(R_s + R_i)C_1}$（其中 $R_i = R_b \\parallel r_{be}$）。",
      keyFormula: "$\\text{空载时 } C_2\\text{ 无电流} \\Rightarrow f_L = \\frac{1}{2\\pi(R_s + R_i)C_1}$"
    },
    {
      id: "s4-q07",
      chapter: 4,
      sourceId: "c4-p4-1",
      sourceLabel: "习题 4.1 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "在图 P4.1 空载共射放大电路中，若适当减小基极电阻 $R_b$（仍使晶体管工作在放大区），则电路的下限频率 $f_L$ 和上限频率 $f_H$ 将分别如何变化？（ ）",
      images: ["assets/circuits/p4_1.png"],
      imageCaption: "图 P4.1 减小 $R_b$ 对频率响应的影响",
      options: [
        "$f_L$ 减小，$f_H$ 增大",
        "$f_L$ 增大，$f_H$ 减小",
        "$f_L$ 增大，$f_H$ 增大",
        "$f_L$ 减小，$f_H$ 减小"
      ],
      answer: 1,
      explanation: "$R_b$ 减小使静态电流 $I_{EQ}$ 增大，一方面 $r_{be} \\downarrow \\Rightarrow R_i \\downarrow \\Rightarrow f_L = \\frac{1}{2\\pi(R_s + R_i)C_1}$ 增大；另一方面 $g_m \\propto I_{EQ}$ 增大，导致 $C_\\pi$ 与密勒电容 $C'_\\pi = C_\\pi + (1 + g_m R_c)C_\\mu$ 显著增大，使上限频率 $f_H$ 减小。",
      keyFormula: "$R_b \\downarrow \\Rightarrow I_{EQ} \\uparrow \\Rightarrow r_{be}\\downarrow (f_L\\uparrow),\\; g_m\\uparrow, C'_\\pi\\uparrow (f_H\\downarrow)$"
    },
    {
      id: "s4-q08",
      chapter: 4,
      sourceId: "c4-p4-1",
      sourceLabel: "习题 4.1 · 原题重现",
      isHomeworkCore: false,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "将图 P4.1 所示电路由空载改为在输出端接上负载电阻 $R_L$ 后，电路的下限频率 $f_L$ 和上限频率 $f_H$ 将分别如何变化？（ ）",
      images: ["assets/circuits/p4_1.png"],
      imageCaption: "图 P4.1 接入负载 $R_L$ 对频率响应的影响",
      options: [
        "$f_L$ 减小，$f_H$ 减小",
        "$f_L$ 增大，$f_H$ 减小",
        "$f_L$ 减小，$f_H$ 增大",
        "$f_L$ 增大，$f_H$ 增大"
      ],
      answer: 3,
      explanation: "接上 $R_L$ 后：① 输出耦合电容 $C_2$ 回路闭合，引入第二个低频极点 $f_{L2} = \\frac{1}{2\\pi(R_c + R_L)C_2}$，使总下限频率 $f_L$ 增大；② 交流等效负载由 $R_c$ 减小为 $R'_L = R_c \\parallel R_L$，密勒电容 $(1 + g_m R'_L)C_\\mu$ 减小，使上限频率 $f_H$ 增大。",
      keyFormula: "$\\text{接 } R_L \\Rightarrow C_2\\text{ 生效}(f_L\\uparrow),\\; R'_L\\downarrow \\Rightarrow C'_\\pi\\downarrow (f_H\\uparrow)$"
    },
    {
      id: "s4-q09",
      chapter: 4,
      sourceId: "c4-p4-1",
      sourceLabel: "习题 4.1 · 概念辨析",
      isHomeworkCore: false,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 2,
      stem: "判断：在图 P4.1 所示空载共射电路中，若信号源改用理想电压源（即 $R_s = 0$），则电路的下限截止频率 $f_L$ 减小、上限截止频率 $f_H$ 增大，高、低频特性均得到改善。",
      images: ["assets/circuits/p4_1.png"],
      imageCaption: "图 P4.1 信号源内阻 $R_s = 0$ 的影响",
      answer: false,
      explanation: "错误。当 $R_s = 0$ 时，高频等效电阻 $R'$ 减小为 $r_{b'e} \\parallel r_{bb'}$，确实使上限频率 $f_H$ 增大（高频变宽）；但低频下限频率变为 $f_L = \\frac{1}{2\\pi R_i C_1} > \\frac{1}{2\\pi(R_s + R_i)C_1}$，即 $f_L$ 反而增大（低频特性变差）。",
      keyFormula: "$R_s = 0 \\Rightarrow f_L \\uparrow,\\; f_H \\uparrow$"
    },
    {
      id: "s4-q10",
      chapter: 4,
      sourceId: "c4-p4-1",
      sourceLabel: "习题 4.1 · 多选综合",
      isHomeworkCore: false,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 2,
      stem: "为提高图 P4.1 所示阻容耦合共射放大电路的上限截止频率 $f_H$（展宽高频通频带），下列措施有效的有（ ）。",
      images: ["assets/circuits/p4_1.png"],
      imageCaption: "图 P4.1 展宽高频响应的措施",
      options: [
        "减小信号源内阻 $R_s$",
        "增大耦合电容 $C_1$ 和 $C_2$ 的电容量",
        "更换特征频率 $f_T$ 更高、集电结电容 $C_\\mu$ 更小的晶体管",
        "接上负载电阻 $R_L$ 或适当减小集电极电阻 $R_c$（牺牲部分中频增益换取带宽）"
      ],
      answer: [0, 2, 3],
      explanation: "由 $f_H = \\frac{1}{2\\pi [r_{b'e} \\parallel (r_{bb'} + R_b \\parallel R_s)][C_\\pi + (1 + g_m R'_L)C_\\mu]}$ 可知：减小 $R_s$ 可降低高频电阻 $R'$（A 有效）；减小 $R'_L$ 可降低密勒倍增系数（D 有效）；选用高 $f_T$、低 $C_\\mu$ 管子可直接减小 $C_\\pi$ 和 $C_\\mu$（C 有效）；增大 $C_1, C_2$ 仅能降低下限频率 $f_L$，对 $f_H$ 无影响（B 无效）。",
      keyFormula: "$f_H \\uparrow \\Leftarrow R' \\downarrow \\text{ 或 } C'_\\pi \\downarrow$"
    }
  ]);
})();
