(function () {
  window.ANALOG_DATA = window.ANALOG_DATA || {};
  window.ANALOG_DATA.questions = (window.ANALOG_DATA.questions || []).concat([
    // =========================================================================
    // c5-p5-1 习题 5.1：开环/闭环、负反馈本质、直流与交流负反馈作用（6题）
    // =========================================================================
    {
      id: "c5-q01",
      chapter: 5,
      sourceId: "c5-p5-1",
      sourceLabel: "习题 5.1(1) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 1,
      stem: "放大电路的“开环”与“闭环”最本质的区别在于：",
      images: [],
      options: [
        "是否存在从输出端回到输入端的反馈通路",
        "是否接入负载电阻 $R_L$",
        "输入端是否采用直接耦合方式",
        "电路是否包含集成运算放大器"
      ],
      answer: 0,
      explanation: "开环是指放大电路中不存在反馈通路（信号仅单向从输入传向输出）；闭环是指电路中存在从输出端返回输入端的反馈通路，形成闭合环路。是否接负载或采用何种器件均不是开环与闭环的判据。",
      keyFormula: "$\\text{闭环} \\iff \\text{存在反馈通路}\\;(\\dot{F} \\neq 0)$"
    },
    {
      id: "c5-q02",
      chapter: 5,
      sourceId: "c5-p5-1",
      sourceLabel: "习题 5.1(2) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 1,
      stem: "在放大电路输入量 $\\dot{X}_i$ 保持不变的条件下，若引入反馈后使放大电路的某物理量减小，则可判定该反馈为负反馈。这里的物理量是指：",
      images: [],
      options: [
        "输入电阻 $R_i$",
        "输出电阻 $R_o$",
        "通频带宽度 $f_{bw}$",
        "净输入量 $\\dot{X}_d$"
      ],
      answer: 3,
      explanation: "负反馈的定义是：反馈信号削弱了输入信号的作用，即在输入量 $\\dot{X}_i$ 不变时，净输入量 $\\dot{X}_d = \\dot{X}_i - \\dot{X}_f$ 的幅值减小（$|\\dot{X}_d| < |\\dot{X}_i|$）。注意：输入、输出电阻随组态不同可能增大也可能减小，通频带在引入交流负反馈后会展宽而非减小。",
      keyFormula: "$|\\dot{X}_d| = |\\dot{X}_i - \\dot{X}_f| < |\\dot{X}_i| \\Rightarrow \\text{负反馈}$"
    },
    {
      id: "c5-q03",
      chapter: 5,
      sourceId: "c5-p5-1",
      sourceLabel: "习题 5.1(3)(4) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 1,
      stem: "关于直流负反馈与交流负反馈的判别依据，下列说法正确的是：",
      images: [],
      options: [
        "只能反馈直流电源波动的叫直流负反馈，只能反馈正弦信号的叫交流负反馈",
        "由电阻构成的都是直流负反馈，由电容构成的都是交流负反馈",
        "存在于直流通路中的负反馈为直流负反馈，存在于交流通路中的负反馈为交流负反馈",
        "直接耦合电路只有直流负反馈，阻容耦合电路只有交流负反馈"
      ],
      answer: 2,
      explanation: "判断交、直流反馈应分别画出直流通路（电容开路、电感短路）与交流通路（大容量电容短路、直流电源接地）。存在于直流通路中的反馈为直流反馈，存在于交流通路中的反馈为交流反馈；直接耦合电路中纯电阻反馈通路往往同时存在交、直流反馈。",
      keyFormula: "$\\text{直流通路（}C\\text{开路）}\\to\\text{直流反馈}；\\quad \\text{交流通路（}C\\text{短路）}\\to\\text{交流反馈}$"
    },
    {
      id: "c5-q04",
      chapter: 5,
      sourceId: "c5-p5-1",
      sourceLabel: "习题 5.1(5) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "multi",
      difficulty: 1,
      stem: "在放大电路中引入**直流负反馈**的主要作用有：",
      images: [],
      options: [
        "稳定静态工作点 $Q$",
        "抑制温度漂移（直流零点漂移）",
        "展宽放大电路的通频带",
        "改变交流输入电阻和输出电阻"
      ],
      answer: [0, 1],
      explanation: "直流负反馈作用于静态（直流通路），用于稳定静态工作点 $Q$ 和抑制温度漂移；而展宽通频带、稳定交流放大倍数、改变交流输入/输出电阻、减小非线性失真均是交流负反馈的作用。",
      keyFormula: "$\\text{直流负反馈} \\to \\text{稳 }Q\\text{ 点、抑温漂}$"
    },
    {
      id: "c5-q05",
      chapter: 5,
      sourceId: "c5-p5-1",
      sourceLabel: "习题 5.1(5) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "multi",
      difficulty: 2,
      stem: "在放大电路中引入**交流负反馈**可以改善放大电路的哪些动态性能？",
      images: [],
      options: [
        "提高交流放大倍数的稳定性",
        "按需改变交流输入电阻与输出电阻",
        "展宽通频带（使 $f_{Lf}$ 降低、$f_{Hf}$ 升高）",
        "减小反馈环内产生的非线性失真与噪声"
      ],
      answer: [0, 1, 2, 3],
      explanation: "交流负反馈以牺牲放大倍数为代价，全面改善动态性能：增益稳定性提高 $(1+AF)$ 倍、按组态改变 $R_{if}$ 和 $R_{of}$、通频带展宽（$f_{Lf}=\\frac{f_L}{1+A_m F}$，$f_{Hf}=(1+A_m F)f_H$）、抑制环内非线性失真与内部噪声。",
      keyFormula: "$\\frac{\\Delta A_f}{A_f} = \\frac{1}{1+AF}\\frac{\\Delta A}{A},\\quad f_{Hf}=(1+A_m F)f_H$"
    },
    {
      id: "c5-q06",
      chapter: 5,
      sourceId: "c5-p5-1",
      sourceLabel: "习题 5.1 · 概念辨析",
      isHomeworkCore: true,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 2,
      stem: "某共射放大电路在发射极接入电阻 $R_e$ 并在 $R_e$ 两端并联大容量旁路电容 $C_e$，则该电路同时引入了直流负反馈和交流负反馈，既能稳定 $Q$ 点又能展宽通频带。",
      images: [],
      answer: false,
      explanation: "错误！由于大容量旁路电容 $C_e$ 对交流信号相当于短路，发射极交流电位接地，交流通路中不存在经 $R_e$ 的反馈。因此该电路**仅引入直流负反馈**（稳定静态工作点 $Q$），无交流负反馈，不能展宽通频带或稳定交流放大倍数。",
      keyFormula: "$C_e\\text{ 旁路 }R_e \\Rightarrow \\text{仅直流负反馈，无交流负反馈}$"
    },

    // =========================================================================
    // c5-p5-2 习题 5.2：四种负反馈组态与性能改善映射（6题）
    // =========================================================================
    {
      id: "c5-q07",
      chapter: 5,
      sourceId: "c5-p5-2",
      sourceLabel: "习题 5.2(1)(6) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 1,
      stem: "为使放大电路在负载变化时**稳定输出电压**，同时**减小输出电阻**，应引入哪种交流负反馈？",
      images: [],
      options: [
        "电压负反馈",
        "电流负反馈",
        "串联负反馈",
        "并联负反馈"
      ],
      answer: 0,
      explanation: "输出端的反馈取样方式决定输出特性：电压负反馈取样输出电压 $\\dot{U}_o$，能稳定输出电压并使输出电阻减小为开环时的 $\\frac{1}{1+AF}$（更接近理想恒压源）。",
      keyFormula: "$R_{of} = \\frac{R_o}{1+A_u F_u}\\;(\\text{电压负反馈，稳 }U_o)$"
    },
    {
      id: "c5-q08",
      chapter: 5,
      sourceId: "c5-p5-2",
      sourceLabel: "习题 5.2(2)(5) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 1,
      stem: "为使放大电路**稳定输出电流**（负载变化时电流基本不变）并**增大输出电阻**，应引入：",
      images: [],
      options: [
        "电压负反馈",
        "电流负反馈",
        "串联负反馈",
        "并联负反馈"
      ],
      answer: 1,
      explanation: "电流负反馈取样输出电流 $\\dot{I}_o$，能够稳定负载电流并使输出电阻增大 $(1+AF)$ 倍，使放大电路输出端更接近理想恒流源。",
      keyFormula: "$R_{of} = (1+AF)R_o\\;(\\text{电流负反馈，稳 }I_o)$"
    },
    {
      id: "c5-q09",
      chapter: 5,
      sourceId: "c5-p5-2",
      sourceLabel: "习题 5.2(3)(4) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 1,
      stem: "欲**增大**放大电路的输入电阻应引入（①），欲**减小**输入电阻应引入（②）。①、②依次为：",
      images: [],
      options: [
        "①并联负反馈，②串联负反馈",
        "①电压负反馈，②电流负反馈",
        "①串联负反馈，②并联负反馈",
        "①电流负反馈，②电压负反馈"
      ],
      answer: 2,
      explanation: "输入端的反馈比较方式决定输入电阻：串联负反馈以电压形式串联比较（$\\dot{U}_d=\\dot{U}_i-\\dot{U}_f$），显著增大输入电阻；并联负反馈以电流形式并联比较（$\\dot{I}_d=\\dot{I}_i-\\dot{I}_f$），显著减小输入电阻。",
      keyFormula: "$\\text{串联}: R_{if}=(1+AF)R_i;\\quad \\text{并联}: R_{if}=\\frac{R_i}{1+AF}$"
    },
    {
      id: "c5-q10",
      chapter: 5,
      sourceId: "c5-p5-2",
      sourceLabel: "习题 5.2 · 概念辨析",
      isHomeworkCore: true,
      variantTag: "概念辨析",
      type: "multi",
      difficulty: 2,
      stem: "某传感信号源内阻较大，希望放大电路尽量少向信号源索取电流，且当负载 $R_L$ 在一定范围内波动时保持输出电压基本不变。该放大电路应同时具备的交流负反馈特征有：",
      images: [],
      options: [
        "串联负反馈（提高输入电阻，减小向信号源索取的电流）",
        "并联负反馈（降低输入电阻）",
        "电压负反馈（稳定输出电压，降低输出电阻）",
        "电流负反馈（提高输出电阻）"
      ],
      answer: [0, 2],
      explanation: "少向信号源索取电流要求增大输入电阻 $\\Rightarrow$ 引入**串联负反馈**；负载变化时稳定输出电压要求减小输出电阻 $\\Rightarrow$ 引入**电压负反馈**。两者组合即为电压串联负反馈。",
      keyFormula: "$\\text{高 }R_{if} + \\text{低 }R_{of} \\iff \\text{电压串联负反馈}$"
    },
    {
      id: "c5-q11",
      chapter: 5,
      sourceId: "c5-p5-2",
      sourceLabel: "习题 5.2 · 概念辨析",
      isHomeworkCore: true,
      variantTag: "概念辨析",
      type: "single",
      difficulty: 2,
      stem: "已知某放大电路开环输入电阻 $R_i = 2\\text{ k}\\Omega$、开环输出电阻 $R_o = 1\\text{ k}\\Omega$，引入深度为 $1+AF = 50$ 的**电流并联**交流负反馈后，其闭环输入电阻 $R_{if}$ 和闭环输出电阻 $R_{of}$ 的近似值分别为：",
      images: [],
      options: [
        "$R_{if} \\approx 100\\text{ k}\\Omega$，$R_{of} \\approx 20\\ \\Omega$",
        "$R_{if} \\approx 100\\text{ k}\\Omega$，$R_{of} \\approx 50\\text{ k}\\Omega$",
        "$R_{if} \\approx 40\\ \\Omega$，$R_{of} \\approx 50\\text{ k}\\Omega$",
        "$R_{if} \\approx 40\\ \\Omega$，$R_{of} \\approx 20\\ \\Omega$"
      ],
      answer: 2,
      explanation: "电流并联负反馈中：并联使输入电阻减小，$R_{if} \\approx \\frac{R_i}{1+AF} = \\frac{2000}{50} = 40\\ \\Omega$；电流使输出电阻增大，$R_{of} \\approx (1+AF)R_o = 50 \\times 1\\text{ k}\\Omega = 50\\text{ k}\\Omega$。",
      keyFormula: "$R_{if} = \\frac{R_i}{1+AF},\\quad R_{of} = (1+AF)R_o$"
    },
    {
      id: "c5-q12",
      chapter: 5,
      sourceId: "c5-p5-2",
      sourceLabel: "习题 5.2 · 概念辨析",
      isHomeworkCore: true,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 2,
      stem: "信号源内阻 $R_s$ 越小（越接近理想电压源），引入**并联**负反馈的反馈效果越显著。",
      images: [],
      answer: false,
      explanation: "错误！恰恰相反：并联负反馈在输入端进行电流比较，若 $R_s \\to 0$（理想电压源），反馈电流会被极小的 $R_s$ 直接分流到地而无法有效改变放大管输入电流，导致负反馈失效！因此，恒压源（小 $R_s$）宜用**串联**负反馈，恒流源（大 $R_s$）宜用**并联**负反馈。",
      keyFormula: "$R_s\\text{ 越小} \\to \\text{串联负反馈越有效}；\\quad R_s\\text{ 越大} \\to \\text{并联负反馈越有效}$"
    },

    // =========================================================================
    // c5-p5-3 习题 5.3：四个经典概念误区辨析 + 图 T5.2(a) 深度拆解（6题）
    // =========================================================================
    {
      id: "c5-q13",
      chapter: 5,
      sourceId: "c5-p5-3",
      sourceLabel: "习题 5.3(1) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "judge",
      difficulty: 1,
      stem: "判断下列说法是否正确：“为了改善放大电路的性能，电路中只能引入负反馈。”",
      images: [],
      answer: false,
      explanation: "错误！虽然交流负反馈是改善放大电路动态性能的主要手段，但并非只能引入负反馈：在**放大电路内部**有时也会引入**局部正反馈**来改善性能，例如利用**自举电路**（参见习题 5.16）引入局部正反馈以显著提高输入电阻或展宽输出动态范围；此外，在正弦波振荡电路（依靠正反馈起振并维持振荡）和滞回比较器（利用正反馈获得回差、提高抗干扰能力并加速翻转）中，正反馈同样起到核心作用。",
      keyFormula: "放大电路局部正反馈（如自举电路提高 $R_i$）；正反馈也用于振荡器与滞回比较器"
    },
    {
      id: "c5-q14",
      chapter: 5,
      sourceId: "c5-p5-3",
      sourceLabel: "习题 5.3(2) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "judge",
      difficulty: 2,
      stem: "判断下列说法是否正确：“放大电路中引入的负反馈越强，电路的放大倍数就一定越稳定。”",
      images: [],
      answer: false,
      explanation: "错误！仅在放大电路**能稳定工作（不发生自激振荡）**的前提下，负反馈越强（环路增益 $|\\dot{A}\\dot{F}|$ 越大），闭环增益相对变化 $\\frac{\\Delta A_f}{A_f} = \\frac{1}{1+AF}\\frac{\\Delta A}{A}$ 才越小、放大倍数越稳定。但若引入的负反馈过强（$|\\dot{A}\\dot{F}|$ 过大），在高频段（或低频段）多级放大电路存在附加相移，当附加相移达到 $\\pm 180^\\circ$ 使负反馈转化为正反馈时，过大的 $|\\dot{A}\\dot{F}|$ 极易满足 $|\\dot{A}\\dot{F}| \\ge 1$，反而引发**自激振荡**，使放大电路完全无法正常工作，更谈不上放大倍数稳定！",
      keyFormula: "自激振荡条件：$\\varphi_A+\\varphi_F = (2n+1)\\pi$ 且 $|\\dot{A}\\dot{F}| \\ge 1$"
    },
    {
      id: "c5-q15",
      chapter: 5,
      sourceId: "c5-p5-3",
      sourceLabel: "习题 5.3(3) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "judge",
      difficulty: 2,
      stem: "判断下列说法是否严格正确：“在图 T5.2(a) 所示电路中，$R_1$ 上的电压就是反馈电压。”",
      images: ["assets/circuits/t5_2a.png"],
      imageCaption: "图 T5.2(a) 电流表驱动电路",
      answer: false,
      explanation: "错误（该说法不够严谨）！由图 T5.2(a) 可见，电阻 $R_1$ 跨接在集成运放反相输入端与地之间，**同时处于输入回路和反馈回路之中**。对一般非理想运放（$r_{id}$ 有限、反相输入端电流 $i_- \\neq 0$），流过 $R_1$ 的电流既包含反馈通路的电流，也包含输入回路电流 $i_-$，因此 $u_{R1}$ 中含有输入信号直接产生的分量，并不纯粹是反馈电压。**只有在把集成运放视为理想运放（$r_{id} \\to \\infty$、$i_- = 0$）**的条件下，才没有输入电流流过 $R_1$，此时 $u_{R1} = u_F$ 才纯粹反映反馈量（由 $R_1, R_2, R_3$ 共同构成反馈网络，$u_F = \\frac{R_1 R_3}{R_1+R_2+R_3} i_E$）。此外，就交流负反馈而言，只有 $u_{R1}$ 中的交流分量才是交流反馈电压 $\\dot{U}_f$，且 $i_E = i_O + i_B$ 也仅在 $\\beta \\gg 1$ 时才近似等于输出电流 $i_O$。",
      keyFormula: "仅理想运放（$r_{id} \\to \\infty,\\; i_- = 0$）时才有 $u_{R1} = u_F = \\frac{R_1 R_3}{R_1+R_2+R_3} i_E$"
    },
    {
      id: "c5-q16",
      chapter: 5,
      sourceId: "c5-p5-3",
      sourceLabel: "习题 5.3(3) · 组态判别",
      isHomeworkCore: true,
      variantTag: "组态判别",
      type: "single",
      difficulty: 2,
      stem: "图 T5.2(a) 所示电路（负载为集电极回路中的电流表，输出量为 $i_O$）引入了哪种组态的负反馈？",
      images: ["assets/circuits/t5_2a.png"],
      imageCaption: "图 T5.2(a) 电流表驱动电路",
      options: [
        "电压串联负反馈",
        "电压并联负反馈",
        "电流串联负反馈",
        "电流并联负反馈"
      ],
      answer: 2,
      explanation: "① 极性：$u_I(+) \\to A(+)(+) \\to u_{OA}(+) \\to u_B(+) \\to u_E(+) \\to u_{R1}(+) = A(-)(+)$，减小净输入 $u_+-u_-$，为负反馈。② 输出取样：将输出负载（电流表）短路使 $u_O=0$ 时，晶体管集电极仍接 $+V_{CC}$，$i_O \\approx i_E$ 与反馈电压 $u_{R1}$ 依然存在，为**电流反馈**。③ 输入比较：$u_I$ 接 $A(+)$，$u_F=u_{R1}$ 接 $A(-)$，在不同端串联比较，为**串联反馈**。故为**电流串联负反馈**。",
      keyFormula: "$u_O=0 \\text{ 时反馈仍存} \\Rightarrow \\text{电流}；\\; u_d = u_I - u_F \\Rightarrow \\text{串联}$"
    },
    {
      id: "c5-q17",
      chapter: 5,
      sourceId: "c5-p5-3",
      sourceLabel: "习题 5.3(3) · 参数变式",
      isHomeworkCore: true,
      variantTag: "参数变式",
      type: "fill",
      difficulty: 3,
      stem: "在图 T5.2(a) 所示电路中，设运放理想且晶体管处于放大区（$i_O \\approx i_E$），已知 $R_1 = 1\\text{ k}\\Omega$，$R_2 = 1\\text{ k}\\Omega$，$R_3 = 2\\text{ k}\\Omega$。当输入直流电压 $u_I = 2\\text{ V}$ 时，流过电流表的电流 $i_O$ 约为多少？",
      images: ["assets/circuits/t5_2a.png"],
      imageCaption: "图 T5.2(a) 电流表驱动电路",
      answer: {
        display: "4 mA",
        unit: "mA",
        numValue: 4,
        tolerance: 0.1,
        aliases: ["4", "4.0", "4mA", "4 mA"]
      },
      explanation: "由运放虚短：$u_{R1} = u_- \\approx u_+ = u_I = 2\\text{ V}$，故流过 $R_1$ 的电流 $i_{R1} = \\frac{2\\text{ V}}{1\\text{ k}\\Omega} = 2\\text{ mA}$。由运放虚断：$i_{R2} = i_{R1} = 2\\text{ mA}$，发射极电位 $u_E = u_{R1} + i_{R2} R_2 = 2 + 2\\times 1 = 4\\text{ V}$。流过 $R_3$ 的电流 $i_{R3} = \\frac{4\\text{ V}}{2\\text{ k}\\Omega} = 2\\text{ mA}$。因此 $i_O \\approx i_E = i_{R2} + i_{R3} = 4\\text{ mA}$（也可直接用公式 $i_O = \\frac{R_1+R_2+R_3}{R_1 R_3}u_I = \\frac{4}{2}\\times 2 = 4\\text{ mA}$）。",
      keyFormula: "$u_- = u_I,\\quad i_O \\approx i_E = \\frac{R_1+R_2+R_3}{R_1 R_3}\\,u_I$"
    },
    {
      id: "c5-q18",
      chapter: 5,
      sourceId: "c5-p5-3",
      sourceLabel: "习题 5.3(4) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "judge",
      difficulty: 2,
      stem: "判断下列说法是否正确：“既然电流负反馈稳定输出电流，那么必然稳定输出电压；既然电压负反馈稳定输出电压，那么也必然稳定输出电流；因此电流负反馈与电压负反馈没有本质的区别。”",
      images: [],
      answer: false,
      explanation: "错误！两者的本质区别体现在**负载电阻 $R_L$ 发生变化**时：由 $U_O = I_O R_L$ 可知，只有在 $R_L$ 恒定不变时，稳流与稳压才等价；一旦 $R_L$ 变化，**电流负反馈**力图稳定输出电流 $I_O$（高输出电阻，趋近恒流源），此时 $U_O = I_O R_L$ 会随 $R_L$ 变化；**电压负反馈**力图稳定输出电压 $U_O$（低输出电阻，趋近恒压源），此时 $I_O = U_O/R_L$ 会随 $R_L$ 变化。因此二者在稳定对象与改变输出电阻的方向上存在本质区别。",
      keyFormula: "电压负反馈稳 $U_O$（低 $R_{of}$）；电流负反馈稳 $I_O$（高 $R_{of}$）"
    },

    // =========================================================================
    // c5-p5-4 习题 5.4：图 P5.4(a)~(h) 逐图判别 + 多选综合（11题）
    // =========================================================================
    {
      id: "c5-q19",
      chapter: 5,
      sourceId: "c5-p5-4",
      sourceLabel: "习题 5.4(a) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 1,
      stem: "判断图 P5.4(a) 所示电路中引入了什么性质的反馈（设电容 $C$ 对交流信号视为短路）：",
      images: ["assets/circuits/p5_4a.png"],
      imageCaption: "图 P5.4(a)",
      options: [
        "仅直流负反馈（无交流反馈）",
        "仅交流负反馈（无直流反馈）",
        "交、直流负反馈",
        "交、直流正反馈"
      ],
      answer: 0,
      explanation: "直流通路中电容 $C$ 开路，输出端经 $R_2, R_1$ 接至反相端 $A_1(-)$，构成直流负反馈；交流通路中电容 $C$ 短路，将反相端 $A_1(-)$ 直接交流接地，反馈信号无法送入 $A_1(-)$，故无交流反馈。因此该电路**仅引入直流负反馈**。",
      keyFormula: "$\\text{交流通路：}C\\text{ 短路} \\Rightarrow u_- = 0\\;(\\text{无交流反馈})$"
    },
    {
      id: "c5-q20",
      chapter: 5,
      sourceId: "c5-p5-4",
      sourceLabel: "习题 5.4(b) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "判断图 P5.4(b) 所示电路中，跨接于两级之间（经 $R_2$ 引回 $A_1$ 反相端）的大环级间反馈属于：",
      images: ["assets/circuits/p5_4b.png"],
      imageCaption: "图 P5.4(b)",
      options: [
        "仅直流正反馈",
        "仅交流负反馈",
        "交、直流负反馈",
        "交、直流正反馈"
      ],
      answer: 3,
      explanation: "全电路无电容，交、直流通路相同。用瞬时极性法：设 $\\dot{U}_i(+)$ 加在 $A_1(+)$ $\\to$ $A_1$ 输出 $(+)$ $\\to$ 经 $R_3$ 至 $A_2(-)$ 为 $(+)$ $\\to$ $A_2$ 输出 $\\dot{U}_o$ 为 $(-)$ $\\to$ 经 $R_2, R_1$ 分压回到 $A_1(-)$ 为 $(-)$。由于 $A_1(+)$ 为 $(+)$ 而 $A_1(-)$ 为 $(-)$，净输入 $u_{+1}-u_{-1}$ 增大！故经 $R_2$ 的级间反馈为**交、直流正反馈**（注意：$A_2$ 自身经 $R_4$ 有局部交、直流负反馈）。",
      keyFormula: "$\\dot{U}_i(+) \\to u_{O1}(+) \\to \\dot{U}_o(-) \\to u_{-1}(-) \\Rightarrow \\text{正反馈}$"
    },
    {
      id: "c5-q21",
      chapter: 5,
      sourceId: "c5-p5-4",
      sourceLabel: "习题 5.4(c) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 1,
      stem: "判断图 P5.4(c) 所示电路中引入了什么性质的反馈（设电容 $C$ 对交流信号视为短路）：",
      images: ["assets/circuits/p5_4c.png"],
      imageCaption: "图 P5.4(c)",
      options: [
        "交、直流负反馈",
        "仅交流负反馈（无直流反馈）",
        "仅直流负反馈（无交流反馈）",
        "仅直流正反馈"
      ],
      answer: 2,
      explanation: "直流时 $C$ 开路，输出经 $R_3, R_2$ 串联回馈到反相端 $A_1(-)$，为直流负反馈；交流时 $C$ 短路，将 $R_2$ 与 $R_3$ 的中点直接交流接地，切断了输出端到输入端的交流反馈通路（$R_2$ 成为输入端对地电阻，$R_3$ 成为输出端对地负载）。故该电路**仅引入直流负反馈**。",
      keyFormula: "$R_2\\text{、}R_3\\text{ 中点经 }C\\text{ 交流接地} \\Rightarrow \\text{仅直流负反馈}$"
    },
    {
      id: "c5-q22",
      chapter: 5,
      sourceId: "c5-p5-4",
      sourceLabel: "习题 5.4(d) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "判断图 P5.4(d) 中，由负载 $R_L$ 上端直接连回 $A_1(+)$ 的级间反馈的性质与组态：",
      images: ["assets/circuits/p5_4d.png"],
      imageCaption: "图 P5.4(d)",
      options: [
        "交、直流正反馈（电压串联正反馈）",
        "交、直流负反馈（电流并联负反馈）",
        "交、直流负反馈（电压串联负反馈）",
        "仅交流负反馈（电流串联负反馈）"
      ],
      answer: 1,
      explanation: "电路无电容，交、直流均有。瞬时极性法：设 $\\dot{U}_i(+)$ $\\to$ $A_1(+)(+)$ $\\to$ $u_{O1}(+)$ $\\to$ $A_2(-)(+)$ $\\to$ $A_2$ 输出（$R_L$ 下端）为 $(-)$。由此拉动电流 $\\dot{I}_o$ 向下流过 $R_L$，将电流从 $A_1(+)$ 节点抽走，拉低 $A_1(+)$ 电位、削弱净输入，故为**交、直流负反馈**。反馈信号直接为负载电流 $\\dot{I}_o$（短路 $R_L$ 时反馈仍存）且在 $A_1(+)$ 节点与输入电流并联分流，因此为**电流并联负反馈**。",
      keyFormula: "$\\dot{U}_i(+) \\to u_{O1}(+) \\to u_{O2}(-) \\Rightarrow \\dot{I}_f=\\dot{I}_o\\text{ 抽走输入电流（电流并联负反馈）}$"
    },
    {
      id: "c5-q23",
      chapter: 5,
      sourceId: "c5-p5-4",
      sourceLabel: "习题 5.4(d) · 参数变式",
      isHomeworkCore: true,
      variantTag: "参数变式",
      type: "fill",
      difficulty: 3,
      stem: "在图 P5.4(d) 所示电路中，设 $A_1, A_2$ 均为理想运放，$R_1 = 2\\text{ k}\\Omega$，$R_2 = 10\\text{ k}\\Omega$，$R_3 = 20\\text{ k}\\Omega$，$R_L = 1\\text{ k}\\Omega$。若输入电压 $U_i = 4\\text{ V}$，求深度负反馈下流过负载的电流 $I_o$：",
      images: ["assets/circuits/p5_4d.png"],
      imageCaption: "图 P5.4(d)",
      answer: {
        display: "2 mA",
        unit: "mA",
        numValue: 2,
        tolerance: 0.05,
        aliases: ["2", "2.0", "2mA", "2 mA"]
      },
      explanation: "该电路引入了深度电流并联负反馈，$A_1(-)$ 接地，由虚短得 $u_{+1} \\approx u_{-1} = 0$（虚地）。因此输入电流 $I_i = \\frac{U_i}{R_1} = \\frac{4\\text{ V}}{2\\text{ k}\\Omega} = 2\\text{ mA}$。又因 $A_1(+)$ 虚断不吸收电流，输入电流 $I_i$ 全部经上方反馈导线流入负载 $R_L$，故 $I_o = I_i = 2\\text{ mA}$，与 $R_2, R_3, R_L$ 的阻值均无关！",
      keyFormula: "$u_{+1} \\approx u_{-1} = 0 \\Rightarrow I_o = I_i = \\frac{U_i}{R_1}$"
    },
    {
      id: "c5-q24",
      chapter: 5,
      sourceId: "c5-p5-4",
      sourceLabel: "习题 5.4(e) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 1,
      stem: "判断图 P5.4(e) 所示电路中经 $R_3, R_1$ 引入的反馈性质与交流组态：",
      images: ["assets/circuits/p5_4e.png"],
      imageCaption: "图 P5.4(e)",
      options: [
        "仅交流负反馈（电压并联负反馈）",
        "仅直流负反馈（电压串联负反馈）",
        "交、直流负反馈（电压串联负反馈）",
        "交、直流正反馈"
      ],
      answer: 2,
      explanation: "注意输入端电容仅起交流输入耦合作用，并未旁路反馈网络！反馈网络 $R_3, R_1$ 纯由电阻构成，在直流通路和交流通路中均将输出电压分压送回运放反相端 $A(-)$，故为**交、直流负反馈**。对交流输入 $\\dot{U}_i$ 而言，输出取样电压、输入异端比较，属于**电压串联负反馈**（$\\dot{A}_{uf} = 1 + \\frac{R_3}{R_1}$）。",
      keyFormula: "$\\dot{U}_f = \\frac{R_1}{R_1+R_3}\\dot{U}_o,\\quad \\dot{A}_{uf} = 1 + \\frac{R_3}{R_1}$"
    },
    {
      id: "c5-q25",
      chapter: 5,
      sourceId: "c5-p5-4",
      sourceLabel: "习题 5.4(f) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "关于图 P5.4(f) 所示电路的反馈性质及动态特性，下列说法正确的是：",
      images: ["assets/circuits/p5_4f.png"],
      imageCaption: "图 P5.4(f)",
      options: [
        "仅直流负反馈，交流通路中反馈被电容 $C$ 切断",
        "仅交流负反馈，直流开环工作",
        "交、直流正反馈，电容 $C$ 用于加速正反馈",
        "交、直流负反馈；直流闭环增益为 $1+R_2/R_1$，交流因 $C$ 短路 $R_2$ 而构成电压跟随器（$A_{uf,\\text{AC}}=1$）"
      ],
      answer: 3,
      explanation: "直流通路中 $C$ 开路，输出经 $R_2, R_1$ 分压回 $A(-)$，为直流电压串联负反馈，$A_{uf,\\text{DC}} = 1 + R_2/R_1$；交流通路中 $C$ 短路 $R_2$，使输出端直接与 $A(-)$ 相连，形成反馈系数 $F=1$ 的最深交流电压串联负反馈（电压跟随器，$A_{uf,\\text{AC}} = 1$）。故为**交、直流负反馈**。",
      keyFormula: "$A_{uf,\\text{DC}} = 1+\\frac{R_2}{R_1},\\quad A_{uf,\\text{AC}} = 1$"
    },
    {
      id: "c5-q26",
      chapter: 5,
      sourceId: "c5-p5-4",
      sourceLabel: "习题 5.4(g) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "在图 P5.4(g) 所示电路中（输入信号 $u_I$ 接运放反相端 $A(-)$，晶体管 $T$ 为发射极在上、集电极在下的 **PNP 共射放大管**），经 $R_2, R_1$ 引回 $A(+)$ 的反馈属于：",
      images: ["assets/circuits/p5_4g.png"],
      imageCaption: "图 P5.4(g)",
      options: [
        "交、直流正反馈",
        "交、直流负反馈（电压串联负反馈）",
        "仅直流负反馈",
        "交、直流负反馈（电流并联负反馈）"
      ],
      answer: 1,
      explanation: "本题的关键在于认清 $T$ 是 **PNP 共射管**（基极输入、集电极输出，具有**反相**放大作用）！用瞬时极性法：设 $A(-)$ 端输入 $u_I(+)$ $\\to$ 运放输出 $u_{OA}(-)$ $\\to$ $T$ 基极 $(-)$ $\\to$ PNP 管 $|u_{BE}|$ 增大、$i_C$ 增大，集电极电位 $u_C$ 升高为 $(+)$ $\\to$ 经 $R_2, R_1$ 分压回到 $A(+)$ 为 $(+)$。$A(-)$ 与 $A(+)$ 同向升高，使净输入 $|u_+ - u_-|$ 减小，故为**交、直流电压串联负反馈**！（注：教材图 P5.4(g) 中反馈网络电阻与 $T$ 集电极负载电阻均标注为 $R_1$，读图时注意区分。）",
      keyFormula: "$u_- (+) \\to u_{OA}(-) \\xrightarrow{\\text{PNP共射反相}} u_C(+) \\to u_+(+) \\Rightarrow \\text{负反馈}$"
    },
    {
      id: "c5-q27",
      chapter: 5,
      sourceId: "c5-p5-4",
      sourceLabel: "习题 5.4(h) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "图 P5.4(h) 由场效应管差分输入级与集成运放 $A$ 级联而成，经 $R_3$ 从 $u_O$ 引回右侧场效应管栅极的反馈属于：",
      images: ["assets/circuits/p5_4h.png"],
      imageCaption: "图 P5.4(h)",
      options: [
        "交、直流正反馈",
        "交、直流负反馈（电压串联负反馈）",
        "交、直流负反馈（电压并联负反馈）",
        "仅直流负反馈"
      ],
      answer: 1,
      explanation: "瞬时极性法：设 $u_I(+)$ $\\to$ 左侧 MOS 管栅极 $u_{G1}(+)$ $\\to$ 左侧漏极电位 $u_{D1}(-)$、右侧漏极电位 $u_{D2}(+)$ $\\to$ 运放 $A(-)$ 为 $(-)$、$A(+)$ 为 $(+)$ $\\to$ 运放输出 $u_O(+)$ $\\to$ 经 $R_3, R_1$ 分压回到右侧 MOS 管栅极 $u_{G2}(+)$。因 $u_{G1}$ 与 $u_{G2}$ 同向变化，差模净输入 $u_{G1}-u_{G2}$ 减小！电路无电容，取样输出电压且与输入在差分对两端串联比较，故为**交、直流电压串联负反馈**（深度负反馈下 $A_{uf}=1+R_3/R_1$）。",
      keyFormula: "$u_{G1}(+) \\to u_{D1}(-),\\,u_{D2}(+) \\to u_O(+) \\to u_{G2}(+) \\Rightarrow \\text{电压串联负反馈}$"
    },
    {
      id: "c5-q28",
      chapter: 5,
      sourceId: "c5-p5-4",
      sourceLabel: "习题 5.4 · 多选综合",
      isHomeworkCore: true,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 2,
      stem: "对照图 P5.4(a)~(h) 八个电路，其中**仅存在直流负反馈而无交流反馈**的电路有哪些？",
      images: ["assets/circuits/p5_4.png"],
      imageCaption: "图 P5.4(a)~(h) 总览",
      options: [
        "图 (a)",
        "图 (c)",
        "图 (e)",
        "图 (f)"
      ],
      answer: [0, 1],
      explanation: "图 (a) 中电容 $C$ 将反相输入端对交流直接接地，图 (c) 中电容 $C$ 将反馈通路 $R_2, R_3$ 中点对交流接地，两者都旁路了交流反馈通道，因此**仅存直流负反馈**。图 (e) 的电容仅串联在输入端耦合信号，图 (f) 的电容并联在 $R_2$ 上反而加强了交流负反馈，两者均为交、直流负反馈。",
      keyFormula: "$\\text{旁路电容接地截断交流反馈路径} \\Rightarrow \\text{图 (a)、(c)}$"
    },
    {
      id: "c5-q29",
      chapter: 5,
      sourceId: "c5-p5-4",
      sourceLabel: "习题 5.4 · 多选综合",
      isHomeworkCore: true,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 3,
      stem: "对照图 P5.4(a)~(h)，在以下选项中，级间（或整环）引入了**交流电压串联负反馈**的电路有哪些？",
      images: ["assets/circuits/p5_4.png"],
      imageCaption: "图 P5.4(a)~(h) 总览",
      options: [
        "图 (d)",
        "图 (e)",
        "图 (f)",
        "图 (g)",
        "图 (h)"
      ],
      answer: [1, 2, 3, 4],
      explanation: "逐一核对：图 (e)、(f)、(g)、(h) 均取样输出电压且与输入信号在运放或差分对的两个不同输入端进行电压串联比较，均为**交流电压串联负反馈**；而图 (d) 将负载电流 $I_o$ 引回 $A_1(+)$ 节点与输入电流分流，属于**电流并联负反馈**，不属于电压串联负反馈。",
      keyFormula: "$\\text{电压串联负反馈：图 (e)、(f)、(g)、(h)；电流并联：图 (d)}$"
    },

    // =========================================================================
    // c5-p5-7 习题 5.7：图 P5.5(a)(b)(e)(f) 四电路交流负反馈组态与性能（9题）
    // =========================================================================
    {
      id: "c5-q30",
      chapter: 5,
      sourceId: "c5-p5-7",
      sourceLabel: "习题 5.7(a) · 组态判别",
      isHomeworkCore: true,
      variantTag: "组态判别",
      type: "single",
      difficulty: 1,
      stem: "判别图 P5.5(a) 所示单管共射电路中，经电阻 $R_f$ 引入的交流负反馈组态为：",
      images: ["assets/circuits/p5_5a.png"],
      imageCaption: "图 P5.5(a)",
      options: [
        "电压串联负反馈",
        "电压并联负反馈",
        "电流串联负反馈",
        "电流并联负反馈"
      ],
      answer: 1,
      explanation: "① 瞬时极性：$u_S(+) \\to u_B(+) \\to u_C=u_O(-)$，经 $R_f$ 抽走基极输入电流，为负反馈。② 输出取样：$R_f$ 右端直接接在输出电压节点（集电极），令 $u_O=0$ 时反馈消失，为**电压反馈**。③ 输入比较：$R_f$ 左端与输入端同接基极节点，以电流并联比较，为**并联反馈**。故为**电压并联负反馈**。",
      keyFormula: "$R_f\\text{ 跨接 }c\\text{—}b \\Rightarrow \\text{电压并联负反馈}$"
    },
    {
      id: "c5-q31",
      chapter: 5,
      sourceId: "c5-p5-7",
      sourceLabel: "习题 5.7(b) · 组态判别",
      isHomeworkCore: true,
      variantTag: "组态判别",
      type: "single",
      difficulty: 2,
      stem: "判别图 P5.5(b) 所示两级放大电路（$T_1, T_2$ 为结型场效应管差分对，$T_3$ 为 PNP 管）中经 $R_4, R_1$ 引入的级间交流负反馈组态：",
      images: ["assets/circuits/p5_5b.png"],
      imageCaption: "图 P5.5(b)",
      options: [
        "电压串联负反馈",
        "电压并联负反馈",
        "电流串联负反馈",
        "电流并联负反馈"
      ],
      answer: 0,
      explanation: "注意 $T_3$ 发射极接 $+V_{CC}$ 侧电阻 $R_3$、集电极输出 $u_O$，为 **PNP 共射反相级**！瞬时极性：$u_I(+) \\to u_{G1}(+) \\to u_{D1}(-) = u_{B3}(-) \\to u_{C3}=u_O(+) \\to$ 经 $R_4, R_1$ 分压回 $u_{G2}(+)$，减小差模输入 $u_{G1}-u_{G2}$，确为负反馈。反馈信号直接取自输出电压 $u_O$，且与 $u_I$ 分别加在差分对两栅极（异端电压串联比较），故为**电压串联负反馈**。",
      keyFormula: "$u_{G1}(+) \\to u_{D1}(-) \\xrightarrow{T_3\\text{反相}} u_O(+) \\to u_{G2}(+) \\Rightarrow \\text{电压串联负反馈}$"
    },
    {
      id: "c5-q32",
      chapter: 5,
      sourceId: "c5-p5-7",
      sourceLabel: "习题 5.7(e) · 组态判别",
      isHomeworkCore: true,
      variantTag: "组态判别",
      type: "single",
      difficulty: 2,
      stem: "判别图 P5.5(e) 所示两级放大电路（$T_1$ 共基、$T_2$ 共集输出）中，经 $R_1$ 从 $T_2$ 集电极引回 $T_1$ 发射极的交流负反馈组态：",
      images: ["assets/circuits/p5_5e.png"],
      imageCaption: "图 P5.5(e)",
      options: [
        "电压串联负反馈",
        "电压并联负反馈",
        "电流串联负反馈",
        "电流并联负反馈"
      ],
      answer: 3,
      explanation: "① 极性：$u_S(+) \\to u_{E1}(+) \\xrightarrow{\\text{共基同相}} u_{C1}(+)=u_{B2}(+) \\xrightarrow{\\text{共集同相}} u_{E2}=u_O(+)$，同时 $i_{C2}\\uparrow$ 使 $T_2$ 集电极电位 $u_{C2}(-)$，经 $R_1$ 将电流从 $T_1$ 发射极拉走，削弱输入电流，为负反馈。② 输出取样：输出在 $T_2$ 发射极，反馈取自 $T_2$ 集电极，令 $u_O=0$ 时 $i_{C2}\\approx i_{E2}$ 仍产生反馈信号，为**电流反馈**。③ 输入比较：$R_1$ 与输入信号同接 $T_1$ 发射极节点，为**并联反馈**。故为**电流并联负反馈**。",
      keyFormula: "$\\text{取自 }T_2\\text{ 集电极（稳 }i_{E2}\\text{）回 }T_1\\text{ 发射极同节点} \\Rightarrow \\text{电流并联负反馈}$"
    },
    {
      id: "c5-q33",
      chapter: 5,
      sourceId: "c5-p5-7",
      sourceLabel: "习题 5.7(f) · 组态判别",
      isHomeworkCore: true,
      variantTag: "组态判别",
      type: "single",
      difficulty: 2,
      stem: "判别图 P5.5(f) 所示三级共射放大电路中，经底部电阻 $R_4$ 引回 $T_1$ 发射极的级间交流负反馈组态：",
      images: ["assets/circuits/p5_5f.png"],
      imageCaption: "图 P5.5(f)",
      options: [
        "电压串联负反馈",
        "电压并联负反馈",
        "电流串联负反馈",
        "电流并联负反馈"
      ],
      answer: 2,
      explanation: "① 极性：$u_I(+) \\to u_{B1}(+) \\to u_{C1}(-) \\to u_{B2}(-) \\to u_{C2}(+) \\to u_{B3}(+) \\to u_{E3}(+)$（同时 $u_O=u_{C3}(-)$）；$u_{E3}(+)$ 经 $R_4$ 使 $u_{E1}(+)$，减小 $u_{BE1}=u_{B1}-u_{E1}$，为负反馈。② 输出取样：输出在 $T_3$ 集电极，反馈取自 $T_3$ 发射极电阻 $R_9$，令 $u_O=0$ 时 $i_{E3}\\approx i_{C3}$ 及反馈仍存在，为**电流反馈**。③ 输入比较：$u_I$ 加在 $T_1$ 基极，反馈电压 $u_{E1}$ 加在 $T_1$ 发射极（异端比较），为**串联反馈**。故为**电流串联负反馈**。",
      keyFormula: "$R_4\\text{ 连 }e_3\\text{—}e_1,\\; u_{BE1}=u_I-u_{E1} \\Rightarrow \\text{电流串联负反馈}$"
    },
    {
      id: "c5-q34",
      chapter: 5,
      sourceId: "c5-p5-7",
      sourceLabel: "习题 5.7(f) · 概念辨析",
      isHomeworkCore: true,
      variantTag: "概念辨析",
      type: "single",
      difficulty: 2,
      stem: "在图 P5.5(f) 所示电路中，上方跨接于 $T_3$ 集电极与 $T_1$ 基极之间的 $R_3, R_7$ 及电容 $C_2$ 所起的作用是：",
      images: ["assets/circuits/p5_5f.png"],
      imageCaption: "图 P5.5(f)",
      options: [
        "仅引入级间直流负反馈以稳定静态工作点，交流反馈被 $C_2$ 旁路接地",
        "引入级间交流电压并联负反馈，以降低输出电阻",
        "引入交流正反馈以提高电压放大倍数",
        "仅起高通滤波作用，与反馈无关"
      ],
      answer: 0,
      explanation: "由于 $R_3$ 与 $R_7$ 的公共节点经大容量电容 $C_2$ 接地，对直流信号 $C_2$ 开路，$T_3$ 集电极直流电位经 $R_7, R_3$ 反馈回 $T_1$ 基极（三级反相，故为**直流电压并联负反馈**，强力稳定全电路静态工作点）；而对交流信号 $C_2$ 短路接地，彻底阻断了该支路的交流反馈，避免与底部 $R_4$ 的交流电流串联负反馈互相干扰。",
      keyFormula: "$R_3, R_7\\text{ 中点经 }C_2\\text{ 交流接地} \\Rightarrow \\text{仅直流负反馈（稳 }Q\\text{ 点）}$"
    },
    {
      id: "c5-q35",
      chapter: 5,
      sourceId: "c5-p5-7",
      sourceLabel: "习题 5.7(e) · 概念辨析",
      isHomeworkCore: true,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 2,
      stem: "在图 P5.5(e) 中，利用“输出短路法”判断反馈取样方式：若令输出端对交流短路（$u_O=0$），则经 $R_1$ 引回 $T_1$ 发射极的交流反馈信号也随之降为零。",
      images: ["assets/circuits/p5_5e.png"],
      imageCaption: "图 P5.5(e)",
      answer: false,
      explanation: "错误！令输出端对交流短路（即 $R_L=0$，使 $T_2$ 发射极交流电位为 $0$）时，$T_2$ 仍工作在放大区，其集电极交流电流 $i_{c2} \\approx i_{e2}$ 并不为零，仍会在 $R_2 \\parallel R_1$ 上分流并经 $R_1$ 送回 $T_1$ 发射极。短路输出电压后反馈信号依然存在，恰好证明该电路引入的是**电流负反馈**。",
      keyFormula: "$\\text{令 }\\dot{U}_o=0\\text{ 时 }\\dot{X}_f \\neq 0 \\Rightarrow \\text{电流反馈}$"
    },
    {
      id: "c5-q36",
      chapter: 5,
      sourceId: "c5-p5-7",
      sourceLabel: "习题 5.7(b) · 概念辨析",
      isHomeworkCore: true,
      variantTag: "概念辨析",
      type: "judge",
      difficulty: 2,
      stem: "在图 P5.5(b) 中，若令输出端对交流短路（$u_O=0$），则经 $R_4, R_1$ 引回 $T_2$ 栅极的交流反馈信号为零，说明该电路引入的是电压负反馈。",
      images: ["assets/circuits/p5_5b.png"],
      imageCaption: "图 P5.5(b)",
      answer: true,
      explanation: "正确！在图 P5.5(b) 中，反馈网络 $R_4, R_1$ 直接并联在输出端 $u_O$ 与地之间，反馈电压 $\\dot{U}_f = \\frac{R_1}{R_1+R_4}\\dot{U}_o$。当令 $\\dot{U}_o = 0$ 时 $\\dot{U}_f$ 必然为零，符合电压反馈的输出短路判据。",
      keyFormula: "$\\text{令 }\\dot{U}_o=0\\text{ 时 }\\dot{U}_f = 0 \\Rightarrow \\text{电压反馈}$"
    },
    {
      id: "c5-q37",
      chapter: 5,
      sourceId: "c5-p5-7",
      sourceLabel: "习题 5.7 · 多选综合",
      isHomeworkCore: true,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 2,
      stem: "在习题 5.7 涉及的四个电路图 P5.5(a)、(b)、(e)、(f) 中，引入的交流负反馈能够**显著增大输入电阻**的电路有哪些？",
      images: ["assets/circuits/p5_5.png"],
      imageCaption: "图 P5.5(a)(b)(e)(f) 四种交流负反馈电路",
      options: [
        "图 P5.5(a)（单管 $R_f$ 跨接 $c$—$b$）",
        "图 P5.5(b)（JFET 差分 + PNP $T_3$，$R_4$ 回 $T_2$ 栅极）",
        "图 P5.5(e)（$T_1$ 共基 + $T_2$ 共集，$R_1$ 回 $T_1$ 发射极）",
        "图 P5.5(f)（三级共射，$R_4$ 连 $e_3$—$e_1$）"
      ],
      answer: [1, 3],
      explanation: "只有**串联负反馈**能增大输入电阻。四电路的交流负反馈组态分别为：(a) 电压并联、(b) 电压串联、(e) 电流并联、(f) 电流串联。因此能显著增大输入电阻的是图 **(b)** 与图 **(f)**。",
      keyFormula: "$\\text{串联负反馈（增大 }R_{if}\\text{）} \\Rightarrow \\text{P5.5(b)、P5.5(f)}$"
    },
    {
      id: "c5-q38",
      chapter: 5,
      sourceId: "c5-p5-7",
      sourceLabel: "习题 5.7 · 多选综合",
      isHomeworkCore: true,
      variantTag: "多选综合",
      type: "multi",
      difficulty: 2,
      stem: "在习题 5.7 的四个电路图 P5.5(a)、(b)、(e)、(f) 中，引入的交流负反馈能够**显著增大输出电阻**（使输出趋近恒流源）的电路有哪些？",
      images: ["assets/circuits/p5_5.png"],
      imageCaption: "图 P5.5(a)(b)(e)(f) 四种交流负反馈电路",
      options: [
        "图 P5.5(a)（电压并联负反馈）",
        "图 P5.5(b)（电压串联负反馈）",
        "图 P5.5(e)（电流并联负反馈）",
        "图 P5.5(f)（电流串联负反馈）"
      ],
      answer: [2, 3],
      explanation: "只有**电流负反馈**能增大输出电阻、稳定输出电流。四个电路中图 (e) 为电流并联负反馈、图 (f) 为电流串联负反馈，均能显著提高输出电阻；而 (a)、(b) 为电压负反馈，会降低输出电阻。",
      keyFormula: "$\\text{电流负反馈（增大 }R_{of}\\text{）} \\Rightarrow \\text{P5.5(e)、P5.5(f)}$"
    },

    // =========================================================================
    // c5-p5-9 习题 5.9：图 P5.5(a)(b)(e)(f) 深度负反馈估算公式 + 数值变式（9题）
    // =========================================================================
    {
      id: "c5-q39",
      chapter: 5,
      sourceId: "c5-p5-9",
      sourceLabel: "习题 5.9(a) · 大题改单选",
      isHomeworkCore: true,
      variantTag: "大题改单选",
      type: "single",
      difficulty: 2,
      stem: "假设图 P5.5(a) 电路满足深度负反馈条件，则其源电压放大倍数 $\\dot{A}_{usf} = \\frac{\\dot{U}_o}{\\dot{U}_s}$ 的近似表达式为：",
      images: ["assets/circuits/p5_5a.png"],
      imageCaption: "图 P5.5(a)",
      options: [
        "$1 + \\frac{R_f}{R_s}$",
        "$-\\frac{R_f}{R_s}$",
        "$-\\frac{R_c \\parallel R_L}{R_s}$",
        "$\\frac{R_f}{R_c}$"
      ],
      answer: 1,
      explanation: "图 P5.5(a) 为电压并联负反馈。深度负反馈下 $\\dot{I}_i \\approx \\dot{I}_f$ 且基极交流电位近似虚地（$\\dot{U}_b \\approx 0$）。由此得 $\\dot{I}_i \\approx \\frac{\\dot{U}_s}{R_s}$，$\\dot{I}_f \\approx -\\frac{\\dot{U}_o}{R_f}$（参考方向由基极指向输出端，满足 $\\dot{I}_i \\approx \\dot{I}_f$），联立即得 $\\dot{A}_{usf} = \\frac{\\dot{U}_o}{\\dot{U}_s} \\approx -\\frac{R_f}{R_s}$。",
      keyFormula: "$\\dot{A}_{rf} \\approx -R_f,\\quad \\dot{A}_{usf} = \\frac{\\dot{U}_o}{\\dot{U}_s} \\approx -\\frac{R_f}{R_s}$"
    },
    {
      id: "c5-q40",
      chapter: 5,
      sourceId: "c5-p5-9",
      sourceLabel: "习题 5.9(a) · 参数变式",
      isHomeworkCore: true,
      variantTag: "参数变式",
      type: "fill",
      difficulty: 2,
      stem: "在图 P5.5(a) 所示电路中，设满足深度负反馈条件，已知 $R_s = 2\\text{ k}\\Omega$，$R_f = 40\\text{ k}\\Omega$，$R_c = 5\\text{ k}\\Omega$，$R_L = 5\\text{ k}\\Omega$，估算源电压放大倍数 $\\dot{A}_{usf} = \\frac{\\dot{U}_o}{\\dot{U}_s}$（含正负号）：",
      images: ["assets/circuits/p5_5a.png"],
      imageCaption: "图 P5.5(a)",
      answer: {
        display: "-20",
        unit: "",
        numValue: -20,
        tolerance: 0.2,
        aliases: ["-20", "-20.0"]
      },
      explanation: "由深度电压并联负反馈估算公式 $\\dot{A}_{usf} \\approx -\\frac{R_f}{R_s} = -\\frac{40\\text{ k}\\Omega}{2\\text{ k}\\Omega} = -20$。注意深度负反馈下 $\\dot{A}_{usf}$ 仅取决于反馈电阻 $R_f$ 与信号源内阻 $R_s$，与 $R_c$ 和 $R_L$ 基本无关。",
      keyFormula: "$\\dot{A}_{usf} \\approx -\\frac{R_f}{R_s}$"
    },
    {
      id: "c5-q41",
      chapter: 5,
      sourceId: "c5-p5-9",
      sourceLabel: "习题 5.9(b) · 大题改单选",
      isHomeworkCore: true,
      variantTag: "大题改单选",
      type: "single",
      difficulty: 2,
      stem: "假设图 P5.5(b) 电路满足深度负反馈条件，则其电压放大倍数 $\\dot{A}_{uf} = \\frac{\\dot{U}_o}{\\dot{U}_i}$ 的近似表达式为：",
      images: ["assets/circuits/p5_5b.png"],
      imageCaption: "图 P5.5(b)",
      options: [
        "$-\\frac{R_4}{R_1}$",
        "$\\frac{R_4}{R_1 + R_4}$",
        "$1 + \\frac{R_5}{R_4}$",
        "$1 + \\frac{R_4}{R_1}$"
      ],
      answer: 3,
      explanation: "图 P5.5(b) 为电压串联负反馈。场效应管栅极无交流电流，故 $\\dot{U}_{g1} = \\dot{U}_i$。深度负反馈下净输入为零，即 $\\dot{U}_{g2} \\approx \\dot{U}_{g1} = \\dot{U}_i$。而反馈电压 $\\dot{U}_{g2} = \\frac{R_1}{R_1+R_4}\\dot{U}_o$，因此 $\\dot{A}_{uf} = \\frac{\\dot{U}_o}{\\dot{U}_i} \\approx \\frac{1}{F_u} = 1 + \\frac{R_4}{R_1}$。",
      keyFormula: "$F_u = \\frac{R_1}{R_1+R_4} \\Rightarrow \\dot{A}_{uf} \\approx 1 + \\frac{R_4}{R_1}$"
    },
    {
      id: "c5-q42",
      chapter: 5,
      sourceId: "c5-p5-9",
      sourceLabel: "习题 5.9(b) · 参数变式",
      isHomeworkCore: true,
      variantTag: "参数变式",
      type: "fill",
      difficulty: 2,
      stem: "在图 P5.5(b) 所示电路中，设满足深度负反馈条件，已知 $R_1 = 10\\text{ k}\\Omega$，$R_4 = 90\\text{ k}\\Omega$，$R_5 = 5\\text{ k}\\Omega$，求闭环电压放大倍数 $\\dot{A}_{uf}$：",
      images: ["assets/circuits/p5_5b.png"],
      imageCaption: "图 P5.5(b)",
      answer: {
        display: "10",
        unit: "",
        numValue: 10,
        tolerance: 0.1,
        aliases: ["10", "+10", "10.0"]
      },
      explanation: "图 P5.5(b) 为深度电压串联负反馈，闭环电压放大倍数 $\\dot{A}_{uf} \\approx 1 + \\frac{R_4}{R_1} = 1 + \\frac{90}{10} = 10$（同相放大，与集电极电阻 $R_5$ 无关）。",
      keyFormula: "$\\dot{A}_{uf} \\approx 1 + \\frac{R_4}{R_1}$"
    },
    {
      id: "c5-q43",
      chapter: 5,
      sourceId: "c5-p5-9",
      sourceLabel: "习题 5.9(e) · 大题改单选",
      isHomeworkCore: true,
      variantTag: "大题改单选",
      type: "single",
      difficulty: 3,
      stem: "假设图 P5.5(e) 电路满足深度负反馈条件，则其源电压放大倍数 $\\dot{A}_{usf} = \\frac{\\dot{U}_o}{\\dot{U}_s}$ 的近似表达式为：",
      images: ["assets/circuits/p5_5e.png"],
      imageCaption: "图 P5.5(e)",
      options: [
        "$\\left(1 + \\frac{R_1}{R_2}\\right)\\frac{R_4 \\parallel R_L}{R_s}$",
        "$-\\left(1 + \\frac{R_1}{R_2}\\right)\\frac{R_4 \\parallel R_L}{R_s}$",
        "$\\left(1 + \\frac{R_2}{R_1}\\right)\\frac{R_L}{R_s}$",
        "$-\\frac{R_1}{R_s}$"
      ],
      answer: 0,
      explanation: "图 P5.5(e) 为电流并联负反馈，且 $u_O$ 与 $u_S$ 同相（故增益为正！）。深度负反馈下 $T_1$ 发射极交流电位近似虚地，故 $R_1$ 与 $R_2$ 并联对 $i_{c2}$ 分流：$\\dot{I}_f = \\frac{R_2}{R_1+R_2}\\dot{I}_{c2} \\approx \\frac{R_2}{R_1+R_2}\\dot{I}_{e2}$。由 $\\dot{I}_i \\approx \\dot{I}_f$ 及 $\\dot{I}_i \\approx \\frac{\\dot{U}_s}{R_s}$，得 $\\dot{I}_{e2} \\approx \\left(1+\\frac{R_1}{R_2}\\right)\\frac{\\dot{U}_s}{R_s}$。又 $\\dot{U}_o = \\dot{I}_{e2}(R_4 \\parallel R_L)$，从而 $\\dot{A}_{usf} \\approx \\left(1 + \\frac{R_1}{R_2}\\right)\\frac{R_4 \\parallel R_L}{R_s}$。",
      keyFormula: "$\\dot{A}_{if} \\approx 1+\\frac{R_1}{R_2},\\quad \\dot{A}_{usf} \\approx \\left(1 + \\frac{R_1}{R_2}\\right)\\frac{R_4 \\parallel R_L}{R_s}$"
    },
    {
      id: "c5-q44",
      chapter: 5,
      sourceId: "c5-p5-9",
      sourceLabel: "习题 5.9(e) · 参数变式",
      isHomeworkCore: true,
      variantTag: "参数变式",
      type: "fill",
      difficulty: 3,
      stem: "在图 P5.5(e) 所示电路中，设满足深度负反馈条件，已知 $R_s = 1\\text{ k}\\Omega$，$R_1 = 9\\text{ k}\\Omega$，$R_2 = 1\\text{ k}\\Omega$，$R_4 = 2\\text{ k}\\Omega$，$R_L = 2\\text{ k}\\Omega$，估算源电压放大倍数 $\\dot{A}_{usf}$：",
      images: ["assets/circuits/p5_5e.png"],
      imageCaption: "图 P5.5(e)",
      answer: {
        display: "10",
        unit: "",
        numValue: 10,
        tolerance: 0.15,
        aliases: ["10", "+10", "10.0"]
      },
      explanation: "代入图 P5.5(e) 深度负反馈估算式：$1 + \\frac{R_1}{R_2} = 1 + \\frac{9}{1} = 10$；$R_4 \\parallel R_L = 2\\text{ k}\\Omega \\parallel 2\\text{ k}\\Omega = 1\\text{ k}\\Omega$；故 $\\dot{A}_{usf} \\approx \\left(1 + \\frac{R_1}{R_2}\\right)\\frac{R_4 \\parallel R_L}{R_s} = 10 \\times \\frac{1\\text{ k}\\Omega}{1\\text{ k}\\Omega} = 10$（正号，同相输出）。",
      keyFormula: "$\\dot{A}_{usf} \\approx \\left(1 + \\frac{R_1}{R_2}\\right)\\frac{R_4 \\parallel R_L}{R_s}$"
    },
    {
      id: "c5-q45",
      chapter: 5,
      sourceId: "c5-p5-9",
      sourceLabel: "习题 5.9(f) · 大题改单选",
      isHomeworkCore: true,
      variantTag: "大题改单选",
      type: "single",
      difficulty: 3,
      stem: "假设图 P5.5(f) 满足深度负反馈条件，且 $R_2 + R_4 \\gg R_9$（电容 $C_2$ 对交流视为短路），严格计及 $R_7$ 在交流通路中的并联作用，其电压放大倍数 $\\dot{A}_{uf} = \\frac{\\dot{U}_o}{\\dot{U}_i}$ 的近似表达式为：",
      images: ["assets/circuits/p5_5f.png"],
      imageCaption: "图 P5.5(f)",
      options: [
        "$\\left(1 + \\frac{R_4}{R_2}\\right)\\frac{R_7 \\parallel R_8 \\parallel R_L}{R_9}$",
        "$-\\left(1 + \\frac{R_4}{R_2}\\right)\\frac{R_7 \\parallel R_8 \\parallel R_L}{R_9}$",
        "$-\\left(1 + \\frac{R_7}{R_3}\\right)$",
        "$-\\frac{R_4}{R_2}\\cdot\\frac{R_8 \\parallel R_L}{R_9}$"
      ],
      answer: 1,
      explanation: "图 P5.5(f) 为电流串联负反馈，三级共射总相移反相（故增益为负）。深度负反馈下 $\\dot{U}_{e1} \\approx \\dot{U}_i$；忽略 $i_{e1}$ 相对反馈电流的分流，由分压关系得 $\\dot{U}_{e3} \\approx \\left(1+\\frac{R_4}{R_2}\\right)\\dot{U}_{e1} \\approx \\left(1+\\frac{R_4}{R_2}\\right)\\dot{U}_i$。当 $R_2+R_4 \\gg R_9$ 时，$\\dot{I}_{c3} \\approx \\dot{I}_{e3} \\approx \\frac{\\dot{U}_{e3}}{R_9}$。在交流通路中，旁路电容 $C_2$ 将 $R_7$ 左端直接交流接地，因此 $T_3$ 集电极等效交流负载为 $R'_L = R_7 \\parallel R_8 \\parallel R_L$，输出电压 $\\dot{U}_o = -\\dot{I}_{c3}(R_7 \\parallel R_8 \\parallel R_L)$，从而 $\\dot{A}_{uf} \\approx -\\left(1 + \\frac{R_4}{R_2}\\right)\\frac{R_7 \\parallel R_8 \\parallel R_L}{R_9}$。（若满足 $R_7 \\gg R_8 \\parallel R_L$，则可进一步近似为 $-\\left(1 + \\frac{R_4}{R_2}\\right)\\frac{R_8 \\parallel R_L}{R_9}$。）",
      keyFormula: "$\\dot{A}_{uf} \\approx -\\left(1 + \\frac{R_4}{R_2}\\right)\\frac{R_7 \\parallel R_8 \\parallel R_L}{R_9}\\quad (R_2+R_4 \\gg R_9)$"
    },
    {
      id: "c5-q46",
      chapter: 5,
      sourceId: "c5-p5-9",
      sourceLabel: "习题 5.9(f) · 参数变式",
      isHomeworkCore: true,
      variantTag: "参数变式",
      type: "fill",
      difficulty: 3,
      stem: "在图 P5.5(f) 中，设满足深度负反馈条件，已知 $R_2 = 2\\text{ k}\\Omega$，$R_4 = 18\\text{ k}\\Omega$，$R_9 = 100\\ \\Omega\\ (0.1\\text{ k}\\Omega)$，$R_8 = 2\\text{ k}\\Omega$，$R_L = 2\\text{ k}\\Omega$，且满足 $R_2+R_4 \\gg R_9$ 与 $R_7 \\gg R_8 \\parallel R_L$。按工程近似公式估算闭环电压放大倍数 $\\dot{A}_{uf}$（含正负号）：",
      images: ["assets/circuits/p5_5f.png"],
      imageCaption: "图 P5.5(f)",
      answer: {
        display: "-100",
        unit: "",
        numValue: -100,
        tolerance: 1,
        aliases: ["-100", "-100.0", "-100.5"]
      },
      explanation: "在交流通路中，$C_2$ 将 $R_7$ 左端接地，故 $T_3$ 集电极交流负载严格为 $R'_L = R_7 \\parallel R_8 \\parallel R_L$；因题设 $R_7 \\gg R_8 \\parallel R_L$，有 $R'_L \\approx R_8 \\parallel R_L = 2\\text{ k}\\Omega \\parallel 2\\text{ k}\\Omega = 1\\text{ k}\\Omega$。又 $1 + \\frac{R_4}{R_2} = 1 + \\frac{18}{2} = 10$，代入近似式得 $\\dot{A}_{uf} \\approx -10 \\times \\frac{1\\text{ k}\\Omega}{0.1\\text{ k}\\Omega} = -100$。（注：若进一步计入 $R_4+R_2$ 支路分流，得 $-\\left(\\frac{R_2+R_4}{R_2 R_9}+\\frac{1}{R_2}\\right)(R_7 \\parallel R_8 \\parallel R_L) \\approx -100.5$，两者误差仅 $0.5\\%$。）",
      keyFormula: "$\\dot{A}_{uf} \\approx -\\left(1 + \\frac{R_4}{R_2}\\right)\\frac{R_7 \\parallel R_8 \\parallel R_L}{R_9}$"
    },
    {
      id: "c5-q47",
      chapter: 5,
      sourceId: "c5-p5-9",
      sourceLabel: "习题 5.9 · 概念辨析",
      isHomeworkCore: true,
      variantTag: "概念辨析",
      type: "single",
      difficulty: 2,
      stem: "在深度负反馈条件（$|1 + \\dot{A}\\dot{F}| \\gg 1$）下，四种组态的闭环放大倍数均可由 $\\dot{A}_f \\approx \\frac{1}{\\dot{F}}$ 估算。下列关于四种反馈系数 $\\dot{F}$ 量纲的配对完全正确的是：",
      images: [],
      options: [
        "电压串联：无量纲；电流并联：无量纲；电压并联：电导（$\\Omega^{-1}$）；电流串联：电阻（$\\Omega$）",
        "电压串联：电阻（$\\Omega$）；电流并联：电导（$\\Omega^{-1}$）；电压并联：无量纲；电流串联：无量纲",
        "四种反馈系数 $\\dot{F}$ 均无量纲",
        "电压并联：电阻（$\\Omega$）；电流串联：电导（$\\Omega^{-1}$）；其余无量纲"
      ],
      answer: 0,
      explanation: "由定义 $\\dot{F} = \\dot{X}_f / \\dot{X}_o$：① 电压串联 $F_u = \\dot{U}_f/\\dot{U}_o$（无量纲）；② 电流并联 $F_i = \\dot{I}_f/\\dot{I}_o$（无量纲）；③ 电压并联 $F_g = \\dot{I}_f/\\dot{U}_o$（电导，单位 $\\text{S}$ 或 $\\Omega^{-1}$），对应互阻增益 $A_{rf} = \\dot{U}_o/\\dot{I}_i \\approx 1/F_g$（单位 $\\Omega$）；④ 电流串联 $F_r = \\dot{U}_f/\\dot{I}_o$（电阻，单位 $\\Omega$），对应互导增益 $A_{gf} = \\dot{I}_o/\\dot{U}_i \\approx 1/F_r$（单位 $\\text{S}$）。",
      keyFormula: "$F_u=\\frac{\\dot{U}_f}{\\dot{U}_o},\\; F_i=\\frac{\\dot{I}_f}{\\dot{I}_o},\\; F_g=\\frac{\\dot{I}_f}{\\dot{U}_o}\\;(\\text{S}),\\; F_r=\\frac{\\dot{U}_f}{\\dot{I}_o}\\;(\\Omega)$"
    },

    // =========================================================================
    // c5-p5-10 习题 5.10：同相比例运放电路 + 全4种故障分析 + 限幅变式（8题）
    // =========================================================================
    {
      id: "c5-q48",
      chapter: 5,
      sourceId: "c5-p5-10",
      sourceLabel: "习题 5.10 · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 1,
      stem: "图 P5.10 所示集成运放电路引入了哪种组态的负反馈？在理想运放条件下其输入电阻 $R_{if}$ 趋近于多少？",
      images: ["assets/circuits/p5_10.png"],
      imageCaption: "图 P5.10",
      options: [
        "电压并联负反馈，$R_{if} \\to 0$",
        "电压串联负反馈，$R_{if} = R_1 + R_2 = 110\\text{ k}\\Omega$",
        "电流串联负反馈，$R_{if} \\to \\infty$",
        "电压串联负反馈，$R_{if} \\to \\infty$"
      ],
      answer: 3,
      explanation: "该电路为典型的同相比例运算电路：输出电压 $u_O$ 经 $R_2, R_1$ 分压反馈至反相端，与同相端输入电压 $u_I$ 串联比较，故为**电压串联负反馈**。串联负反馈使输入电阻极大提高，理想运放条件下 $R_{if} \\to \\infty$。",
      keyFormula: "$\\text{同相比例电路} \\Rightarrow \\text{电压串联负反馈},\\; R_{if} \\to \\infty$"
    },
    {
      id: "c5-q49",
      chapter: 5,
      sourceId: "c5-p5-10",
      sourceLabel: "习题 5.10 · 大题改填空",
      isHomeworkCore: true,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 1,
      stem: "在图 P5.10 所示电路中，已知运放最大输出电压幅值 $\\pm U_{OM} = \\pm 14\\text{ V}$，$R_1 = 10\\text{ k}\\Omega$，$R_2 = 100\\text{ k}\\Omega$。当电路正常且输入 $u_I = 1\\text{ V}$ 时，输出电压 $u_O$ 为多少？",
      images: ["assets/circuits/p5_10.png"],
      imageCaption: "图 P5.10",
      answer: {
        display: "11 V",
        unit: "V",
        numValue: 11,
        tolerance: 0.05,
        aliases: ["11", "+11", "11V", "11 V", "+11V"]
      },
      explanation: "正常情况下为同相比例放大电路，闭环电压放大倍数 $A_{uf} = 1 + \\frac{R_2}{R_1} = 1 + \\frac{100}{10} = 11$。当 $u_I = 1\\text{ V}$ 时，$u_O = 11 \\times 1\\text{ V} = 11\\text{ V}$，未超过最大不失真输出幅值 $+14\\text{ V}$，运放工作在线性区。",
      keyFormula: "$u_O = \\left(1 + \\frac{R_2}{R_1}\\right)u_I$"
    },
    {
      id: "c5-q50",
      chapter: 5,
      sourceId: "c5-p5-10",
      sourceLabel: "习题 5.10 · 故障诊断",
      isHomeworkCore: true,
      variantTag: "故障诊断",
      type: "fill",
      difficulty: 2,
      stem: "在图 P5.10 所示电路中（$\\pm U_{OM} = \\pm 14\\text{ V}$，$u_I = 1\\text{ V}$），若发生 **$R_1$ 开路**故障，则此时输出电压 $u_O$ 变为多少？",
      images: ["assets/circuits/p5_10.png"],
      imageCaption: "图 P5.10",
      answer: {
        display: "1 V",
        unit: "V",
        numValue: 1,
        tolerance: 0.05,
        aliases: ["1", "+1", "1V", "1 V", "+1V"]
      },
      explanation: "当 $R_1$ 开路（$R_1 \\to \\infty$）时，反相端对地断路，流过 $R_2$ 的电流为零（运放虚断），$R_2$ 上无压降，即 $u_O = u_- \\approx u_+ = u_I$。电路退化为**电压跟随器**（$A_{uf} = 1 + R_2/\\infty = 1$），故 $u_O = 1\\text{ V}$。",
      keyFormula: "$R_1 \\to \\infty \\Rightarrow u_O = u_- \\approx u_+ = u_I$"
    },
    {
      id: "c5-q51",
      chapter: 5,
      sourceId: "c5-p5-10",
      sourceLabel: "习题 5.10 · 故障诊断",
      isHomeworkCore: true,
      variantTag: "故障诊断",
      type: "fill",
      difficulty: 2,
      stem: "在图 P5.10 所示电路中（$\\pm U_{OM} = \\pm 14\\text{ V}$，$u_I = 1\\text{ V}$），若发生 **$R_1$ 短路**故障，则此时输出电压 $u_O$ 变为多少？",
      images: ["assets/circuits/p5_10.png"],
      imageCaption: "图 P5.10",
      answer: {
        display: "+14 V",
        unit: "V",
        numValue: 14,
        tolerance: 0.1,
        aliases: ["14", "+14", "14V", "+14V", "+14 V", "14 V"]
      },
      explanation: "当 $R_1$ 短路时，运放反相输入端直接接地（$u_- = 0$），反馈信号无法作用到反相端，电路失去负反馈变为**开环比较器**！此时 $u_+ = u_I = 1\\text{ V} > u_- = 0\\text{ V}$，运放正向饱和，输出 $u_O = +U_{OM} = +14\\text{ V}$。",
      keyFormula: "$R_1 = 0 \\Rightarrow u_- = 0\\;(\\text{开环}),\\; u_+ > u_- \\Rightarrow u_O = +U_{OM}$"
    },
    {
      id: "c5-q52",
      chapter: 5,
      sourceId: "c5-p5-10",
      sourceLabel: "习题 5.10 · 故障诊断",
      isHomeworkCore: true,
      variantTag: "故障诊断",
      type: "fill",
      difficulty: 2,
      stem: "在图 P5.10 所示电路中（$\\pm U_{OM} = \\pm 14\\text{ V}$，$u_I = 1\\text{ V}$），若发生 **$R_2$ 开路**故障，则此时输出电压 $u_O$ 变为多少？",
      images: ["assets/circuits/p5_10.png"],
      imageCaption: "图 P5.10",
      answer: {
        display: "+14 V",
        unit: "V",
        numValue: 14,
        tolerance: 0.1,
        aliases: ["14", "+14", "14V", "+14V", "+14 V", "14 V"]
      },
      explanation: "当反馈电阻 $R_2$ 开路时，反馈通路彻底断开，电路处于**开环**状态；反相端经 $R_1$ 接地且虚断无电流，故 $u_- = 0\\text{ V}$。因为 $u_+ = 1\\text{ V} > u_- = 0\\text{ V}$，运放正向饱和，输出 $u_O = +U_{OM} = +14\\text{ V}$。",
      keyFormula: "$R_2 \\to \\infty \\Rightarrow \\text{反馈断开（开环）},\\; u_+ > u_- \\Rightarrow u_O = +U_{OM}$"
    },
    {
      id: "c5-q53",
      chapter: 5,
      sourceId: "c5-p5-10",
      sourceLabel: "习题 5.10 · 故障诊断",
      isHomeworkCore: true,
      variantTag: "故障诊断",
      type: "fill",
      difficulty: 2,
      stem: "在图 P5.10 所示电路中（$\\pm U_{OM} = \\pm 14\\text{ V}$，$u_I = 1\\text{ V}$），若发生 **$R_2$ 短路**故障，则此时输出电压 $u_O$ 变为多少？",
      images: ["assets/circuits/p5_10.png"],
      imageCaption: "图 P5.10",
      answer: {
        display: "1 V",
        unit: "V",
        numValue: 1,
        tolerance: 0.05,
        aliases: ["1", "+1", "1V", "1 V", "+1V"]
      },
      explanation: "当 $R_2$ 短路（$R_2 = 0$）时，输出端直接连回反相输入端，构成反馈系数 $F = 1$ 的**电压跟随器**（$R_1$ 仅成为输出端的并联负载电阻）。故 $A_{uf} = 1 + 0/R_1 = 1$，$u_O = u_I = 1\\text{ V}$。",
      keyFormula: "$R_2 = 0 \\Rightarrow u_O = u_- \\approx u_+ = u_I$"
    },
    {
      id: "c5-q54",
      chapter: 5,
      sourceId: "c5-p5-10",
      sourceLabel: "习题 5.10 · 参数变式",
      isHomeworkCore: true,
      variantTag: "参数变式",
      type: "fill",
      difficulty: 2,
      stem: "在图 P5.10 所示正常电路中（$R_1 = 10\\text{ k}\\Omega$，$R_2 = 100\\text{ k}\\Omega$，运放最大输出电压幅值 $\\pm U_{OM} = \\pm 14\\text{ V}$），当输入直流电压改为 $u_I = -1.5\\text{ V}$ 时，实际输出电压 $u_O$ 为多少（含正负号）？",
      images: ["assets/circuits/p5_10.png"],
      imageCaption: "图 P5.10",
      answer: {
        display: "-14 V",
        unit: "V",
        numValue: -14,
        tolerance: 0.1,
        aliases: ["-14", "-14V", "-14 V"]
      },
      explanation: "按线性比例公式计算：$u_O' = 11 \\times (-1.5\\text{ V}) = -16.5\\text{ V}$。由于 $|u_O'| = 16.5\\text{ V}$ 超过了运放的最大输出电压幅值 $U_{OM} = 14\\text{ V}$，运放进入**负向饱和限幅区**，因此实际输出电压被钳位在 $-14\\text{ V}$！考试中切忌忘记检查饱和限幅。",
      keyFormula: "$|A_{uf} u_I| > U_{OM} \\Rightarrow u_O = \\pm U_{OM}$"
    },
    {
      id: "c5-q55",
      chapter: 5,
      sourceId: "c5-p5-10",
      sourceLabel: "习题 5.10 · 故障诊断",
      isHomeworkCore: true,
      variantTag: "故障诊断",
      type: "multi",
      difficulty: 2,
      stem: "在图 P5.10 电路中（输入 $u_I = 1\\text{ V}$），若万用表测得输出电压从正常的 $11\\text{ V}$ 异常跌落为 $1\\text{ V}$，可能是以下哪些单一电阻故障引起的？",
      images: ["assets/circuits/p5_10.png"],
      imageCaption: "图 P5.10",
      options: [
        "$R_1$ 开路",
        "$R_1$ 短路",
        "$R_2$ 开路",
        "$R_2$ 短路"
      ],
      answer: [0, 3],
      explanation: "$u_O = 1\\text{ V} = u_I$ 说明电路退化为电压跟随器（$A_{uf} = 1 + R_2/R_1 = 1 \\iff R_2/R_1 = 0$）：**$R_1$ 开路**（$R_1\\to\\infty$）或 **$R_2$ 短路**（$R_2=0$）均会使电路变为电压跟随器；而 $R_1$ 短路或 $R_2$ 开路均使电路开环饱和，输出 $+14\\text{ V}$。",
      keyFormula: "$A_{uf} = 1+\\frac{R_2}{R_1} = 1 \\iff R_1 \\to \\infty\\;\\text{或}\\;R_2 = 0$"
    },

    // =========================================================================
    // c5-p5-11 习题 5.11：负反馈稳定性设计计算 + 参数变式（5题）
    // =========================================================================
    {
      id: "c5-q56",
      chapter: 5,
      sourceId: "c5-p5-11",
      sourceLabel: "习题 5.11 · 大题改填空",
      isHomeworkCore: true,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 2,
      stem: "设计一电压串联负反馈放大电路，要求闭环电压放大倍数 $A_{uf} = 20$，且当开环放大倍数相对变化 $\\frac{\\Delta A_u}{A_u} = 1\\%$ 时，闭环放大倍数相对变化不超过 $\\frac{\\Delta A_{uf}}{A_{uf}} = 0.01\\%$。则该电路所需的**反馈深度** $1 + A_u F$ 应为多少？",
      images: [],
      answer: {
        display: "100",
        unit: "",
        numValue: 100,
        tolerance: 0.5,
        aliases: ["100", "100.0"]
      },
      explanation: "负反馈放大电路的增益稳定性关系为 $\\frac{\\Delta A_{uf}}{A_{uf}} = \\frac{1}{1 + A_u F}\\frac{\\Delta A_u}{A_u}$。代入题设数据：$1 + A_u F = \\frac{\\Delta A_u / A_u}{\\Delta A_{uf} / A_{uf}} = \\frac{1\\%}{0.01\\%} = 100$。",
      keyFormula: "$\\frac{\\Delta A_{uf}}{A_{uf}} = \\frac{1}{1+A_u F}\\frac{\\Delta A_u}{A_u}$"
    },
    {
      id: "c5-q57",
      chapter: 5,
      sourceId: "c5-p5-11",
      sourceLabel: "习题 5.11 · 大题改填空",
      isHomeworkCore: true,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 2,
      stem: "接习题 5.11：要求闭环放大倍数 $A_{uf} = 20$，且反馈深度 $1 + A_u F = 100$，则基本放大电路必须具备的**开环电压放大倍数** $A_u$ 为多少？",
      images: [],
      answer: {
        display: "2000",
        unit: "",
        numValue: 2000,
        tolerance: 10,
        aliases: ["2000", "2×10^3", "2e3"]
      },
      explanation: "由负反馈基本方程 $A_{uf} = \\frac{A_u}{1 + A_u F}$，解得开环电压放大倍数 $A_u = (1 + A_u F)A_{uf} = 100 \\times 20 = 2000$。",
      keyFormula: "$A_{uf} = \\frac{A_u}{1 + A_u F} \\Rightarrow A_u = (1+A_u F)A_{uf}$"
    },
    {
      id: "c5-q58",
      chapter: 5,
      sourceId: "c5-p5-11",
      sourceLabel: "习题 5.11 · 大题改填空",
      isHomeworkCore: true,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 2,
      stem: "接习题 5.11：已知开环放大倍数 $A_u = 2000$，反馈深度 $1 + A_u F = 100$（$A_{uf} = 20$），求所需的反馈系数 $F$（填精确值或深度负反馈估算值均可）：",
      images: [],
      answer: {
        display: "0.0495（≈0.05）",
        unit: "",
        numValue: 0.0495,
        tolerance: 0.001,
        aliases: ["0.0495", "0.05", "1/20"]
      },
      explanation: "精确计算：由 $1 + A_u F = 100$ 得 $A_u F = 99$，故 $F = \\frac{99}{2000} = 0.0495$。若按深度负反馈（$1 + A_u F = 100 \\gg 1$）近似估算，则 $F \\approx \\frac{1}{A_{uf}} = \\frac{1}{20} = 0.05$，两者相对误差仅 $1\\%$。",
      keyFormula: "$F = \\frac{(1+A_u F)-1}{A_u} \\approx \\frac{1}{A_{uf}}$"
    },
    {
      id: "c5-q59",
      chapter: 5,
      sourceId: "c5-p5-11",
      sourceLabel: "习题 5.11 · 大题改填空",
      isHomeworkCore: true,
      variantTag: "大题改填空",
      type: "fill",
      difficulty: 2,
      stem: "接习题 5.11：若选用理想集成运放构成的**同相比例电路**实现 $A_{uf} = 20$（$R_1$ 接反相端与地之间，$R_2$ 接反相端与输出端之间），选定 $R_1 = 10\\text{ k}\\Omega$，则反馈电阻 $R_2$ 应取多少？",
      images: [],
      answer: {
        display: "190 kΩ",
        unit: "kΩ",
        numValue: 190,
        tolerance: 0.5,
        aliases: ["190", "190k", "190kΩ", "190 kΩ"]
      },
      explanation: "理想运放同相比例电路的电压放大倍数为 $A_{uf} = 1 + \\frac{R_2}{R_1} = 20$，解得 $\\frac{R_2}{R_1} = 19$。已知 $R_1 = 10\\text{ k}\\Omega$，故 $R_2 = 19 \\times 10\\text{ k}\\Omega = 190\\text{ k}\\Omega$。（工程设计中还可在同相输入端串联平衡电阻 $R' = R_1 \\parallel R_2 = 9.5\\text{ k}\\Omega$。）",
      keyFormula: "$A_{uf} = 1 + \\frac{R_2}{R_1} \\Rightarrow R_2 = (A_{uf}-1)R_1$"
    },
    {
      id: "c5-q60",
      chapter: 5,
      sourceId: "c5-p5-11",
      sourceLabel: "习题 5.11 · 参数变式",
      isHomeworkCore: true,
      variantTag: "参数变式",
      type: "fill",
      difficulty: 3,
      stem: "某电压串联负反馈放大电路的开环电压放大倍数 $A_u = 1000$，闭环电压放大倍数 $A_{uf} = 50$。若环境温度变化导致开环增益产生 $\\frac{\\Delta A_u}{A_u} = 10\\%$ 的相对变化，则闭环增益的相对变化 $\\frac{\\Delta A_{uf}}{A_{uf}}$ 约为多少？",
      images: [],
      answer: {
        display: "0.5%",
        unit: "%",
        numValue: 0.5,
        tolerance: 0.02,
        aliases: ["0.5", "0.5%", "0.50"]
      },
      explanation: "先求反馈深度：$1 + A_u F = \\frac{A_u}{A_{uf}} = \\frac{1000}{50} = 20$。由此得闭环增益相对变化 $\\frac{\\Delta A_{uf}}{A_{uf}} = \\frac{1}{1 + A_u F}\\frac{\\Delta A_u}{A_u} = \\frac{10\\%}{20} = 0.5\\%$。",
      keyFormula: "$1+A_u F = \\frac{A_u}{A_{uf}},\\quad \\frac{\\Delta A_{uf}}{A_{uf}} = \\frac{1}{1+A_u F}\\frac{\\Delta A_u}{A_u}$"
    },

    // =========================================================================
    // c5-p5-13 习题 5.13：集成运放 I-V / V-I / V-V / I-I 转换拓扑选择（4题）
    // =========================================================================
    {
      id: "c5-q61",
      chapter: 5,
      sourceId: "c5-p5-13",
      sourceLabel: "习题 5.13(1) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 1,
      stem: "用集成运放设计一个**电流—电压转换电路**（$I\\text{-}V$ 转换，输入电流 $i_I$ 转换为稳定输出电压 $u_O = -i_I R_f$，要求极低输入电阻与极低输出电阻），应引入：",
      images: [],
      options: [
        "电压串联负反馈（同相输入）",
        "电压并联负反馈（反相输入，$R_f$ 跨接输出与反相端）",
        "电流串联负反馈（负载接在反馈回路）",
        "电流并联负反馈（反相输入，负载接反馈分流网）"
      ],
      answer: 1,
      explanation: "$I\\text{-}V$ 转换器本质是**流控电压源（CCVS）**：输入端需极低输入电阻以无损接收输入电流（$\\Rightarrow$ **并联**负反馈），输出端需极低输出电阻以稳定输出电压（$\\Rightarrow$ **电压**负反馈）。故应引入**电压并联负反馈**，即反相输入且 $R_f$ 跨接在输出端与反相端之间，深度负反馈下 $u_O = -i_I R_f$。",
      keyFormula: "$I\\text{-}V\\text{ 转换（CCVS）} \\iff \\text{电压并联负反馈},\\; u_O = -i_I R_f$"
    },
    {
      id: "c5-q62",
      chapter: 5,
      sourceId: "c5-p5-13",
      sourceLabel: "习题 5.13(2) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "用集成运放设计一个**电压—电流转换电路**（$V\\text{-}I$ 转换，要求极高输入电阻、负载电流 $i_L = u_I / R$ 不随 $R_L$ 变化），应引入：",
      images: [],
      options: [
        "电压串联负反馈",
        "电压并联负反馈",
        "电流串联负反馈（同相输入，负载串接于输出与反相端之间）",
        "电流并联负反馈"
      ],
      answer: 2,
      explanation: "$V\\text{-}I$ 转换器本质是**压控电流源（VCCS）**：输入端要求极高输入电阻（$\\Rightarrow$ **串联**负反馈），输出端要求极高输出电阻以恒定输出电流（$\\Rightarrow$ **电流**负反馈）。典型实现为同相输入、负载 $R_L$ 接在输出端与反相端之间、反相端经采样电阻 $R$ 接地，则 $i_L = u_-/R = u_I/R$。",
      keyFormula: "$V\\text{-}I\\text{ 转换（VCCS）} \\iff \\text{电流串联负反馈},\\; i_L = \\frac{u_I}{R}$"
    },
    {
      id: "c5-q63",
      chapter: 5,
      sourceId: "c5-p5-13",
      sourceLabel: "习题 5.13(3) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 1,
      stem: "用集成运放构成一个具有**极高输入电阻**且能**稳定输出电压**的电压放大电路（$V\\text{-}V$ 转换 / 压控电压源），应选用的组态与电路是：",
      images: [],
      options: [
        "电压串联负反馈（同相比例运算电路）",
        "电压并联负反馈（反相比例运算电路）",
        "电流串联负反馈",
        "电流并联负反馈"
      ],
      answer: 0,
      explanation: "极高输入电阻需**串联**负反馈，稳定输出电压（极低输出电阻）需**电压**负反馈，两者组合为**电压串联负反馈**，对应的典型运放电路为同相比例运算电路（$u_O = (1 + R_f/R_1)u_I$）。",
      keyFormula: "$V\\text{-}V\\text{ 转换（VCVS）} \\iff \\text{电压串联负反馈（同相比例）}$"
    },
    {
      id: "c5-q64",
      chapter: 5,
      sourceId: "c5-p5-13",
      sourceLabel: "习题 5.13(4) · 原题重现",
      isHomeworkCore: true,
      variantTag: "原题重现",
      type: "single",
      difficulty: 2,
      stem: "用集成运放构成一个具有**很低输入电阻**且能**稳定输出电流**的电流放大电路（$I\\text{-}I$ 转换 / 流控电流源），应引入：",
      images: [],
      options: [
        "电压串联负反馈",
        "电压并联负反馈",
        "电流串联负反馈",
        "电流并联负反馈（反相输入，负载接输出端与反馈分流网络之间）"
      ],
      answer: 3,
      explanation: "很低输入电阻需**并联**负反馈（便于接收电流源信号），稳定输出电流（很高输出电阻）需**电流**负反馈，两者组合为**电流并联负反馈**。典型运放实现为同相端接地、输入电流 $i_I$ 流入反相端，负载 $R_L$ 接在运放输出端与反馈分流网络（$R_1$ 接地、$R_2$ 回接反相端）的公共节点之间。若取 $i_L$ 参考方向为由运放输出端流向该反馈节点，则 $i_L = -\\left(1 + \\frac{R_2}{R_1}\\right)i_I$；若取 $i_L$ 参考方向为由该反馈节点流入运放输出端，则 $i_L = +\\left(1 + \\frac{R_2}{R_1}\\right)i_I$。",
      keyFormula: "$I\\text{-}I$ 转换（CCCS）$\\iff$ 电流并联负反馈，$i_L = -\\left(1+\\frac{R_2}{R_1}\\right)i_I$（输出端流向反馈节点为正）"
    }
  ]);
})();
