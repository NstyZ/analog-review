(function () {
  window.ANALOG_DATA = window.ANALOG_DATA || {};
  window.ANALOG_DATA.questions = (window.ANALOG_DATA.questions || []).concat([
  {
    "id": "c3-q01",
    "chapter": 3,
    "sourceId": "c3-t2-3",
    "sourceLabel": "自测题 二(3) · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "single",
    "difficulty": 1,
    "stem": "差分放大电路的差模信号是两个输入端信号的（ ① ），共模信号是两个输入端信号的（ ② ）。",
    "options": [
      "① 平均值，② 差",
      "① 和，② 差",
      "① 差，② 平均值",
      "① 差，② 和"
    ],
    "answer": 2,
    "explanation": "按定义，任意一对输入信号 $u_{I1}, u_{I2}$ 可唯一分解为差模分量与共模分量：差模信号 $u_{Id} = u_{I1} - u_{I2}$（两输入端之差），共模信号 $u_{Ic} = \\frac{u_{I1} + u_{I2}}{2}$（两输入端之平均值）。",
    "keyFormula": "$u_{Id} = u_{I1} - u_{I2},\\quad u_{Ic} = \\frac{u_{I1} + u_{I2}}{2}$"
  },
  {
    "id": "c3-q02",
    "chapter": 3,
    "sourceId": "c3-t2-3",
    "sourceLabel": "自测题 二(3) · 参数变式",
    "isHomeworkCore": true,
    "variantTag": "参数变式",
    "type": "fill",
    "difficulty": 1,
    "stem": "若某差分放大电路两输入端所加电压分别为 $u_{I1} = 12\\text{ mV}$、$u_{I2} = 4\\text{ mV}$，求其共模输入电压 $u_{Ic}$（单位：$\\text{mV}$）。",
    "answer": {
      "display": "8 mV",
      "unit": "mV",
      "numValue": 8,
      "tolerance": 0.1,
      "aliases": [
        "8",
        "8.0",
        "8mV"
      ]
    },
    "explanation": "共模输入电压为两输入端信号的算术平均值：\n$$u_{Ic} = \\frac{u_{I1} + u_{I2}}{2} = \\frac{12 + 4}{2} = 8\\text{ mV}$$",
    "keyFormula": "$u_{Ic} = \\frac{u_{I1} + u_{I2}}{2}$"
  },
  {
    "id": "c3-q03",
    "chapter": 3,
    "sourceId": "c3-t2-3",
    "sourceLabel": "自测题 二(3) · 参数变式",
    "isHomeworkCore": true,
    "variantTag": "参数变式",
    "type": "fill",
    "difficulty": 1,
    "stem": "接上题，当两输入端信号为 $u_{I1} = 12\\text{ mV}$、$u_{I2} = 4\\text{ mV}$ 时，求差模输入电压 $u_{Id}$（单位：$\\text{mV}$）。",
    "answer": {
      "display": "8 mV",
      "unit": "mV",
      "numValue": 8,
      "tolerance": 0.1,
      "aliases": [
        "8",
        "8.0",
        "8mV"
      ]
    },
    "explanation": "差模输入电压为两输入端信号之差：\n$$u_{Id} = u_{I1} - u_{I2} = 12 - 4 = 8\\text{ mV}$$\n验证回代：$u_{I1} = u_{Ic} + \\frac{1}{2}u_{Id} = 8 + 4 = 12\\text{ mV}$，$u_{I2} = u_{Ic} - \\frac{1}{2}u_{Id} = 8 - 4 = 4\\text{ mV}$。",
    "keyFormula": "$u_{I1} = u_{Ic} + \\frac{u_{Id}}{2},\\; u_{I2} = u_{Ic} - \\frac{u_{Id}}{2}$"
  },
  {
    "id": "c3-q04",
    "chapter": 3,
    "sourceId": "c3-t2-3",
    "sourceLabel": "自测题 二(3) · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "judge",
    "difficulty": 2,
    "stem": "判断：若差分放大电路采用单端输入方式（$u_{I1} = +10\\text{ mV}$，$u_{I2} = 0\\text{ mV}$ 接地），该输入可等效分解为差模信号 $u_{Id} = 10\\text{ mV}$ 与共模信号 $u_{Ic} = 5\\text{ mV}$ 的叠加。",
    "answer": true,
    "explanation": "正确。代入公式：$u_{Id} = u_{I1} - u_{I2} = 10 - 0 = 10\\text{ mV}$，$u_{Ic} = \\frac{10 + 0}{2} = 5\\text{ mV}$。可见单端输入同时包含差模和共模两种成分，只是恒流源式差放能强力抑制共模分量。",
    "keyFormula": "$\\text{单端输入 } (u_I, 0) \\Leftrightarrow u_{Id} = u_I,\\; u_{Ic} = \\frac{u_I}{2}$"
  },
  {
    "id": "c3-q05",
    "chapter": 3,
    "sourceId": "c3-t2-6",
    "sourceLabel": "自测题 二(6) · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "single",
    "difficulty": 1,
    "stem": "集成运算放大电路的输入级广泛采用差分放大电路，其最主要目的是为了（ ）。",
    "options": [
      "消除高频自激振荡",
      "增大最大输出功率",
      "降低电路的输入电阻",
      "减小温漂（抑制零点漂移）"
    ],
    "answer": 3,
    "explanation": "集成运放采用直接耦合，第一级的温度漂移（零点漂移）会被后续各级逐级放大，是影响直流精度的最主要矛盾。差分放大电路利用高度对称的两侧管子，将温度变化等效为共模信号并加以强烈抑制，从而有效减小温漂。",
    "keyFormula": "$\\text{输入级（差分放大）} \\Rightarrow \\text{抑制温漂、提高 } K_{CMR}$"
  },
  {
    "id": "c3-q06",
    "chapter": 3,
    "sourceId": "c3-t2-6",
    "sourceLabel": "自测题 二(6) · 多选综合",
    "isHomeworkCore": true,
    "variantTag": "多选综合",
    "type": "multi",
    "difficulty": 2,
    "stem": "除了有效抑制零点漂移外，对集成运放输入级通常还要求具备下列哪些性能？（ ）",
    "options": [
      "较高的输入电阻 $R_i$",
      "较高的共模抑制比 $K_{CMR}$",
      "较小的输入失调电压与输入偏置电流",
      "极低的输出电阻与极大的输出功率"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "输入级直接面向信号源，要求高输入电阻以减轻信号源负担、高 $K_{CMR}$ 以抑制共模干扰、低失调和低偏置以保证精度（A、B、C 正确）；低输出电阻和强带载能力是对**输出级**的要求（D 错误）。",
    "keyFormula": "$\\text{输入级要求：高 } R_i\\text{、高 } K_{CMR}\\text{、低温漂、低失调}$"
  },
  {
    "id": "c3-q07",
    "chapter": 3,
    "sourceId": "c3-t2-6",
    "sourceLabel": "自测题 二(6) · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "single",
    "difficulty": 2,
    "stem": "共模抑制比定义为 $K_{CMR} = \\left|\\frac{A_d}{A_c}\\right|$（常用分贝 $20\\lg\\left|\\frac{A_d}{A_c}\\right|$ 表示）。$K_{CMR}$ 数值越大，表明该差分放大电路（ ）。",
    "options": [
      "放大差模有用信号和抑制共模干扰/温漂的综合能力越强",
      "对共模信号的放大倍数越大",
      "输入电阻越小，越适合电流源驱动",
      "电路的对称性越差"
    ],
    "answer": 0,
    "explanation": "$K_{CMR} = |A_d / A_c|$ 越大，说明差模增益 $|A_d|$ 相对越大而共模增益 $|A_c|$ 相对越小，即放大有用差模信号、抑制无用共模信号和温漂的能力越强。理想差分放大电路 $A_c = 0$，$K_{CMR} \\to \\infty$。",
    "keyFormula": "$K_{CMR} = \\left|\\frac{A_d}{A_c}\\right|,\\; K_{CMR}(\\text{dB}) = 20\\lg\\left|\\frac{A_d}{A_c}\\right|$"
  },
  {
    "id": "c3-q08",
    "chapter": 3,
    "sourceId": "c3-t2-6",
    "sourceLabel": "自测题 二(6) · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "judge",
    "difficulty": 2,
    "stem": "判断：在差分放大电路中采用恒流源代替长尾公共发射极电阻 $R_e$，既能提供极高的交流等效电阻以强力抑制共模信号，又只需较低的直流压降而不必大幅提高负电源电压。",
    "answer": true,
    "explanation": "正确。若单纯增大阻值 $R_e$，维持同样静态电流 $I_E$ 就必须大幅提高 $-V_{EE}$；而晶体管恒流源具有“直流等效电阻小、交流动态电阻 $r_{ce}$ 极大”的优良特性，是集成运放差分级的标准配置。",
    "keyFormula": "$\\text{恒流源：} r_{ce} \\to \\infty \\Rightarrow A_c \\to 0,\\; K_{CMR} \\to \\infty$"
  },
  {
    "id": "c3-q09",
    "chapter": 3,
    "sourceId": "c3-t2-7",
    "sourceLabel": "自测题 二(7) · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "single",
    "difficulty": 1,
    "stem": "为获得足够大的开环电压放大倍数，集成运算放大电路的中间级多采用（ ）。",
    "options": [
      "共集放大电路",
      "共射放大电路",
      "共基放大电路",
      "互补乙类输出电路"
    ],
    "answer": 1,
    "explanation": "三种基本组态中，共射放大电路同时具备较大的电压放大倍数和电流放大倍数，且输入输出特性均衡，因此集成运放中间级几乎均采用以共射（常结合复合管与恒流源有源负载）为核心的放大电路。",
    "keyFormula": "$\\text{中间级：共射放大电路（提供主要电压增益）}$"
  },
  {
    "id": "c3-q10",
    "chapter": 3,
    "sourceId": "c3-t2-7",
    "sourceLabel": "自测题 二(7) · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "single",
    "difficulty": 2,
    "stem": "在集成运放中间级共射放大电路中，常采用恒流源作为有源负载来替代普通集电极电阻 $R_c$，其最主要目的是（ ）。",
    "options": [
      "把共射放大电路改造成共集放大电路",
      "降低该级的电压放大倍数以防止失真",
      "在不需高电源电压和过大芯片面积的前提下，获得极大交流等效负载电阻从而大幅提高单级电压增益",
      "实现输入与输出之间的直流隔离"
    ],
    "answer": 2,
    "explanation": "硅片上难以制作阻值达数百 $\\text{k}\\Omega$ 以上的高阻值电阻，且大电阻会消耗巨大直流压降。利用恒流源作有源负载，其动态内阻 $r_{ce}$ 极高，可使单级共射电压增益轻松达到数百至上千倍。",
    "keyFormula": "$|\\dot{A}_u| = \\frac{\\beta (r_{ce1} \\parallel r_{ce2})}{r_{be}} \\gg 1$"
  },
  {
    "id": "c3-q11",
    "chapter": 3,
    "sourceId": "c3-t2-7",
    "sourceLabel": "自测题 二(7) · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "judge",
    "difficulty": 1,
    "stem": "判断：集成运放的中间级常采用复合管构成共射放大电路，这既能显著提高中间级输入电阻以减轻对前级差分级的负载效应，又能增大电压放大倍数。",
    "answer": true,
    "explanation": "正确。复合管等效电流放大系数 $\\beta \\approx \\beta_1 \\beta_2$ 极大，对应输入电阻 $r_{be}$ 显著提高，从而减少对前级（输入级）的电流汲取，同时提升本级跨导与电压增益。",
    "keyFormula": "$\\beta_{\\text{复合}} \\approx \\beta_1 \\beta_2$"
  },
  {
    "id": "c3-q12",
    "chapter": 3,
    "sourceId": "c3-t2-7",
    "sourceLabel": "自测题 二(7) · 多选综合",
    "isHomeworkCore": true,
    "variantTag": "多选综合",
    "type": "multi",
    "difficulty": 2,
    "stem": "集成运算放大电路由四大基本功能模块组成，下列模块与其核心功能的对应关系中正确的有（ ）。",
    "options": [
      "输入级：多采用差分放大电路，用于抑制温漂、提供高输入电阻和高共模抑制比",
      "中间级：多采用共射放大电路（常含复合管与有源负载），提供绝大部分电压增益",
      "输出级：多采用互补对称输出电路，提供低输出电阻与强带负载能力",
      "偏置电路：多采用各种电流源电路，为各级提供稳定的静态工作电流"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "explanation": "以上四项完整准确地概括了通用型集成运放（如 F007 / $\\mu$A741）的四大组成部分及其核心设计分工。",
    "keyFormula": "$\\text{集成运放} = \\text{输入级} + \\text{中间级} + \\text{输出级} + \\text{偏置电路}$"
  },
  {
    "id": "c3-q13",
    "chapter": 3,
    "sourceId": "c3-t2-8",
    "sourceLabel": "自测题 二(8) · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "single",
    "difficulty": 1,
    "stem": "集成运算放大电路的末级（输出级）采用互补输出级，主要是为了实现（ ）。",
    "options": [
      "完全消除输入级的温度漂移",
      "极大的电压放大倍数",
      "极高的输入电阻",
      "带负载能力强（输出电阻低、最大不失真输出幅值大）"
    ],
    "answer": 3,
    "explanation": "互补输出级由一对特性对称的 NPN 管和 PNP 管按共集（射极输出）形式推挽工作，具有输出电阻很低、带负载能力强、正负半周输出电压动态范围宽和静态功耗小等优点。",
    "keyFormula": "$\\text{输出级（互补对称电路）} \\Rightarrow R_o \\downarrow,\\; \\text{带负载能力} \\uparrow$"
  },
  {
    "id": "c3-q14",
    "chapter": 3,
    "sourceId": "c3-t2-8",
    "sourceLabel": "自测题 二(8) · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "single",
    "difficulty": 2,
    "stem": "理想乙类（Class B）互补输出级在输出波形过零附近会出现交越失真，消除该失真的工程常用方法是（ ）。",
    "options": [
      "在两输出管基极之间设置适当静态偏置（如二极管或 $U_{BE}$ 倍增电路），使其工作在甲乙类",
      "增大电源电压 $\\pm V_{CC}$",
      "在输出端并联大电容将高频滤除",
      "将两只互补管都改为固定零偏置"
    ],
    "answer": 0,
    "explanation": "交越失真源于晶体管存在死区电压 $U_{\\text{on}}$（约 $0.5\\sim 0.7\\text{ V}$）。通过二极管或 $U_{BE}$ 倍增电路在两管基极间提供约 $2 U_{\\text{on}}$ 的直流偏压，使两管静态时处于微导通的**甲乙类（Class AB）**状态，即可有效消除交越失真。",
    "keyFormula": "$\\text{消除交越失真：乙类} \\to \\text{甲乙类（静态微导通）}$"
  },
  {
    "id": "c3-q15",
    "chapter": 3,
    "sourceId": "c3-t2-8",
    "sourceLabel": "自测题 二(8) · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "judge",
    "difficulty": 1,
    "stem": "判断：互补输出级中的 NPN 管与 PNP 管均按共集电极（射极输出）组态工作，因此该级的电压放大倍数接近于 $1$，主要起电流放大和功率驱动作用。",
    "answer": true,
    "explanation": "正确。两只互补管集电极分别接 $+V_{CC}$ 与 $-V_{CC}$（交流接地），信号从基极输入、发射极共同输出，属于推挽式射极跟随器，电压增益略小于 $1$，输出电阻极小。",
    "keyFormula": "$\\dot{A}_{u\\text{输出级}} \\lesssim 1$"
  },
  {
    "id": "c3-q16",
    "chapter": 3,
    "sourceId": "c3-t2-8",
    "sourceLabel": "自测题 二(8) · 多选综合",
    "isHomeworkCore": true,
    "variantTag": "多选综合",
    "type": "multi",
    "difficulty": 2,
    "stem": "下列性能指标中，属于对集成运放输出级基本设计要求的有（ ）。",
    "options": [
      "输出电阻 $R_o$ 尽可能小",
      "带负载能力强，能向负载提供足够大的输出电流",
      "最大不失真输出电压幅值大（接近电源轨）",
      "非线性失真（包括交越失真）尽可能小"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "explanation": "输出级直接驱动外部负载，上述四项（低 $R_o$、强带载、宽摆幅、低失真，外加过流保护）均为输出级的核心要求。",
    "keyFormula": "$\\text{输出级：低 } R_o\\text{、强带载、大动态、低失真}$"
  },
  {
    "id": "c3-q17",
    "chapter": 3,
    "sourceId": "c3-p3-3",
    "sourceLabel": "习题 3.3 · 大题改单选",
    "isHomeworkCore": true,
    "variantTag": "大题改单选",
    "type": "single",
    "difficulty": 1,
    "stem": "观察图 P3.3 中的基本放大电路 I（图 a）与电路 II（图 b），它们分别属于哪种基本组态？（ ）",
    "images": [
      "assets/circuits/p3_3.png"
    ],
    "imageCaption": "图 P3.3 基本放大电路 I、II 及其级联组合 (c)、(d)、(e)",
    "options": [
      "电路 I 为共集放大电路，电路 II 为共射放大电路",
      "电路 I 为分压式共射放大电路，电路 II 为共集放大电路（射极跟随器）",
      "电路 I 为共基放大电路，电路 II 为共射放大电路",
      "电路 I 和电路 II 均为共射放大电路"
    ],
    "answer": 1,
    "explanation": "电路 I（图 a）从基极输入、集电极输出且射极旁路电容接地，是典型的分压式射极偏置共射放大电路（大电压增益、中等 $R_i$、较大 $R_o$）；电路 II（图 b）从基极输入、发射极输出，是典型的共集放大电路（高 $R_i$、$A_u \\approx 1$、极小 $R_o$）。",
    "keyFormula": "$\\text{I：共射（大 }|A_u|\\text{）；II：共集（大 }R_i\\text{、小 }R_o\\text{）}$"
  },
  {
    "id": "c3-q18",
    "chapter": 3,
    "sourceId": "c3-p3-3",
    "sourceLabel": "习题 3.3(1) · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "multi",
    "difficulty": 2,
    "stem": "在图 P3.3 所示的三种多级组合电路 (c) I–II、(d) II–I、(e) II–I–II 中，输入电阻 $R_i$ 较大的有（ ）。",
    "images": [
      "assets/circuits/p3_3.png"
    ],
    "imageCaption": "图 P3.3 多级放大电路组合 (c)、(d)、(e)",
    "options": [
      "图 (c)（I–II 级联）",
      "图 (d)（II–I 级联）",
      "图 (e)（II–I–II 级联）"
    ],
    "answer": [
      1,
      2
    ],
    "explanation": "多级放大电路的总输入电阻取决于第一级（输入级）。图 (d) 和图 (e) 均以高输入电阻的共集电路 II 作为输入级，因此输入电阻较大；图 (c) 以共射电路 I 作输入级，输入电阻相对较小。",
    "keyFormula": "$R_{i\\text{总}} = R_{i1}$"
  },
  {
    "id": "c3-q19",
    "chapter": 3,
    "sourceId": "c3-p3-3",
    "sourceLabel": "习题 3.3(2) · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "multi",
    "difficulty": 2,
    "stem": "在图 P3.3 所示的三种多级组合电路 (c) I–II、(d) II–I、(e) II–I–II 中，输出电阻 $R_o$ 较小的有（ ）。",
    "images": [
      "assets/circuits/p3_3.png"
    ],
    "imageCaption": "图 P3.3 多级放大电路组合 (c)、(d)、(e)",
    "options": [
      "图 (c)（I–II 级联）",
      "图 (d)（II–I 级联）",
      "图 (e)（II–I–II 级联）"
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "多级放大电路的总输出电阻取决于最后一级（输出级）。图 (c) 和图 (e) 均以低输出电阻的共集电路 II 作为输出级，因此输出电阻较小、带载能力强；图 (d) 以共射电路 I 作输出级，输出电阻较大（约为 $R_c$）。",
    "keyFormula": "$R_{o\\text{总}} = R_{on}$"
  },
  {
    "id": "c3-q20",
    "chapter": 3,
    "sourceId": "c3-p3-3",
    "sourceLabel": "习题 3.3(3) · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "single",
    "difficulty": 2,
    "stem": "在相同信号源（含内阻 $R_s$）与相同负载电阻 $R_L$ 条件下，图 P3.3 中 (c)、(d)、(e) 三种多级组合电路里，源电压放大倍数 $|\\dot{A}_{us}| = |\\dot{U}_o / \\dot{U}_s|$ 最大的是（ ）。",
    "images": [
      "assets/circuits/p3_3.png"
    ],
    "imageCaption": "图 P3.3 多级放大电路组合 (c)、(d)、(e)",
    "options": [
      "图 (d)（II–I 两级级联）",
      "图 (c)（I–II 两级级联）",
      "图 (e)（II–I–II 三级级联）",
      "三者的 $|\\dot{A}_{us}|$ 完全相等"
    ],
    "answer": 2,
    "explanation": "源电压放大倍数 $\\dot{A}_{us} = \\frac{R_i}{R_s + R_i} \\dot{A}_u$。图 (e) 在输入端用共集级 II 提高 $R_i$ 以减小 $R_s$ 的输入分压衰减，在输出端用共集级 II 隔离小负载 $R_L$ 以避免中间共射级 I 的增益下降，两头兼顾，故 $|\\dot{A}_{us}|$ 最大。",
    "keyFormula": "$\\dot{A}_{us} = \\frac{R_{i1}}{R_s + R_{i1}} \\cdot \\dot{A}_{u1} \\cdot \\dot{A}_{u2} \\cdot \\dot{A}_{u3}$"
  },
  {
    "id": "c3-q21",
    "chapter": 3,
    "sourceId": "c3-p3-3",
    "sourceLabel": "习题 3.3 · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "single",
    "difficulty": 2,
    "stem": "在图 P3.3(e) 所示 II–I–II 三级放大电路中，第一级 II 和第三级 II 的电压放大倍数都略小于 $1$，加入这两级的主要作用分别是（ ）。",
    "images": [
      "assets/circuits/p3_3.png"
    ],
    "imageCaption": "图 P3.3(e) II–I–II 三级放大电路",
    "options": [
      "两级都是冗余设计，去掉后 $|\\dot{A}_{us}|$ 反而会增大",
      "第一级提供主要电压增益；第三级用来将信号反相 $180^\\circ$",
      "第一级用来滤除直流电源纹波；第三级用来提高输入电阻",
      "第一级提高总输入电阻减小信号源衰减；第三级作为阻抗变换/缓冲级减轻 $R_L$ 对中间级 I 的负载效应"
    ],
    "answer": 3,
    "explanation": "共集电路虽不放大电压，但起到极佳的阻抗匹配与缓冲作用：置前级提高 $R_i$ 减少 $R_s$ 分压损失；置末级降低 $R_o$ 并将小负载 $R_L$ 放大 $(1+\\beta)$ 倍后呈现给前级共射级 I，使共射级 I 的增益得以充分发挥。",
    "keyFormula": "$R'_{L\\text{中间}} = R_c \\parallel R_{i3} \\gg R_c \\parallel R_L$"
  },
  {
    "id": "c3-q22",
    "chapter": 3,
    "sourceId": "c3-p3-3",
    "sourceLabel": "习题 3.3 · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "judge",
    "difficulty": 2,
    "stem": "判断：计算多级放大电路的总电压放大倍数时，只需把各级单独测得的**空载**电压放大倍数直接相乘即可。",
    "answer": false,
    "explanation": "错误。多级放大电路中，后一级的输入电阻 $R_{i(k+1)}$ 是前一级的交流负载电阻，直接影响前一级的放大倍数；因此总电压放大倍数等于各级**计入后级输入电阻作为负载时**的电压放大倍数之积。",
    "keyFormula": "$\\dot{A}_u = \\prod_{k=1}^{n} \\dot{A}_{uk}\\text{（计及后级负载 } R_{i(k+1)}\\text{）}$"
  },
  {
    "id": "c3-q23",
    "chapter": 3,
    "sourceId": "c3-p3-6",
    "sourceLabel": "习题 3.6 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 1,
    "stem": "如图所示恒流源式单端输出差分放大电路，已知输入直流信号 $u_{I1} = 20\\text{ mV}$、$u_{I2} = 10\\text{ mV}$。求共模输入信号 $u_{Ic}$（单位：$\\text{mV}$）。",
    "images": [
      "assets/circuits/p3_6.png"
    ],
    "imageCaption": "图 P3.6 恒流源式单端输出差分放大电路",
    "answer": {
      "display": "15 mV",
      "unit": "mV",
      "numValue": 15,
      "tolerance": 0.1,
      "aliases": [
        "15",
        "15.0",
        "15mV"
      ]
    },
    "explanation": "共模输入电压为两输入端电压的平均值：\n$$u_{Ic} = \\frac{u_{I1} + u_{I2}}{2} = \\frac{20 + 10}{2} = 15\\text{ mV}$$",
    "keyFormula": "$u_{Ic} = \\frac{u_{I1} + u_{I2}}{2}$"
  },
  {
    "id": "c3-q24",
    "chapter": 3,
    "sourceId": "c3-p3-6",
    "sourceLabel": "习题 3.6 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 1,
    "stem": "在图 P3.6 差分放大电路中，已知 $u_{I1} = 20\\text{ mV}$、$u_{I2} = 10\\text{ mV}$，求差模输入信号 $u_{Id}$（单位：$\\text{mV}$）。",
    "images": [
      "assets/circuits/p3_6.png"
    ],
    "imageCaption": "图 P3.6 恒流源式单端输出差分放大电路",
    "answer": {
      "display": "10 mV",
      "unit": "mV",
      "numValue": 10,
      "tolerance": 0.1,
      "aliases": [
        "10",
        "10.0",
        "10mV"
      ]
    },
    "explanation": "差模输入电压为两输入端电压之差：\n$$u_{Id} = u_{I1} - u_{I2} = 20 - 10 = 10\\text{ mV}$$",
    "keyFormula": "$u_{Id} = u_{I1} - u_{I2}$"
  },
  {
    "id": "c3-q25",
    "chapter": 3,
    "sourceId": "c3-p3-6",
    "sourceLabel": "习题 3.6 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 P3.6 恒流源式单端输出差分放大电路中，输出取自 $T_1$ 集电极，已知 $R_c = 10\\text{ k}\\Omega$，$\\beta = 140$，$r_{be} = 4\\text{ k}\\Omega$。求该电路的单端输出差模电压放大倍数 $A_d$（注意正负号）。",
    "images": [
      "assets/circuits/p3_6.png"
    ],
    "imageCaption": "图 P3.6 恒流源式单端输出差分放大电路",
    "answer": {
      "display": "-175",
      "unit": "",
      "numValue": -175,
      "tolerance": 1,
      "aliases": [
        "-175",
        "-175.0"
      ]
    },
    "explanation": "差分放大电路在纯差模信号下公共发射极对交流等效接地（虚地），单端从 $T_1$ 集电极输出时（$T_1$ 基极受 $+\\frac{1}{2}u_{Id}$ 激励，反相输出）：\n$$A_d = -\\frac{\\beta R_c}{2 r_{be}} = -\\frac{140 \\times 10\\text{ k}\\Omega}{2 \\times 4\\text{ k}\\Omega} = -175$$",
    "keyFormula": "$A_{d\\text{单}} = -\\frac{\\beta R_c}{2 r_{be}}$"
  },
  {
    "id": "c3-q26",
    "chapter": 3,
    "sourceId": "c3-p3-6",
    "sourceLabel": "习题 3.6 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "接上题（图 P3.6），已知单端输出差模放大倍数 $A_d = -175$，共模放大倍数 $A_c \\approx 0$，当输入 $u_{I1} = 20\\text{ mV}$、$u_{I2} = 10\\text{ mV}$ 时，求输出端电压的动态变化量 $\\Delta u_O$（单位：$\\text{V}$，注意正负号，保留两位小数）。",
    "images": [
      "assets/circuits/p3_6.png"
    ],
    "imageCaption": "图 P3.6 恒流源式单端输出差分放大电路",
    "answer": {
      "display": "-1.75 V",
      "unit": "V",
      "numValue": -1.75,
      "tolerance": 0.03,
      "aliases": [
        "-1.75",
        "-1.75V"
      ]
    },
    "explanation": "由于采用恒流源，$A_c \\approx 0$，共模输入 $u_{Ic} = 15\\text{ mV}$ 对输出无贡献；差模输入 $u_{Id} = 10\\text{ mV}$ 引起的输出变化量为：\n$$\\Delta u_O = A_d u_{Id} + A_c u_{Ic} \\approx (-175) \\times 10\\text{ mV} = -1750\\text{ mV} = -1.75\\text{ V}$$",
    "keyFormula": "$\\Delta u_O = A_d u_{Id} + A_c u_{Ic} \\approx A_d u_{Id}$"
  },
  {
    "id": "c3-q27",
    "chapter": 3,
    "sourceId": "c3-p3-6",
    "sourceLabel": "习题 3.6 · 参数变式",
    "isHomeworkCore": true,
    "variantTag": "参数变式",
    "type": "fill",
    "difficulty": 3,
    "stem": "参数变式：若在图 P3.6 电路中给 $T_2$ 集电极也对称接入 $R_c = 10\\text{ k}\\Omega$ 并改为**双端输出**（$u_O = u_{C1} - u_{C2}$），其余参数与输入（$u_{I1}=20\\text{ mV}, u_{I2}=10\\text{ mV}, \\beta=140, r_{be}=4\\text{ k}\\Omega$）保持不变，求双端输出动态电压 $\\Delta u_O$（单位：$\\text{V}$，注意正负号）。",
    "images": [
      "assets/circuits/p3_6.png"
    ],
    "imageCaption": "图 P3.6 恒流源式差分放大电路变式",
    "answer": {
      "display": "-3.5 V",
      "unit": "V",
      "numValue": -3.5,
      "tolerance": 0.05,
      "aliases": [
        "-3.5",
        "-3.50",
        "-3.5V"
      ]
    },
    "explanation": "双端输出时差模电压放大倍数是单端输出的 $2$ 倍：\n$$A_{d\\text{双}} = -\\frac{\\beta R_c}{r_{be}} = -\\frac{140 \\times 10}{4} = -350$$\n故输出电压变化量为：$\\Delta u_O = -350 \\times 10\\text{ mV} = -3.5\\text{ V}$。",
    "keyFormula": "$A_{d\\text{双}} = -\\frac{\\beta R_c}{r_{be}} = 2 A_{d\\text{单}}$"
  },
  {
    "id": "c3-q28",
    "chapter": 3,
    "sourceId": "c3-p3-6",
    "sourceLabel": "习题 3.6 · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "judge",
    "difficulty": 2,
    "stem": "判断：图 P3.6 虽为单端输出差分放大电路，但由于公共发射极接有理想恒流源，其共模放大倍数 $A_c \\approx 0$，因此 $15\\text{ mV}$ 的共模输入几乎不会引起输出电压变化。",
    "images": [
      "assets/circuits/p3_6.png"
    ],
    "imageCaption": "图 P3.6 恒流源式单端输出差分放大电路",
    "answer": true,
    "explanation": "正确。普通长尾电阻式差放单端输出时 $A_c = -\\frac{\\beta R_c}{r_{be} + 2(1+\\beta)R_e}$；换用恒流源后等效 $R_e = r_{ce} \\to \\infty$，使得即便单端输出，共模电流变化量仍趋于 $0$，从而 $A_c \\approx 0$。",
    "keyFormula": "$R_e \\to \\infty \\Rightarrow A_{c\\text{单}} = -\\frac{\\beta R_c}{r_{be} + 2(1+\\beta)R_e} \\to 0$"
  },
  {
    "id": "c4-q01",
    "chapter": 4,
    "sourceId": "c4-t1-3",
    "sourceLabel": "自测题 一(3) · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "single",
    "difficulty": 1,
    "stem": "当输入信号频率等于放大电路的下限截止频率 $f_L$ 或上限截止频率 $f_H$ 时，放大倍数的数值约下降到中频时的（ ① ），即对数增益约下降（ ② ）。",
    "options": [
      "① $0.7$ 倍（即 $1/\\sqrt{2}$），② $3\\text{ dB}$",
      "① $0.5$ 倍，② $3\\text{ dB}$",
      "① $0.7$ 倍，② $6\\text{ dB}$",
      "① $0.5$ 倍，② $6\\text{ dB}$"
    ],
    "answer": 0,
    "explanation": "截止频率又称半功率点频率：当 $|\\dot{A}_u| = \\frac{1}{\\sqrt{2}}|\\dot{A}_{um}| \\approx 0.707 |\\dot{A}_{um}|$ 时，输出功率降为中频时的一半，对应的分贝变化为：\n$$20\\lg\\frac{1}{\\sqrt{2}} = -10\\lg 2 \\approx -3\\text{ dB}$$",
    "keyFormula": "$|\\dot{A}_u(f_{L,H})| = \\frac{|\\dot{A}_{um}|}{\\sqrt{2}} \\approx 0.707|\\dot{A}_{um}| \\;\\;(-3\\text{ dB})$"
  },
  {
    "id": "c4-q02",
    "chapter": 4,
    "sourceId": "c4-t1-3",
    "sourceLabel": "自测题 一(3) · 参数变式",
    "isHomeworkCore": true,
    "variantTag": "参数变式",
    "type": "fill",
    "difficulty": 1,
    "stem": "若某放大电路的中频电压放大倍数幅值 $|\\dot{A}_{um}| = 100$，则在上限截止频率 $f_H$ 处，其电压放大倍数幅值 $|\\dot{A}_u(f_H)|$ 约为多少（保留一位小数或取整数）？",
    "answer": {
      "display": "70.7",
      "unit": "",
      "numValue": 70.7,
      "tolerance": 1,
      "aliases": [
        "70.7",
        "70",
        "71"
      ]
    },
    "explanation": "在截止频率 $f_H$ 处，放大倍数幅值下降为中频时的 $\\frac{1}{\\sqrt{2}} \\approx 0.707$ 倍：\n$$|\\dot{A}_u(f_H)| = \\frac{100}{\\sqrt{2}} \\approx 70.7$$",
    "keyFormula": "$|\\dot{A}_u(f_H)| = 0.707|\\dot{A}_{um}|$"
  },
  {
    "id": "c4-q03",
    "chapter": 4,
    "sourceId": "c4-t1-3",
    "sourceLabel": "自测题 一(3) · 参数变式",
    "isHomeworkCore": true,
    "variantTag": "参数变式",
    "type": "fill",
    "difficulty": 1,
    "stem": "已知某放大电路的中频电压增益为 $40\\text{ dB}$，则在严格的下限截止频率 $f = f_L$ 处，其实际对数幅频增益为多少（单位：$\\text{dB}$）？",
    "answer": {
      "display": "37 dB",
      "unit": "dB",
      "numValue": 37,
      "tolerance": 0.2,
      "aliases": [
        "37",
        "37.0",
        "37dB"
      ]
    },
    "explanation": "在截止频率处实际增益比中频增益下降 $3\\text{ dB}$（注意：折线波特图在拐点处仍画 $40\\text{ dB}$，而实际曲线比折线低 $3\\text{ dB}$）：\n$$20\\lg|\\dot{A}_u(f_L)| = 40 - 3 = 37\\text{ dB}$$",
    "keyFormula": "$G(f_{L,H}) = G_m - 3\\text{ dB}$"
  },
  {
    "id": "c4-q04",
    "chapter": 4,
    "sourceId": "c4-t1-3",
    "sourceLabel": "自测题 一(3) · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "single",
    "difficulty": 2,
    "stem": "对于阻容耦合共射放大电路，决定其下限截止频率 $f_L$ 和上限截止频率 $f_H$ 的主要电抗因素分别是（ ）。",
    "options": [
      "决定 $f_L$：晶体管极间结电容；决定 $f_H$：耦合电容和射极旁路电容",
      "决定 $f_L$：耦合电容和射极旁路电容；决定 $f_H$：晶体管极间结电容和电路分布电容",
      "决定 $f_L$ 与 $f_H$ 的均为耦合电容",
      "决定 $f_L$ 与 $f_H$ 的均为晶体管的特征频率 $f_T$"
    ],
    "answer": 1,
    "explanation": "低频段大电容（耦合电容、旁路电容，通常 $\\mu\\text{F}$ 级）容抗增大导致信号衰减，决定 $f_L$；高频段小电容（晶体管极间结电容 $C_{b'e}, C_{b'c}$ 与布线分布电容，通常 $\\text{pF}$ 级）容抗减小形成旁路分流，决定 $f_H$。",
    "keyFormula": "$\\text{低频大电容} \\to f_L;\\quad \\text{高频结电容} \\to f_H$"
  },
  {
    "id": "c4-q05",
    "chapter": 4,
    "sourceId": "c4-t1-3",
    "sourceLabel": "自测题 一(3) · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "judge",
    "difficulty": 1,
    "stem": "判断：完全直接耦合的放大电路中不存在耦合电容与射极旁路电容，因此其下限截止频率 $f_L = 0\\text{ Hz}$，可以放大直流和缓变信号。",
    "answer": true,
    "explanation": "正确。直接耦合消除了串联隔直电容和低频旁路电容对低频信号的衰减，故低频可直达直流（$f_L = 0\\text{ Hz}$）；但晶体管极间电容依然存在，因此仍有上限截止频率 $f_H$。",
    "keyFormula": "$\\text{直接耦合} \\Rightarrow f_L = 0\\text{ Hz}$"
  },
  {
    "id": "c4-q06",
    "chapter": 4,
    "sourceId": "c4-t1-3",
    "sourceLabel": "自测题 一(3) · 多选综合",
    "isHomeworkCore": true,
    "variantTag": "多选综合",
    "type": "multi",
    "difficulty": 2,
    "stem": "将若干级单级放大电路级联构成多级放大电路后，关于其频率响应变化规律的正确表述有（ ）。",
    "options": [
      "总下限截止频率 $f_L$ 比单级增大",
      "总上限截止频率 $f_H$ 比单级减小",
      "总通频带 $f_{bw} = f_H - f_L$ 比单级变窄",
      "多级总对数增益（单位 $\\text{dB}$）等于各级对数增益之和"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "explanation": "多级级联时总传递函数为各级乘积，因此分贝增益相加（D 正确）。但在每一级的截止频率处，总增益衰减将叠加超过 $3\\text{ dB}$（例如两相同级联在单级 $f_H$ 处已下降 $6\\text{ dB}$），故总 $f_L$ 升高、总 $f_H$ 降低、通频带变窄（A、B、C 正确）。",
    "keyFormula": "$f_{L\\text{总}} > f_{L\\text{单}},\\; f_{H\\text{总}} < f_{H\\text{单}},\\; f_{bw\\text{总}} < f_{bw\\text{单}}$"
  },
  {
    "id": "c4-q07",
    "chapter": 4,
    "sourceId": "c4-t1-4",
    "sourceLabel": "自测题 一(4) · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "single",
    "difficulty": 1,
    "stem": "对于单管共射放大电路（中频相移为 $-180^\\circ$），当信号频率 $f = f_L$ 和 $f = f_H$ 时，输出电压与输入电压的总相位关系分别为（ ）。",
    "options": [
      "$+45^\\circ$ 和 $-45^\\circ$",
      "$-225^\\circ$ 和 $-135^\\circ$",
      "$-135^\\circ$ 和 $-225^\\circ$",
      "$-90^\\circ$ 和 $-270^\\circ$"
    ],
    "answer": 2,
    "explanation": "单管共射电路中频相移 $\\varphi_m = -180^\\circ$（反相）。\n- 在低频 $f = f_L$ 处，高通环节引入 $+45^\\circ$ 附加超前相移，总相移 $-180^\\circ + 45^\\circ = -135^\\circ$；\n- 在高频 $f = f_H$ 处，低通环节引入 $-45^\\circ$ 附加滞后相移，总相移 $-180^\\circ - 45^\\circ = -225^\\circ$。",
    "keyFormula": "$\\varphi(f_L) = -180^\\circ + 45^\\circ = -135^\\circ,\\; \\varphi(f_H) = -180^\\circ - 45^\\circ = -225^\\circ$"
  },
  {
    "id": "c4-q08",
    "chapter": 4,
    "sourceId": "c4-t1-4",
    "sourceLabel": "自测题 一(4) · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "fill",
    "difficulty": 2,
    "stem": "单管共射放大电路仅含一个低频时间常数（下限截止频率 $f_L$）。当信号频率极低（$f \\ll f_L$）时，输出相对于输入的总相位角趋近于多少度（写负角，单位：$^\\circ$）？",
    "answer": {
      "display": "-90°",
      "unit": "°",
      "numValue": -90,
      "tolerance": 0.5,
      "aliases": [
        "-90",
        "-90°",
        "-90deg"
      ]
    },
    "explanation": "低频表达式分母为 $1 - \\mathrm{j}\\frac{f_L}{f}$，附加相移 $\\Delta\\varphi_L = +\\arctan\\frac{f_L}{f}$。当 $f \\ll f_L$ 时，附加超前相移趋近于 $+90^\\circ$，故总相移趋近于：\n$$\\varphi = -180^\\circ + 90^\\circ = -90^\\circ$$",
    "keyFormula": "$f \\ll f_L \\Rightarrow \\Delta\\varphi_L \\to +90^\\circ,\\; \\varphi \\to -90^\\circ$"
  },
  {
    "id": "c4-q09",
    "chapter": 4,
    "sourceId": "c4-t1-4",
    "sourceLabel": "自测题 一(4) · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "fill",
    "difficulty": 2,
    "stem": "单管共射放大电路仅含一个高频极点（上限截止频率 $f_H$）。当信号频率极高（$f \\gg f_H$）时，输出相对于输入的总相位角趋近于多少度（写负角，单位：$^\\circ$）？",
    "answer": {
      "display": "-270°",
      "unit": "°",
      "numValue": -270,
      "tolerance": 0.5,
      "aliases": [
        "-270",
        "-270°",
        "-270deg"
      ]
    },
    "explanation": "高频表达式分母为 $1 + \\mathrm{j}\\frac{f}{f_H}$，附加相移 $\\Delta\\varphi_H = -\\arctan\\frac{f}{f_H}$。当 $f \\gg f_H$ 时，附加滞后相移趋近于 $-90^\\circ$，故总相移趋近于：\n$$\\varphi = -180^\\circ - 90^\\circ = -270^\\circ$$",
    "keyFormula": "$f \\gg f_H \\Rightarrow \\Delta\\varphi_H \\to -90^\\circ,\\; \\varphi \\to -270^\\circ$"
  },
  {
    "id": "c4-q10",
    "chapter": 4,
    "sourceId": "c4-t1-4",
    "sourceLabel": "自测题 一(4) · 参数变式",
    "isHomeworkCore": true,
    "variantTag": "参数变式",
    "type": "single",
    "difficulty": 2,
    "stem": "若某单级**同相**放大电路（中频相移 $0^\\circ$）含有一个低频截止点 $f_L$ 和一个高频截止点 $f_H$，则在 $f = f_L$ 与 $f = f_H$ 处的输出相移分别为（ ）。",
    "options": [
      "$+90^\\circ$ 和 $-90^\\circ$",
      "$-45^\\circ$ 和 $+45^\\circ$",
      "$-135^\\circ$ 和 $-225^\\circ$",
      "$+45^\\circ$ 和 $-45^\\circ$"
    ],
    "answer": 3,
    "explanation": "附加相移只取决于电抗环节（低频超前、高频滞后）：同相放大电路中频相移为 $0^\\circ$，因此在 $f = f_L$ 处总相移为 $0^\\circ + 45^\\circ = +45^\\circ$，在 $f = f_H$ 处总相移为 $0^\\circ - 45^\\circ = -45^\\circ$。",
    "keyFormula": "$\\text{同相级：} \\varphi(f_L) = +45^\\circ,\\; \\varphi(f_H) = -45^\\circ$"
  },
  {
    "id": "c4-q11",
    "chapter": 4,
    "sourceId": "c4-t1-4",
    "sourceLabel": "自测题 一(4) · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "judge",
    "difficulty": 2,
    "stem": "判断：绘制单极点折线相频波特图时，在 $0.1 f_H \\sim 10 f_H$ 的两个十倍频程内，附加相移按 $-45^\\circ / \\text{十倍频}$ 的斜率从 $0^\\circ$ 线性变化至 $-90^\\circ$。",
    "answer": true,
    "explanation": "正确。折线近似将 $-\\arctan(f / f_H)$ 在 $0.1 f_H$ 处记为 $0^\\circ$、在 $f_H$ 处精确过 $-45^\\circ$、在 $10 f_H$ 处记为 $-90^\\circ$，跨越两个十倍频程，斜率恰好为 $-45^\\circ/\\text{dec}$。",
    "keyFormula": "$0.1 f_H \\to 10 f_H:\\; \\text{斜率 } -45^\\circ/\\text{十倍频}$"
  },
  {
    "id": "c4-q12",
    "chapter": 4,
    "sourceId": "c4-t1-4",
    "sourceLabel": "自测题 一(4) · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "single",
    "difficulty": 2,
    "stem": "放大电路对不同频率信号成分产生的幅度失真和相位失真统称为频率失真（线性失真），其根本物理原因是电路中存在（ ）。",
    "options": [
      "电抗元件（如耦合电容、旁路电容和半导体极间电容等）",
      "晶体管伏安特性的非线性",
      "静态工作点设置过高或过低",
      "直流电源电压的缓慢波动"
    ],
    "answer": 0,
    "explanation": "电抗元件（电容、电感）的阻抗随频率变化，导致不同频率分量的放大倍数幅值和相移不同，从而产生频率失真（线性失真，不产生新频率成分）。非线性失真则源于器件伏安特性非线性或 $Q$ 点不合适。",
    "keyFormula": "$\\text{电抗元件} \\Rightarrow \\text{频率失真（幅频+相频失真）}$"
  },
  {
    "id": "c4-q13",
    "chapter": 4,
    "sourceId": "c4-t3",
    "sourceLabel": "自测题 三 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 1,
    "stem": "由图 T4.3 所示放大电路的幅频波特图，已知中频段对数增益为 $60\\text{ dB}$，求中频电压放大倍数的数值 $|\\dot{A}_{um}|$。",
    "images": [
      "assets/circuits/t4_3.png"
    ],
    "imageCaption": "图 T4.3 某放大电路的幅频波特图",
    "answer": {
      "display": "1000",
      "unit": "",
      "numValue": 1000,
      "tolerance": 1,
      "aliases": [
        "1000",
        "10^3",
        "1e3"
      ]
    },
    "explanation": "由 $20\\lg|\\dot{A}_{um}| = 60\\text{ dB}$ 得 $\\lg|\\dot{A}_{um}| = 3$，因此：\n$$|\\dot{A}_{um}| = 10^3 = 1000$$",
    "keyFormula": "$20\\lg|\\dot{A}_{um}| = 60\\text{ dB} \\Rightarrow |\\dot{A}_{um}| = 10^3$"
  },
  {
    "id": "c4-q14",
    "chapter": 4,
    "sourceId": "c4-t3",
    "sourceLabel": "自测题 三 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 1,
    "stem": "读图 T4.3 所示的幅频波特图，写出该放大电路的下限截止频率 $f_L$（单位：$\\text{Hz}$）。",
    "images": [
      "assets/circuits/t4_3.png"
    ],
    "imageCaption": "图 T4.3 某放大电路的幅频波特图",
    "answer": {
      "display": "10 Hz",
      "unit": "Hz",
      "numValue": 10,
      "tolerance": 0.2,
      "aliases": [
        "10",
        "10Hz"
      ]
    },
    "explanation": "由图 T4.3 可见，低频段以 $+20\\text{ dB/十倍频}$ 斜率上升，在 $f = 10\\text{ Hz}$ 处与中频水平线 $60\\text{ dB}$ 相交，故下限截止频率 $f_L = 10\\text{ Hz}$。",
    "keyFormula": "$f_L = 10\\text{ Hz}$"
  },
  {
    "id": "c4-q15",
    "chapter": 4,
    "sourceId": "c4-t3",
    "sourceLabel": "自测题 三 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "读图 T4.3 所示的幅频波特图，写出该放大电路的上限截止频率 $f_H$（单位：$\\text{kHz}$）。",
    "images": [
      "assets/circuits/t4_3.png"
    ],
    "imageCaption": "图 T4.3 某放大电路的幅频波特图",
    "answer": {
      "display": "10 kHz",
      "unit": "kHz",
      "numValue": 10,
      "tolerance": 0.2,
      "aliases": [
        "10",
        "10kHz",
        "10000Hz",
        "10^4Hz"
      ]
    },
    "explanation": "高频段有两个转折频率：$f_{H1} = 10^4\\text{ Hz} = 10\\text{ kHz}$（斜率变为 $-20\\text{ dB/十倍频}$）和 $f_{H2} = 10^5\\text{ Hz} = 100\\text{ kHz}$（斜率变为 $-40\\text{ dB/十倍频}$）。因 $f_{H2} = 10 f_{H1} \\gg f_{H1}$，上限截止频率主要由较低极点决定，即 $f_H \\approx 10\\text{ kHz}$。",
    "keyFormula": "$f_{H2} \\ge 4 f_{H1} \\Rightarrow f_H \\approx f_{H1} = 10^4\\text{ Hz}$"
  },
  {
    "id": "c4-q16",
    "chapter": 4,
    "sourceId": "c4-t3",
    "sourceLabel": "自测题 三 · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "single",
    "difficulty": 2,
    "stem": "根据图 T4.3 所示的幅频波特图，该放大电路电压放大倍数的完整频率响应表达式 $\\dot{A}_u(f)$ 为（ ）。",
    "images": [
      "assets/circuits/t4_3.png"
    ],
    "imageCaption": "图 T4.3 某放大电路的幅频波特图",
    "options": [
      "$\\dot{A}_u = \\frac{60}{\\left(1 - \\mathrm{j}\\frac{10}{f}\\right)\\left(1 + \\mathrm{j}\\frac{f}{10^4}\\right)\\left(1 + \\mathrm{j}\\frac{f}{10^5}\\right)}$",
      "$\\dot{A}_u = \\frac{\\pm 10^3}{\\left(1 - \\mathrm{j}\\frac{10}{f}\\right)\\left(1 + \\mathrm{j}\\frac{f}{10^4}\\right)\\left(1 + \\mathrm{j}\\frac{f}{10^5}\\right)}$",
      "$\\dot{A}_u = \\frac{\\pm 10^3}{\\left(1 + \\mathrm{j}\\frac{10}{f}\\right)\\left(1 + \\mathrm{j}\\frac{f}{10^4}\\right)}$",
      "$\\dot{A}_u = \\frac{-10^3}{\\left(1 - \\mathrm{j}\\frac{10}{f}\\right)\\left(1 + \\mathrm{j}\\frac{f}{10^5}\\right)^2}$"
    ],
    "answer": 1,
    "explanation": "由波特图逐段还原因子：\n1. 中频增益 $60\\text{ dB} \\Rightarrow |\\dot{A}_{um}| = 10^3$，因无相频图故写 $\\pm 10^3$；\n2. 低频段 $+20\\text{ dB/dec}$，拐点 $10\\text{ Hz} \\Rightarrow$ 分母因子 $\\left(1 - \\mathrm{j}\\frac{10}{f}\\right)$；\n3. 高频段先在 $10^4\\text{ Hz}$ 变为 $-20\\text{ dB/dec}$，再在 $10^5\\text{ Hz}$ 变为 $-40\\text{ dB/dec} \\Rightarrow$ 两个一阶高频因子 $\\left(1 + \\mathrm{j}\\frac{f}{10^4}\\right)\\left(1 + \\mathrm{j}\\frac{f}{10^5}\\right)$。",
    "keyFormula": "$\\dot{A}_u = \\frac{\\pm 10^3}{\\left(1 - \\mathrm{j}\\frac{10}{f}\\right)\\left(1 + \\mathrm{j}\\frac{f}{10^4}\\right)\\left(1 + \\mathrm{j}\\frac{f}{10^5}\\right)}$"
  },
  {
    "id": "c4-q17",
    "chapter": 4,
    "sourceId": "c4-t3",
    "sourceLabel": "自测题 三 · 参数变式",
    "isHomeworkCore": true,
    "variantTag": "参数变式",
    "type": "fill",
    "difficulty": 3,
    "stem": "在图 T4.3 所示波特图中，按折线近似，当信号频率升高至 $f = 10^6\\text{ Hz}$（$1\\text{ MHz}$）时，对数幅频增益 $20\\lg|\\dot{A}_u|$ 降为多少（单位：$\\text{dB}$）？",
    "images": [
      "assets/circuits/t4_3.png"
    ],
    "imageCaption": "图 T4.3 某放大电路的幅频波特图",
    "answer": {
      "display": "0 dB",
      "unit": "dB",
      "numValue": 0,
      "tolerance": 0.2,
      "aliases": [
        "0",
        "0.0",
        "0dB"
      ]
    },
    "explanation": "分段按折线斜率计算：\n- 在 $f = 10^4\\text{ Hz}$ 处：增益为 $60\\text{ dB}$；\n- 从 $10^4\\text{ Hz}$ 到 $10^5\\text{ Hz}$（1 个十倍频），斜率 $-20\\text{ dB/dec}$，增益降为 $60 - 20 = 40\\text{ dB}$；\n- 从 $10^5\\text{ Hz}$ 到 $10^6\\text{ Hz}$（1 个十倍频），斜率 $-40\\text{ dB/dec}$，增益再降 $40\\text{ dB}$，变为 $40 - 40 = 0\\text{ dB}$！",
    "keyFormula": "$60\\text{ dB} - 20\\text{ dB} - 40\\text{ dB} = 0\\text{ dB}$"
  },
  {
    "id": "c4-q18",
    "chapter": 4,
    "sourceId": "c4-t3",
    "sourceLabel": "自测题 三 · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "judge",
    "difficulty": 2,
    "stem": "判断：仅凭图 T4.3 给出的幅频波特图（没有相频波特图），无法判断该放大电路在中频段是同相放大还是反相放大，因此在写 $\\dot{A}_u(f)$ 表达式时中频增益分子应保留 $\\pm 10^3$。",
    "images": [
      "assets/circuits/t4_3.png"
    ],
    "imageCaption": "图 T4.3 某放大电路的幅频波特图",
    "answer": true,
    "explanation": "正确。幅频特性仅反映模值 $20\\lg|\\dot{A}_u|$，$+10^3$（同相）与 $-10^3$（反相）的幅频波特图完全相同，必须结合相频波特图（$0^\\circ$ 或 $-180^\\circ$）才能唯一确定符号。",
    "keyFormula": "$\\text{中频相位 } 0^\\circ \\Rightarrow +|\\dot{A}_{um}|;\\quad -180^\\circ \\Rightarrow -|\\dot{A}_{um}|$"
  },
  {
    "id": "c4-q19",
    "chapter": 4,
    "sourceId": "c4-p4-2",
    "sourceLabel": "习题 4.2 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "读图 P4.2 所示完整波特图（含幅频与相频特性），已知中频对数增益为 $30\\text{ dB}$、中频相移为 $-180^\\circ$，求该电路的中频电压放大倍数 $\\dot{A}_{um}$（注意正负号，保留一位小数）。",
    "images": [
      "assets/circuits/p4_2.png"
    ],
    "imageCaption": "图 P4.2 某放大电路的幅频与相频波特图",
    "answer": {
      "display": "-31.6",
      "unit": "",
      "numValue": -31.6,
      "tolerance": 0.3,
      "aliases": [
        "-31.6",
        "-31.62"
      ]
    },
    "explanation": "由中频对数增益 $20\\lg|\\dot{A}_{um}| = 30\\text{ dB}$ 得：$|\\dot{A}_{um}| = 10^{30/20} = 10^{1.5} = 10\\sqrt{10} \\approx 31.6$。再由相频图读出中频段 $\\varphi = -180^\\circ$，可知为反相放大，故：\n$$\\dot{A}_{um} = -31.6$$",
    "keyFormula": "$20\\lg|\\dot{A}_{um}| = 30\\text{ dB},\\; \\varphi_m = -180^\\circ \\Rightarrow \\dot{A}_{um} = -31.6$"
  },
  {
    "id": "c4-q20",
    "chapter": 4,
    "sourceId": "c4-p4-2",
    "sourceLabel": "习题 4.2 · 大题改单选",
    "isHomeworkCore": true,
    "variantTag": "大题改单选",
    "type": "single",
    "difficulty": 2,
    "stem": "根据图 P4.2 所示的幅频与相频波特图，该放大电路的下限截止频率 $f_L$ 和上限截止频率 $f_H$ 分别为（ ）。",
    "images": [
      "assets/circuits/p4_2.png"
    ],
    "imageCaption": "图 P4.2 某放大电路的幅频与相频波特图",
    "options": [
      "$f_L = 100\\text{ Hz},\\; f_H = 10^4\\text{ Hz}$",
      "$f_L = 1\\text{ Hz},\\; f_H = 10^6\\text{ Hz}$",
      "$f_L = 10\\text{ Hz},\\; f_H = 10^5\\text{ Hz}$",
      "$f_L = 10\\text{ Hz},\\; f_H = 10^4\\text{ Hz}$"
    ],
    "answer": 2,
    "explanation": "从幅频图拐点及相频图校验均可双重确认：\n- 低频拐点在 $f = 10\\text{ Hz}$，且相频图在 $10\\text{ Hz}$ 处恰好为 $-135^\\circ$（$-180^\\circ + 45^\\circ$），故 $f_L = 10\\text{ Hz}$；\n- 高频拐点在 $f = 10^5\\text{ Hz}$，且相频图在 $10^5\\text{ Hz}$ 处恰好为 $-225^\\circ$（$-180^\\circ - 45^\\circ$），故 $f_H = 10^5\\text{ Hz}$。",
    "keyFormula": "$f_L = 10\\text{ Hz}\\;(-135^\\circ),\\quad f_H = 10^5\\text{ Hz}\\;(-225^\\circ)$"
  },
  {
    "id": "c4-q21",
    "chapter": 4,
    "sourceId": "c4-p4-2",
    "sourceLabel": "习题 4.2 · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "single",
    "difficulty": 2,
    "stem": "图 P4.2 所示波特图对应的放大电路电压放大倍数频率响应表达式 $\\dot{A}_u(f)$ 为（ ）。",
    "images": [
      "assets/circuits/p4_2.png"
    ],
    "imageCaption": "图 P4.2 某放大电路的幅频与相频波特图",
    "options": [
      "$\\dot{A}_u = \\frac{-31.6}{\\left(1 + \\mathrm{j}\\frac{10}{f}\\right)\\left(1 - \\mathrm{j}\\frac{f}{10^5}\\right)}$",
      "$\\dot{A}_u = \\frac{+31.6}{\\left(1 - \\mathrm{j}\\frac{10}{f}\\right)\\left(1 + \\mathrm{j}\\frac{f}{10^5}\\right)}$",
      "$\\dot{A}_u = \\frac{-30}{\\left(1 - \\mathrm{j}\\frac{10}{f}\\right)\\left(1 + \\mathrm{j}\\frac{f}{10^5}\\right)}$",
      "$\\dot{A}_u = \\frac{-31.6}{\\left(1 - \\mathrm{j}\\frac{10}{f}\\right)\\left(1 + \\mathrm{j}\\frac{f}{10^5}\\right)}$"
    ],
    "answer": 3,
    "explanation": "综合中频增益 $\\dot{A}_{um} = -31.6$（负号由 $-180^\\circ$ 确定）、低频单阶拐点 $f_L = 10\\text{ Hz}$ 与高频单阶拐点 $f_H = 10^5\\text{ Hz}$，直接写出标准单级阻容耦合反相放大电路传递函数：\n$$\\dot{A}_u = \\frac{-31.6}{\\left(1 - \\mathrm{j}\\frac{10}{f}\\right)\\left(1 + \\mathrm{j}\\frac{f}{10^5}\\right)}$$",
    "keyFormula": "$\\dot{A}_u = \\frac{\\dot{A}_{um}}{\\left(1 - \\mathrm{j}\\frac{f_L}{f}\\right)\\left(1 + \\mathrm{j}\\frac{f}{f_H}\\right)}$"
  },
  {
    "id": "c4-q22",
    "chapter": 4,
    "sourceId": "c4-p4-2",
    "sourceLabel": "习题 4.2 · 波形判别",
    "isHomeworkCore": true,
    "variantTag": "波形判别",
    "type": "single",
    "difficulty": 2,
    "stem": "观察图 P4.2 的幅频高频斜率（$-20\\text{ dB/十倍频}$）和相频全频段变化范围（$-90^\\circ \\to -180^\\circ \\to -270^\\circ$），可推断该电路等效于（ ）。",
    "images": [
      "assets/circuits/p4_2.png"
    ],
    "imageCaption": "图 P4.2 某放大电路的幅频与相频波特图",
    "options": [
      "单级阻容耦合反相放大电路（如单管共射或共源放大电路）",
      "两级直接耦合放大电路",
      "单级同相射极跟随器（共集电路）",
      "三级阻容耦合反相放大电路"
    ],
    "answer": 0,
    "explanation": "电路存在下限截止频率 $f_L = 10\\text{ Hz}$（说明含耦合/旁路电容，非直接耦合）；中频相移 $-180^\\circ$（反相）；低频与高频段均只有单个一阶拐点（斜率 $\\pm 20\\text{ dB/dec}$，附加相移仅 $\\pm 90^\\circ$），故典型对应单级阻容耦合共射/共源反相放大电路。",
    "keyFormula": "$\\text{单低频极点 + 单高频极点 + } (-180^\\circ) \\Rightarrow \\text{单级阻容耦合反相级}$"
  },
  {
    "id": "c4-q23",
    "chapter": 4,
    "sourceId": "c4-p4-2",
    "sourceLabel": "习题 4.2 · 参数变式",
    "isHomeworkCore": true,
    "variantTag": "参数变式",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 P4.2 所示的单高频极点放大电路中，中频增益幅值 $|\\dot{A}_{um}| = 31.6$，上限截止频率 $f_H = 10^5\\text{ Hz}$。求该电路的增益带宽积 $GBW = |\\dot{A}_{um}| \\cdot f_H$（亦即高频折线穿越 $0\\text{ dB}$ 处的单位增益频率 $f_T$，单位：$\\text{MHz}$，保留两位小数）。",
    "images": [
      "assets/circuits/p4_2.png"
    ],
    "imageCaption": "图 P4.2 某放大电路的幅频与相频波特图",
    "answer": {
      "display": "3.16 MHz",
      "unit": "MHz",
      "numValue": 3.16,
      "tolerance": 0.06,
      "aliases": [
        "3.16",
        "3.16MHz",
        "3.2"
      ]
    },
    "explanation": "单高频极点放大电路在 $f \\gg f_H$ 时 $|\\dot{A}_u| \\approx |\\dot{A}_{um}|\\frac{f_H}{f}$，令 $|\\dot{A}_u| = 1$（即 $0\\text{ dB}$）得单位增益频率等于增益带宽积：\n$$GBW = |\\dot{A}_{um}| \\cdot f_H = 31.6 \\times 10^5\\text{ Hz} = 3.16 \\times 10^6\\text{ Hz} = 3.16\\text{ MHz}$$",
    "keyFormula": "$GBW = |\\dot{A}_{um}| \\cdot f_H$"
  },
  {
    "id": "c4-q24",
    "chapter": 4,
    "sourceId": "c4-p4-2",
    "sourceLabel": "习题 4.2 · 多选综合",
    "isHomeworkCore": true,
    "variantTag": "多选综合",
    "type": "multi",
    "difficulty": 2,
    "stem": "结合图 P4.2 所示的完整波特图，下列关于该电路频率特性的判断中正确的有（ ）。",
    "images": [
      "assets/circuits/p4_2.png"
    ],
    "imageCaption": "图 P4.2 某放大电路的幅频与相频波特图",
    "options": [
      "中频段对数增益为 $30\\text{ dB}$，对应反相电压放大倍数约为 $-31.6$",
      "在 $f = 10\\text{ Hz}$ 处，实际对数增益约 $27\\text{ dB}$，相位为 $-135^\\circ$",
      "在 $f = 10^5\\text{ Hz}$ 处，实际对数增益约 $27\\text{ dB}$，相位为 $-225^\\circ$",
      "电路的通频带宽度 $f_{bw} = f_H - f_L \\approx 100\\text{ kHz}$"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "explanation": "四项均完全正确：中频 $30\\text{ dB}$ 与 $-180^\\circ$ 对应 $\\dot{A}_{um} = -31.6$；在 $f_L = 10\\text{ Hz}$ 和 $f_H = 10^5\\text{ Hz}$ 两个半功率点处实际增益均比中频低 $3\\text{ dB}$（即 $27\\text{ dB}$），相位分别为 $-135^\\circ$ 与 $-225^\\circ$；通频带 $f_{bw} = 10^5 - 10 \\approx 10^5\\text{ Hz} = 100\\text{ kHz}$。",
    "keyFormula": "$f_{bw} = f_H - f_L \\approx f_H = 100\\text{ kHz}$"
  }
]);
})();
