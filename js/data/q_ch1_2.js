(function () {
  window.ANALOG_DATA = window.ANALOG_DATA || {};
  window.ANALOG_DATA.questions = (window.ANALOG_DATA.questions || []).concat([
  {
    "id": "c1-q01",
    "chapter": 1,
    "sourceId": "c1-t2-1",
    "sourceLabel": "自测题 二(1) · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "single",
    "difficulty": 1,
    "stem": "当 PN 结外加正向电压时，其空间电荷区（耗尽层）的宽度将（ ）。",
    "options": [
      "变窄",
      "基本不变",
      "变宽",
      "先变宽后变窄"
    ],
    "answer": 0,
    "explanation": "PN 结加正向电压（P 区接正、N 区接负）时，外电场方向与内电场方向相反，削弱了内电场，使多数载流子的扩散运动加强，部分离子区被中和，因此空间电荷区变窄。",
    "keyFormula": "$\\vec{E}_{\\text{外}} \\text{ 与 } \\vec{E}_{\\text{内}} \\text{ 反向} \\Rightarrow W_{\\text{耗尽层}} \\downarrow$"
  },
  {
    "id": "c1-q02",
    "chapter": 1,
    "sourceId": "c1-t2-1",
    "sourceLabel": "自测题 二(1) · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "single",
    "difficulty": 1,
    "stem": "当 PN 结外加反向电压时，下列关于其内部物理过程的描述正确的是（ ）。",
    "options": [
      "外电场与内电场方向相反，空间电荷区变宽，扩散运动占主导",
      "外电场与内电场方向相同，空间电荷区变宽，漂移运动占主导",
      "外电场与内电场方向相同，空间电荷区变窄，形成较大反向电流",
      "外电场削弱内电场，少数载流子无法通过空间电荷区"
    ],
    "answer": 1,
    "explanation": "PN 结加反向电压（P 区接负、N 区接正）时，外电场与内电场同向叠加，内电场增强，阻挡多数载流子扩散，空间电荷区变宽；此时仅有少数载流子在强电场下形成微弱的漂移电流（反向饱和电流 $I_S$）。",
    "keyFormula": "$\\vec{E}_{\\text{外}} \\text{ 与 } \\vec{E}_{\\text{内}} \\text{ 同向} \\Rightarrow W_{\\text{耗尽层}} \\uparrow,\\; I \\approx -I_S$"
  },
  {
    "id": "c1-q03",
    "chapter": 1,
    "sourceId": "c1-t2-1",
    "sourceLabel": "自测题 二(1) · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "judge",
    "difficulty": 1,
    "stem": "判断：PN 结处于正向偏置时，外加电场削弱了内电场，使多数载流子的扩散运动占优势，从而形成较大的正向导通电流。",
    "answer": true,
    "explanation": "正确。PN 结正向导通的本质是外电场削弱势垒高度（内电场），破坏热平衡，多子扩散电流远大于少子漂移电流，表现出低阻导通特性。",
    "keyFormula": "$i = I_S\\left(\\mathrm{e}^{u/U_T} - 1\\right)$"
  },
  {
    "id": "c1-q04",
    "chapter": 1,
    "sourceId": "c1-t2-1",
    "sourceLabel": "自测题 二(1) · 多选综合",
    "isHomeworkCore": true,
    "variantTag": "多选综合",
    "type": "multi",
    "difficulty": 2,
    "stem": "关于 PN 结的导电特性与结电容效应，下列说法中正确的有（ ）。",
    "options": [
      "加正向电压时空间电荷区变窄，扩散电容起主要作用",
      "加反向电压时空间电荷区变宽，势垒电容随反向电压增大而减小",
      "反向偏置时流过 PN 结的微小电流主要由少数载流子漂移形成",
      "加正向电压时势垒高度升高，阻碍多数载流子扩散"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "正偏时空间电荷区变窄、势垒高度降低，大量多子扩散并在中性区积累，故扩散电容显著（A 正确，D 错误）；反偏时耗尽层变宽，等效平板电容极板间距增大，因此势垒电容 $C_b$ 随反压增大而减小（B 正确）；反向饱和电流由少子漂移形成（C 正确）。",
    "keyFormula": "$C_j = C_b + C_d,\\; C_b \\propto \\frac{1}{W}$"
  },
  {
    "id": "c1-q05",
    "chapter": 1,
    "sourceId": "c1-t2-3",
    "sourceLabel": "自测题 二(3) · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "single",
    "difficulty": 1,
    "stem": "当双极型晶体管（BJT）工作在放大区时，其发射结电压和集电结电压的偏置状态应为（ ）。",
    "options": [
      "前者反偏、后者反偏",
      "前者正偏、后者反偏",
      "前者正偏、后者正偏",
      "前者反偏、后者正偏"
    ],
    "answer": 1,
    "explanation": "晶体管具有电流放大作用的外部偏置条件是：发射结正向偏置（向基区注入载流子），集电结反向偏置（收集到达集电结边缘的载流子）。两结均正偏为饱和区，均反偏为截止区。",
    "keyFormula": "$\\text{放大区：发射结正偏，集电结反偏}$"
  },
  {
    "id": "c1-q06",
    "chapter": 1,
    "sourceId": "c1-t2-3",
    "sourceLabel": "自测题 二(3) · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "single",
    "difficulty": 1,
    "stem": "在某电路中测得一只 NPN 型硅晶体管三个电极对地电位分别为 $U_B = 2.7\\text{ V}$、$U_E = 2.0\\text{ V}$、$U_C = 2.3\\text{ V}$，则该晶体管工作在（ ）。",
    "options": [
      "放大区",
      "截止区",
      "饱和区",
      "反向击穿区"
    ],
    "answer": 2,
    "explanation": "对 NPN 管计算两结压降：发射结 $U_{BE} = U_B - U_E = 2.7 - 2.0 = 0.7\\text{ V} > 0$（正偏）；集电结 $U_{BC} = U_B - U_C = 2.7 - 2.3 = 0.4\\text{ V} > 0$（也处于正偏，且 $U_{CE}=0.3\\text{ V}$）。发射结和集电结均正偏，故工作在饱和区。",
    "keyFormula": "NPN 饱和：$U_{BE} > 0,\\; U_{BC} > 0$"
  },
  {
    "id": "c1-q07",
    "chapter": 1,
    "sourceId": "c1-t2-3",
    "sourceLabel": "自测题 二(3) · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "judge",
    "difficulty": 2,
    "stem": "判断：对于 PNP 型硅晶体管，若要使其工作在放大区，三个电极的对地电位必须满足 $U_E > U_B > U_C$。",
    "answer": true,
    "explanation": "正确。PNP 管的发射区和集电区均为 P 型，基区为 N 型。发射结正偏要求 $U_E - U_B \\approx 0.7\\text{ V} > 0$，即 $U_E > U_B$；集电结反偏要求 $U_C < U_B$。综上必有 $U_E > U_B > U_C$。",
    "keyFormula": "PNP 放大：$U_E > U_B > U_C$"
  },
  {
    "id": "c1-q08",
    "chapter": 1,
    "sourceId": "c1-t2-3",
    "sourceLabel": "自测题 二(3) · 多选综合",
    "isHomeworkCore": true,
    "variantTag": "多选综合",
    "type": "multi",
    "difficulty": 2,
    "stem": "测得四只正常硅晶体管各极对地电位如下，其中工作在放大区的有（ ）。",
    "options": [
      "NPN 管：$U_C = 8\\text{ V},\\; U_B = 2.7\\text{ V},\\; U_E = 2.0\\text{ V}$",
      "PNP 管：$U_E = 6.0\\text{ V},\\; U_B = 5.3\\text{ V},\\; U_C = 1.0\\text{ V}$",
      "NPN 管：$U_C = 0.2\\text{ V},\\; U_B = 0.7\\text{ V},\\; U_E = 0\\text{ V}$",
      "PNP 管：$U_E = -2.0\\text{ V},\\; U_B = -2.7\\text{ V},\\; U_C = -9.0\\text{ V}$"
    ],
    "answer": [
      0,
      1,
      3
    ],
    "explanation": "逐项核验：A 中 NPN 管 $U_C > U_B > U_E$ 且 $U_{BE}=0.7\\text{ V}$，放大区；B 中 PNP 管 $U_E > U_B > U_C$ 且 $U_{EB}=0.7\\text{ V}$，放大区；C 中 NPN 管 $U_{BE}=0.7\\text{ V}$ 但 $U_{BC}=0.5\\text{ V}>0$，为饱和区；D 中 PNP 管 $U_E(-2) > U_B(-2.7) > U_C(-9)$ 且 $U_{EB}=0.7\\text{ V}$，放大区。",
    "keyFormula": "NPN：$U_C > U_B > U_E$；PNP：$U_E > U_B > U_C$"
  },
  {
    "id": "c1-q09",
    "chapter": 1,
    "sourceId": "c1-t5",
    "sourceLabel": "自测题 五 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 1,
    "stem": "如图所示共射电路，已知 NPN 管 $\\beta = 100$，$U_{BE} = 0.7\\text{ V}$，$V_{BB} = 2\\text{ V}$，$V_{CC} = +15\\text{ V}$，$R_c = 5\\text{ k}\\Omega$。当 $R_b = 50\\text{ k}\\Omega$ 时，求静态基极电流 $I_B$（单位：$\\mu\\text{A}$）。",
    "images": [
      "assets/circuits/t1_5.png"
    ],
    "imageCaption": "图 T1.5 共射晶体管电路（$V_{CC} = +15\\text{ V}$）",
    "answer": {
      "display": "26 μA",
      "unit": "μA",
      "numValue": 26,
      "tolerance": 0.5,
      "aliases": [
        "26",
        "26.0",
        "26uA",
        "26μA"
      ]
    },
    "explanation": "根据基极回路 KVL，发射结正偏导通 $U_{BE} = 0.7\\text{ V}$，则：\n$$I_B = \\frac{V_{BB} - U_{BE}}{R_b} = \\frac{2 - 0.7}{50\\text{ k}\\Omega} = 0.026\\text{ mA} = 26\\ \\mu\\text{A}$$",
    "keyFormula": "$I_B = \\frac{V_{BB} - U_{BE}}{R_b}$"
  },
  {
    "id": "c1-q10",
    "chapter": 1,
    "sourceId": "c1-t5",
    "sourceLabel": "自测题 五 · 大题改单选",
    "isHomeworkCore": true,
    "variantTag": "大题改单选",
    "type": "single",
    "difficulty": 2,
    "stem": "在图 T1.5 所示电路中，$\\beta = 100$，$U_{BE} = 0.7\\text{ V}$，$V_{BB} = 2\\text{ V}$，$V_{CC} = +15\\text{ V}$，$R_c = 5\\text{ k}\\Omega$。当 $R_b = 50\\text{ k}\\Omega$ 时，晶体管的工作状态及输出电压 $U_O$ 分别为（ ）。",
    "images": [
      "assets/circuits/t1_5.png"
    ],
    "imageCaption": "图 T1.5 共射晶体管电路（$V_{CC} = +15\\text{ V}$）",
    "options": [
      "放大区，$U_O = 13\\text{ V}$",
      "饱和区，$U_O = 0.7\\text{ V}$",
      "放大区，$U_O = 2\\text{ V}$",
      "截止区，$U_O = 15\\text{ V}$"
    ],
    "answer": 2,
    "explanation": "先假设晶体管工作在放大区：$I_B = \\frac{2 - 0.7}{50\\text{ k}\\Omega} = 26\\ \\mu\\text{A}$，$I_C = \\beta I_B = 100 \\times 26\\ \\mu\\text{A} = 2.6\\text{ mA}$。则 $U_O = U_{CE} = V_{CC} - I_C R_c = 15 - 2.6 \\times 5 = 2\\text{ V}$。因 $U_{CE} = 2\\text{ V} > U_{BE} = 0.7\\text{ V}$，集电结反偏，假设成立，管子工作在放大区。",
    "keyFormula": "$U_O = U_{CE} = V_{CC} - \\beta I_B R_c$"
  },
  {
    "id": "c1-q11",
    "chapter": 1,
    "sourceId": "c1-t5",
    "sourceLabel": "自测题 五 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 T1.5 电路中（$V_{CC} = +15\\text{ V}$，$R_c = 5\\text{ k}\\Omega$，$\\beta = 100$，$U_{BE} = 0.7\\text{ V}$），若晶体管处于临界饱和状态，取临界饱和管压降 $U_{CES} \\approx U_{BE} = 0.7\\text{ V}$，求临界饱和集电极电流 $I_{CS}$（单位：$\\text{mA}$，保留两位小数）。",
    "images": [
      "assets/circuits/t1_5.png"
    ],
    "imageCaption": "图 T1.5 共射晶体管电路（$V_{CC} = +15\\text{ V}$）",
    "answer": {
      "display": "2.86 mA",
      "unit": "mA",
      "numValue": 2.86,
      "tolerance": 0.05,
      "aliases": [
        "2.86",
        "2.86mA"
      ]
    },
    "explanation": "临界饱和时集电结零偏，即 $U_{CES} \\approx U_{BE} = 0.7\\text{ V}$，故临界饱和集电极电流为：\n$$I_{CS} = \\frac{V_{CC} - U_{CES}}{R_c} = \\frac{15 - 0.7}{5\\text{ k}\\Omega} = 2.86\\text{ mA}$$",
    "keyFormula": "$I_{CS} = \\frac{V_{CC} - U_{CES}}{R_c}$"
  },
  {
    "id": "c1-q12",
    "chapter": 1,
    "sourceId": "c1-t5",
    "sourceLabel": "自测题 五 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 T1.5 中，$V_{CC} = +15\\text{ V}$，$V_{BB} = 2\\text{ V}$，$R_c = 5\\text{ k}\\Omega$，$\\beta = 100$，$U_{BE} = 0.7\\text{ V}$。若要求晶体管刚好达到临界饱和状态（取 $U_{CES} \\approx 0.7\\text{ V}$），基极电阻 $R_b$ 应调为多少（单位：$\\text{k}\\Omega$，保留一位或两位小数）？",
    "images": [
      "assets/circuits/t1_5.png"
    ],
    "imageCaption": "图 T1.5 共射晶体管电路（$V_{CC} = +15\\text{ V}$）",
    "answer": {
      "display": "45.45 kΩ",
      "unit": "kΩ",
      "numValue": 45.45,
      "tolerance": 0.2,
      "aliases": [
        "45.45",
        "45.4",
        "45.5",
        "45.45kΩ",
        "45.4kΩ"
      ]
    },
    "explanation": "临界饱和时 $I_{CS} = \\frac{15 - 0.7}{5\\text{ k}\\Omega} = 2.86\\text{ mA}$，对应临界饱和基极电流 $I_{BS} = \\frac{I_{CS}}{\\beta} = \\frac{2.86\\text{ mA}}{100} = 28.6\\ \\mu\\text{A}$。因此：\n$$R_b = \\frac{V_{BB} - U_{BE}}{I_{BS}} = \\frac{2 - 0.7}{0.0286\\text{ mA}} \\approx 45.45\\text{ k}\\Omega$$",
    "keyFormula": "$I_{BS} = \\frac{I_{CS}}{\\beta},\\; R_b = \\frac{V_{BB} - U_{BE}}{I_{BS}}$"
  },
  {
    "id": "c1-q13",
    "chapter": 1,
    "sourceId": "c1-t5",
    "sourceLabel": "自测题 五 · 参数变式",
    "isHomeworkCore": true,
    "variantTag": "参数变式",
    "type": "single",
    "difficulty": 2,
    "stem": "在图 T1.5 所示电路中（$V_{CC} = +15\\text{ V}$，$V_{BB} = 2\\text{ V}$，$R_c = 5\\text{ k}\\Omega$，$\\beta = 100$，$U_{BE} = 0.7\\text{ V}$，$U_{CES} \\approx 0.7\\text{ V}$），若将 $R_b$ 误焊为 $30\\text{ k}\\Omega$，则电路会出现以下哪种情况（ ）。",
    "images": [
      "assets/circuits/t1_5.png"
    ],
    "imageCaption": "图 T1.5 共射晶体管电路（$V_{CC} = +15\\text{ V}$）",
    "options": [
      "晶体管放大倍数变为原来的一半，$U_O = 7.5\\text{ V}$",
      "晶体管仍处于放大区，$I_C = 4.33\\text{ mA}$，$U_O = -6.67\\text{ V}$",
      "晶体管进入截止区，$I_C = 0$，$U_O = 15\\text{ V}$",
      "晶体管进入饱和区，$I_C$ 被限制在约 $2.86\\text{ mA}$，$U_O \\approx 0.7\\text{ V}$"
    ],
    "answer": 3,
    "explanation": "当 $R_b = 30\\text{ k}\\Omega$ 时，$I_B = \\frac{2 - 0.7}{30\\text{ k}\\Omega} \\approx 43.3\\ \\mu\\text{A} > I_{BS} = 28.6\\ \\mu\\text{A}$。此时 $\\beta I_B = 4.33\\text{ mA} > I_{CS}$，管子已深度饱和，不再满足 $I_C = \\beta I_B$，而是 $U_O \\approx U_{CES} = 0.7\\text{ V}$，$I_C \\approx I_{CS} = 2.86\\text{ mA}$。",
    "keyFormula": "$I_B > I_{BS} \\Rightarrow$ 饱和区，$U_{CE} = U_{CES}$"
  },
  {
    "id": "c1-q14",
    "chapter": 1,
    "sourceId": "c1-t5",
    "sourceLabel": "自测题 五 · 故障诊断",
    "isHomeworkCore": true,
    "variantTag": "故障诊断",
    "type": "judge",
    "difficulty": 2,
    "stem": "判断：在图 T1.5 电路中，若用万用表实测输出电压 $U_O = 15\\text{ V}$（等于 $V_{CC}$），可能的故障原因包括 $R_b$ 断路或基极电源 $V_{BB}$ 未接通。",
    "images": [
      "assets/circuits/t1_5.png"
    ],
    "imageCaption": "图 T1.5 共射晶体管电路（$V_{CC} = +15\\text{ V}$）",
    "answer": true,
    "explanation": "正确。$U_O = V_{CC} = 15\\text{ V}$ 意味着 $R_c$ 上无压降，即 $I_C = 0$（管子截止或集电极开路）。$R_b$ 断路或 $V_{BB}$ 未接通都会导致 $I_B = 0$，从而使晶体管截止、$U_O = V_{CC}$。",
    "keyFormula": "$I_B = 0 \\Rightarrow I_C = 0 \\Rightarrow U_O = V_{CC}$"
  },
  {
    "id": "c1-q15",
    "chapter": 1,
    "sourceId": "c1-p1-1",
    "sourceLabel": "习题 1.1(1) · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "single",
    "difficulty": 1,
    "stem": "在本征半导体中加入（ ① ）元素可形成 N 型半导体，加入（ ② ）元素可形成 P 型半导体。",
    "options": [
      "① 五价，② 三价",
      "① 三价，② 五价",
      "① 四价，② 五价",
      "① 五价，② 四价"
    ],
    "answer": 0,
    "explanation": "硅、锗为四价元素。掺入五价元素（如磷、砷）后每个杂质原子多出一个自由电子，形成以电子为多数载流子的 N 型半导体；掺入三价元素（如硼、铝）后产生大量空穴，形成以空穴为多数载流子的 P 型半导体。",
    "keyFormula": "$\\text{N 型：四价 + 五价（施主）；P 型：四价 + 三价（受主）}$"
  },
  {
    "id": "c1-q16",
    "chapter": 1,
    "sourceId": "c1-p1-1",
    "sourceLabel": "习题 1.1(2) · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "single",
    "difficulty": 1,
    "stem": "当环境温度升高时，半导体二极管的反向饱和电流 $I_S$ 将（ ）。",
    "options": [
      "不变",
      "增大",
      "减小",
      "先减小后增大"
    ],
    "answer": 1,
    "explanation": "反向饱和电流由少数载流子漂移运动形成。温度升高使本征激发加剧，少子浓度呈指数规律急剧增加，因此二极管的反向饱和电流 $I_S$ 显著增大（经验规律：温度每升高 $10^\\circ\\text{C}$，$I_S$ 约增大一倍）。",
    "keyFormula": "$T \\uparrow \\Rightarrow n_i \\uparrow \\Rightarrow I_S \\uparrow$"
  },
  {
    "id": "c1-q17",
    "chapter": 1,
    "sourceId": "c1-p1-1",
    "sourceLabel": "习题 1.1(3) · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "fill",
    "difficulty": 1,
    "stem": "工作在放大区的某双极型晶体管，如果当基极电流 $I_B$ 从 $12\\ \\mu\\text{A}$ 增大到 $22\\ \\mu\\text{A}$ 时，集电极电流 $I_C$ 从 $1\\text{ mA}$ 变为 $2\\text{ mA}$，那么该管的交流电流放大系数 $\\beta$ 约为多少？",
    "answer": {
      "display": "100",
      "unit": "",
      "numValue": 100,
      "tolerance": 1,
      "aliases": [
        "100",
        "100.0"
      ]
    },
    "explanation": "根据交流电流放大系数的定义：\n$$\\beta = \\frac{\\Delta I_C}{\\Delta I_B} = \\frac{2\\text{ mA} - 1\\text{ mA}}{22\\ \\mu\\text{A} - 12\\ \\mu\\text{A}} = \\frac{1000\\ \\mu\\text{A}}{10\\ \\mu\\text{A}} = 100$$",
    "keyFormula": "$\\beta = \\left.\\frac{\\Delta I_C}{\\Delta I_B}\\right|_{U_{CE}=\\text{常数}}$"
  },
  {
    "id": "c1-q18",
    "chapter": 1,
    "sourceId": "c1-p1-1",
    "sourceLabel": "习题 1.1(4) · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "single",
    "difficulty": 2,
    "stem": "当工作在恒流区的场效应管漏极直流电流 $I_D$ 从 $2\\text{ mA}$ 增大到 $4\\text{ mA}$ 时，它的低频跨导 $g_m$ 将（ ）。",
    "options": [
      "减小（约为原来的 $1/\\sqrt{2}$）",
      "不变",
      "增大（约为原来的 $\\sqrt{2}$ 倍）",
      "增大为原来的 $2$ 倍"
    ],
    "answer": 2,
    "explanation": "无论结型场效应管还是增强型/耗尽型 MOS 管，恒流区转移特性均呈平方律关系（增强型 MOS 管为 $i_D = K(u_{GS} - U_{\\text{th}})^2$，结型场效应管与耗尽型 MOS 管用夹断电压 $U_{GS(\\text{off})}$ 表示为 $i_D = I_{DSS}(1 - u_{GS}/U_{GS(\\text{off})})^2$），对其求导均可化为 $g_m = \\frac{\\mathrm{d}i_D}{\\mathrm{d}u_{GS}} \\propto \\sqrt{I_D}$。因此 $I_D$ 变为原来的 $2$ 倍时，$g_m$ 增大为原来的 $\\sqrt{2}$ 倍。",
    "keyFormula": "$g_m = \\frac{\\Delta i_D}{\\Delta u_{GS}} \\propto \\sqrt{I_D}$"
  },
  {
    "id": "c1-q19",
    "chapter": 1,
    "sourceId": "c1-p1-1",
    "sourceLabel": "习题 1.1 · 多选综合",
    "isHomeworkCore": true,
    "variantTag": "多选综合",
    "type": "multi",
    "difficulty": 2,
    "stem": "环境温度升高时，关于半导体材料与器件参数变化规律的正确表述有（ ）。",
    "options": [
      "硅二极管在正向电流不变时，其正向压降 $U_D$ 减小（约 $-2\\text{ mV}/^\\circ\\text{C}$）",
      "晶体管的电流放大系数 $\\beta$ 随温度升高而增大",
      "晶体管的集电结反向饱和电流 $I_{CBO}$ 随温度升高显著增大",
      "N 型半导体中的多数载流子浓度随温度升高呈指数级剧增"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "温度升高时，二极管正向特性曲线左移，恒流下正向压降减小约 $2\\sim 2.5\\text{ mV}/^\\circ\\text{C}$（A 正确）；晶体管 $\\beta$ 增大、$I_{CBO}$ 急剧增大（B、C 正确）。在常温工作区，杂质已全部电离，多数载流子浓度主要取决于掺杂浓度而几乎不随温度变化，随温度剧增的是少数载流子浓度（D 错误）。",
    "keyFormula": "$T \\uparrow \\Rightarrow U_{BE} \\downarrow,\\; \\beta \\uparrow,\\; I_{CBO} \\uparrow$"
  },
  {
    "id": "c1-q20",
    "chapter": 1,
    "sourceId": "c1-p1-2",
    "sourceLabel": "习题 1.2 · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "single",
    "difficulty": 1,
    "stem": "如图所示电路，已知输入电压 $u_i = 10\\sin\\omega t\\text{ (V)}$，二极管为理想二极管（忽略正向导通压降），则输出电压 $u_O$ 的波形为（ ）。",
    "images": [
      "assets/circuits/p1_2.png"
    ],
    "imageCaption": "图 P1.2 二极管串联限幅/半波整流电路",
    "options": [
      "幅值为 $10\\text{ V}$ 的完整正弦波",
      "负半周等于 $u_i$（谷值 $-10\\text{ V}$），正半周恒为 $0\\text{ V}$ 的半波整流波形",
      "幅值为 $10\\text{ V}$ 的全波整流脉动直流波形",
      "正半周等于 $u_i$（峰值 $10\\text{ V}$），负半周恒为 $0\\text{ V}$ 的半波整流波形"
    ],
    "answer": 3,
    "explanation": "理想二极管正向导通时压降为 $0$，反向截止时电流为 $0$。当 $u_i > 0$ 时二极管 D 导通，相当于短路，$u_O = u_i$；当 $u_i \\le 0$ 时二极管 D 截止，相当于开路，电阻 $R$ 中无电流，$u_O = 0$。故输出为正半周峰值 $10\\text{ V}$ 的半波整流波形。",
    "keyFormula": "$u_O = \\begin{cases} u_i, & u_i > 0 \\\\ 0, & u_i \\le 0 \\end{cases}$"
  },
  {
    "id": "c1-q21",
    "chapter": 1,
    "sourceId": "c1-p1-2",
    "sourceLabel": "习题 1.2 · 波形判别",
    "isHomeworkCore": true,
    "variantTag": "波形判别",
    "type": "single",
    "difficulty": 2,
    "stem": "若将图 P1.2 中的理想二极管 D 极性反接，其余条件不变（$u_i = 10\\sin\\omega t\\text{ V}$），则输出电压 $u_O$ 的波形变为（ ）。",
    "images": [
      "assets/circuits/p1_2.png"
    ],
    "imageCaption": "图 P1.2 二极管串联电路",
    "options": [
      "正半周恒为 $0\\text{ V}$，负半周与 $u_i$ 相同（最低点 $-10\\text{ V}$）",
      "正半周恒为 $+10\\text{ V}$，负半周为 $0\\text{ V}$",
      "正半周等于 $u_i$，负半周被钳位在 $-0.7\\text{ V}$",
      "输出电压始终恒为 $0\\text{ V}$"
    ],
    "answer": 0,
    "explanation": "二极管反接后，当 $u_i > 0$ 时二极管反偏截止，电阻 $R$ 无电流，故 $u_O = 0$；当 $u_i < 0$ 时二极管正偏导通，$u_O = u_i < 0$，最低点为 $-10\\text{ V}$。",
    "keyFormula": "$u_O = \\begin{cases} 0, & u_i \\ge 0 \\\\ u_i, & u_i < 0 \\end{cases}$"
  },
  {
    "id": "c1-q22",
    "chapter": 1,
    "sourceId": "c1-p1-2",
    "sourceLabel": "习题 1.2 · 参数变式",
    "isHomeworkCore": true,
    "variantTag": "参数变式",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 P1.2 电路中，若改用恒压降模型分析硅二极管（导通压降 $U_{\\text{on}} = 0.7\\text{ V}$），输入仍为 $u_i = 10\\sin\\omega t\\text{ (V)}$，则输出电压 $u_O$ 的峰值（最大值）为多少（单位：$\\text{V}$）？",
    "images": [
      "assets/circuits/p1_2.png"
    ],
    "imageCaption": "图 P1.2 二极管串联电路",
    "answer": {
      "display": "9.3 V",
      "unit": "V",
      "numValue": 9.3,
      "tolerance": 0.1,
      "aliases": [
        "9.3",
        "9.3V"
      ]
    },
    "explanation": "采用恒压降模型时，只有当 $u_i > 0.7\\text{ V}$ 时二极管才导通，且导通后 $u_O = u_i - U_{\\text{on}}$。当 $u_i$ 达到峰值 $10\\text{ V}$ 时：\n$$u_{O\\max} = 10 - 0.7 = 9.3\\text{ V}$$",
    "keyFormula": "$u_{O\\max} = U_{im} - U_{\\text{on}}$"
  },
  {
    "id": "c1-q23",
    "chapter": 1,
    "sourceId": "c1-p1-2",
    "sourceLabel": "习题 1.2 · 故障诊断",
    "isHomeworkCore": true,
    "variantTag": "故障诊断",
    "type": "judge",
    "difficulty": 1,
    "stem": "判断：若图 P1.2 中的二极管因击穿发生内部永久短路故障，则输出电压 $u_O$ 将不再整流，而是完整复现正弦输入电压 $u_i = 10\\sin\\omega t\\text{ (V)}$。",
    "images": [
      "assets/circuits/p1_2.png"
    ],
    "imageCaption": "图 P1.2 二极管串联电路",
    "answer": true,
    "explanation": "正确。二极管内部短路后相当于一根导线，输入电源 $u_i$ 直接加在电阻 $R$ 两端，因此 $u_O = u_i = 10\\sin\\omega t\\text{ (V)}$。",
    "keyFormula": "$\\text{D 短路} \\Rightarrow u_O = u_i$"
  },
  {
    "id": "c1-q24",
    "chapter": 1,
    "sourceId": "c1-p1-4",
    "sourceLabel": "习题 1.4 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 1,
    "stem": "如图所示电路，直流偏置电源为 $2\\text{ V}$，限流电阻 $R = 500\\ \\Omega$，二极管正向压降 $U_D = 0.7\\text{ V}$，电容 $C$ 对交流信号视为短路。求流过二极管的静态直流电流 $I_D$（单位：$\\text{mA}$）。",
    "images": [
      "assets/circuits/p1_4.png"
    ],
    "imageCaption": "图 P1.4 二极管直流通路与交流微变分析电路",
    "answer": {
      "display": "2.6 mA",
      "unit": "mA",
      "numValue": 2.6,
      "tolerance": 0.05,
      "aliases": [
        "2.6",
        "2.6mA"
      ]
    },
    "explanation": "画直流通路时电容 $C$ 视为开路，直流电源 $2\\text{ V}$ 经电阻 $R = 500\\ \\Omega$ 向二极管正向供电，则：\n$$I_D = \\frac{V - U_D}{R} = \\frac{2 - 0.7}{500\\ \\Omega} = 0.0026\\text{ A} = 2.6\\text{ mA}$$",
    "keyFormula": "$I_D = \\frac{V - U_D}{R}$"
  },
  {
    "id": "c1-q25",
    "chapter": 1,
    "sourceId": "c1-p1-4",
    "sourceLabel": "习题 1.4 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 P1.4 中，已知静态电流 $I_D = 2.6\\text{ mA}$，常温下热电压 $U_T \\approx 26\\text{ mV}$，求二极管在该静态工作点处的交流动态电阻 $r_d$（单位：$\\Omega$）。",
    "images": [
      "assets/circuits/p1_4.png"
    ],
    "imageCaption": "图 P1.4 二极管直流通路与交流微变分析电路",
    "answer": {
      "display": "10 Ω",
      "unit": "Ω",
      "numValue": 10,
      "tolerance": 0.3,
      "aliases": [
        "10",
        "10.0",
        "10Ω",
        "10ohm"
      ]
    },
    "explanation": "二极管在正向导通区小信号微变等效电阻为：\n$$r_d \\approx \\frac{U_T}{I_D} = \\frac{26\\text{ mV}}{2.6\\text{ mA}} = 10\\ \\Omega$$",
    "keyFormula": "$r_d \\approx \\frac{U_T}{I_D} \\approx \\frac{26\\text{ mV}}{I_D(\\text{mA})}$"
  },
  {
    "id": "c1-q26",
    "chapter": 1,
    "sourceId": "c1-p1-4",
    "sourceLabel": "习题 1.4 · 大题改单选",
    "isHomeworkCore": true,
    "variantTag": "大题改单选",
    "type": "single",
    "difficulty": 2,
    "stem": "在图 P1.4 电路中，直流电源 $2\\text{ V}$，$R = 500\\ \\Omega$，$U_D = 0.7\\text{ V}$，$U_T \\approx 26\\text{ mV}$。若交流信号源 $u_i$ 为有效值 $10\\text{ mV}$ 的正弦波（$C$ 对交流短路），则流过二极管的交流电流有效值 $I_d$ 为（ ）。",
    "images": [
      "assets/circuits/p1_4.png"
    ],
    "imageCaption": "图 P1.4 二极管直流通路与交流微变分析电路",
    "options": [
      "$0.02\\text{ mA}$",
      "$1\\text{ mA}$",
      "$2.6\\text{ mA}$",
      "$10\\text{ mA}$"
    ],
    "answer": 1,
    "explanation": "画交流通路：电容 $C$ 短路，$2\\text{ V}$ 直流电压源对交流短路（接地），电阻 $R$ 与二极管动态电阻 $r_d$ 并联直接跨接在 $u_i$ 两端，故加在二极管两端的交流电压有效值即为 $U_i = 10\\text{ mV}$。由 $r_d = 10\\ \\Omega$ 得：\n$$I_d = \\frac{U_i}{r_d} = \\frac{10\\text{ mV}}{10\\ \\Omega} = 1\\text{ mA}$$",
    "keyFormula": "$I_d = \\frac{U_i}{r_d}$"
  },
  {
    "id": "c1-q27",
    "chapter": 1,
    "sourceId": "c1-p1-4",
    "sourceLabel": "习题 1.4 · 参数变式",
    "isHomeworkCore": true,
    "variantTag": "参数变式",
    "type": "fill",
    "difficulty": 2,
    "stem": "参数变式：若将图 P1.4 中的直流偏置电源由 $2\\text{ V}$ 提高至 $3.3\\text{ V}$，其余参数不变（$R = 500\\ \\Omega$，$U_D = 0.7\\text{ V}$，$U_T = 26\\text{ mV}$，$U_i = 10\\text{ mV}$），求此时流过二极管的交流电流有效值 $I_d$（单位：$\\text{mA}$）。",
    "images": [
      "assets/circuits/p1_4.png"
    ],
    "imageCaption": "图 P1.4 二极管直流通路与交流微变分析电路",
    "answer": {
      "display": "2 mA",
      "unit": "mA",
      "numValue": 2,
      "tolerance": 0.05,
      "aliases": [
        "2",
        "2.0",
        "2mA"
      ]
    },
    "explanation": "直流偏置提高后：\n$$I_D = \\frac{3.3 - 0.7}{500\\ \\Omega} = 5.2\\text{ mA}$$\n$$r_d = \\frac{26\\text{ mV}}{5.2\\text{ mA}} = 5\\ \\Omega$$\n交流电流有效值：$I_d = \\frac{U_i}{r_d} = \\frac{10\\text{ mV}}{5\\ \\Omega} = 2\\text{ mA}$。可见静态电流加倍后，动态电阻减半，交流电流加倍。",
    "keyFormula": "$I_D \\uparrow 2\\times \\Rightarrow r_d \\downarrow \\frac{1}{2} \\Rightarrow I_d \\uparrow 2\\times$"
  },
  {
    "id": "c1-q28",
    "chapter": 1,
    "sourceId": "c1-p1-4",
    "sourceLabel": "习题 1.4 · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "judge",
    "difficulty": 2,
    "stem": "判断：二极管的微变等效动态电阻 $r_d$ 是由器件材料决定的固定常数，不随静态直流电流 $I_D$ 的大小而改变。",
    "answer": false,
    "explanation": "错误。二极管伏安特性是指数型非线性曲线，微变动态电阻 $r_d = \\frac{\\mathrm{d}u_D}{\\mathrm{d}i_D} \\approx \\frac{U_T}{I_D}$ 是曲线在 Q 点处斜率的倒数，强烈依赖于静态电流 $I_D$：$I_D$ 越大，$r_d$ 越小。",
    "keyFormula": "$r_d \\approx \\frac{U_T}{I_D}$"
  },
  {
    "id": "c1-q29",
    "chapter": 1,
    "sourceId": "c1-p1-6",
    "sourceLabel": "习题 1.6(1) · 大题改单选",
    "isHomeworkCore": true,
    "variantTag": "大题改单选",
    "type": "single",
    "difficulty": 2,
    "stem": "如图所示稳压管稳压电路，$R = 1\\text{ k}\\Omega$，$R_L = 500\\ \\Omega$，稳压管 $U_Z = 6\\text{ V}$，$I_{Z\\min} = 5\\text{ mA}$，$I_{Z\\max} = 25\\text{ mA}$。当输入直流电压 $U_I$ 分别为 $10\\text{ V}$、$15\\text{ V}$、$35\\text{ V}$ 时，输出电压 $U_O$ 依次约为（ ）。",
    "images": [
      "assets/circuits/p1_6.png"
    ],
    "imageCaption": "图 P1.6 稳压管并联型稳压电路",
    "options": [
      "$3.33\\text{ V}$、$6\\text{ V}$、$6\\text{ V}$",
      "$6\\text{ V}$、$6\\text{ V}$、$6\\text{ V}$",
      "$3.33\\text{ V}$、$5\\text{ V}$、$6\\text{ V}$",
      "$5\\text{ V}$、$6\\text{ V}$、$11.7\\text{ V}$"
    ],
    "answer": 2,
    "explanation": "先判断稳压管是否击穿：假设稳压管断开，电阻分压得 $U'_O = U_I \\frac{R_L}{R + R_L} = \\frac{1}{3} U_I$。\n- $U_I = 10\\text{ V}$：$U'_O = 3.33\\text{ V} < 6\\text{ V}$，稳压管截止，$U_O \\approx 3.33\\text{ V}$；\n- $U_I = 15\\text{ V}$：$U'_O = 5\\text{ V} < 6\\text{ V}$，稳压管仍不击穿，$U_O = 5\\text{ V}$；\n- $U_I = 35\\text{ V}$：$U'_O = 11.67\\text{ V} > 6\\text{ V}$，稳压管击穿；校核电流：$I_R = \\frac{35 - 6}{1\\text{ k}\\Omega} = 29\\text{ mA}$，$I_L = \\frac{6}{0.5\\text{ k}\\Omega} = 12\\text{ mA}$，$I_Z = 29 - 12 = 17\\text{ mA} \\in [5, 25]\\text{ mA}$，正常稳压 $U_O = 6\\text{ V}$。",
    "keyFormula": "$U'_O = U_I\\frac{R_L}{R + R_L},\\; I_Z = \\frac{U_I - U_Z}{R} - \\frac{U_Z}{R_L}$"
  },
  {
    "id": "c1-q30",
    "chapter": 1,
    "sourceId": "c1-p1-6",
    "sourceLabel": "习题 1.6 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 P1.6 电路中（$R = 1\\text{ k}\\Omega$，$R_L = 500\\ \\Omega$，$U_Z = 6\\text{ V}$，$I_{Z\\min} = 5\\text{ mA}$，$I_{Z\\max} = 25\\text{ mA}$），严格计及最小稳定电流 $I_{Z\\min} = 5\\text{ mA}$ 时，使电路进入正常稳压状态的最小输入电压 $U_{I\\min}$ 为多少（单位：$\\text{V}$）？",
    "images": [
      "assets/circuits/p1_6.png"
    ],
    "imageCaption": "图 P1.6 稳压管并联型稳压电路",
    "answer": {
      "display": "23 V",
      "unit": "V",
      "numValue": 23,
      "tolerance": 0.3,
      "aliases": [
        "23",
        "23.0",
        "23V"
      ]
    },
    "explanation": "稳压管正常稳压时 $U_O = U_Z = 6\\text{ V}$，负载电流 $I_L = \\frac{U_Z}{R_L} = \\frac{6}{0.5\\text{ k}\\Omega} = 12\\text{ mA}$。计及最小稳定电流 $I_{Z\\min} = 5\\text{ mA}$，限流电阻中最小电流 $I_{R\\min} = I_L + I_{Z\\min} = 12 + 5 = 17\\text{ mA}$。因此：\n$$U_{I\\min} = U_Z + I_{R\\min} R = 6 + 17\\text{ mA} \\times 1\\text{ k}\\Omega = 23\\text{ V}$$",
    "keyFormula": "$U_{I\\min} = U_Z + \\left(\\frac{U_Z}{R_L} + I_{Z\\min}\\right) R$"
  },
  {
    "id": "c1-q31",
    "chapter": 1,
    "sourceId": "c1-p1-6",
    "sourceLabel": "习题 1.6 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 P1.6 电路中（$R = 1\\text{ k}\\Omega$，$R_L = 500\\ \\Omega$，$U_Z = 6\\text{ V}$），当输入电压 $U_I = 35\\text{ V}$ 且负载正常接入时，流过稳压管的电流 $I_Z$ 为多少（单位：$\\text{mA}$）？",
    "images": [
      "assets/circuits/p1_6.png"
    ],
    "imageCaption": "图 P1.6 稳压管并联型稳压电路",
    "answer": {
      "display": "17 mA",
      "unit": "mA",
      "numValue": 17,
      "tolerance": 0.3,
      "aliases": [
        "17",
        "17.0",
        "17mA"
      ]
    },
    "explanation": "限流电阻电流 $I_R = \\frac{U_I - U_Z}{R} = \\frac{35 - 6}{1\\text{ k}\\Omega} = 29\\text{ mA}$，负载电流 $I_L = \\frac{U_Z}{R_L} = \\frac{6}{0.5\\text{ k}\\Omega} = 12\\text{ mA}$，由节点 KCL 得：\n$$I_Z = I_R - I_L = 29 - 12 = 17\\text{ mA}$$",
    "keyFormula": "$I_Z = I_R - I_L$"
  },
  {
    "id": "c1-q32",
    "chapter": 1,
    "sourceId": "c1-p1-6",
    "sourceLabel": "习题 1.6(2) · 故障诊断",
    "isHomeworkCore": true,
    "variantTag": "故障诊断",
    "type": "single",
    "difficulty": 2,
    "stem": "在图 P1.6 电路中（$R = 1\\text{ k}\\Omega$，$R_L = 500\\ \\Omega$，$U_Z = 6\\text{ V}$，$I_{Z\\min} = 5\\text{ mA}$，$I_{Z\\max} = 25\\text{ mA}$），当 $U_I = 35\\text{ V}$ 时，如果负载电阻 $R_L$ 突然开路，电路将发生什么现象（ ）。",
    "images": [
      "assets/circuits/p1_6.png"
    ],
    "imageCaption": "图 P1.6 稳压管并联型稳压电路",
    "options": [
      "稳压管电流降至 $12\\text{ mA}$，稳压效果反而更好",
      "输出电压保持 $6\\text{ V}$ 不变，稳压管安全工作",
      "稳压管退出击穿区，输出电压升至 $35\\text{ V}$",
      "稳压管电流升至 $29\\text{ mA} > I_{Z\\max}$，稳压管因功耗过大而损坏"
    ],
    "answer": 3,
    "explanation": "当负载开路（$I_L = 0$）时，限流电阻中的全部电流 $I_R = \\frac{35 - 6}{1\\text{ k}\\Omega} = 29\\text{ mA}$ 都将流过稳压管。由于 $I_Z = 29\\text{ mA} > I_{Z\\max} = 25\\text{ mA}$，超过最大稳定电流，稳压管会因功耗过大而热击穿损坏。",
    "keyFormula": "$R_L \\to \\infty \\Rightarrow I_Z = \\frac{U_I - U_Z}{R} = 29\\text{ mA} > I_{Z\\max}$"
  },
  {
    "id": "c1-q33",
    "chapter": 1,
    "sourceId": "c1-p1-6",
    "sourceLabel": "习题 1.6 · 参数变式",
    "isHomeworkCore": true,
    "variantTag": "参数变式",
    "type": "fill",
    "difficulty": 3,
    "stem": "参数变式：在图 P1.6 电路中（$R = 1\\text{ k}\\Omega$，$U_Z = 6\\text{ V}$，$I_{Z\\max} = 25\\text{ mA}$），为了保证即使负载 $R_L$ 开路（空载）时稳压管也绝对不被烧毁，允许的最高输入电压 $U_{I\\max}$ 为多少（单位：$\\text{V}$）？",
    "images": [
      "assets/circuits/p1_6.png"
    ],
    "imageCaption": "图 P1.6 稳压管并联型稳压电路",
    "answer": {
      "display": "31 V",
      "unit": "V",
      "numValue": 31,
      "tolerance": 0.3,
      "aliases": [
        "31",
        "31.0",
        "31V"
      ]
    },
    "explanation": "空载时 $I_L = 0$，流过稳压管的电流最大，要求 $I_Z = \\frac{U_{I\\max} - U_Z}{R} \\le I_{Z\\max}$，故：\n$$U_{I\\max} = U_Z + I_{Z\\max} R = 6 + 25\\text{ mA} \\times 1\\text{ k}\\Omega = 31\\text{ V}$$",
    "keyFormula": "$U_{I\\max} = U_Z + I_{Z\\max} R$"
  },
  {
    "id": "c1-q34",
    "chapter": 1,
    "sourceId": "c1-p1-6",
    "sourceLabel": "习题 1.6 · 多选综合",
    "isHomeworkCore": true,
    "variantTag": "多选综合",
    "type": "multi",
    "difficulty": 2,
    "stem": "关于稳压管稳压电路工作原理与设计要点的说法，正确的有（ ）。",
    "options": [
      "稳压管必须反向接入电路，工作在反向击穿区",
      "电路中必须串联限流电阻 $R$，以吸收输入电压变化并限制稳压管电流",
      "在输入电压波动与负载变化的全范围内，均须保证 $I_{Z\\min} \\le I_Z \\le I_{Z\\max}$",
      "若将稳压管正负极接反（正向导通），其两端仍能稳定输出 $U_Z$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "稳压管利用反向电击穿的陡峭伏安特性实现稳压（A 正确）；限流电阻 $R$ 同时起到分压调节与保护作用（B 正确）；稳定条件为 $I_{Z\\min} \\le I_Z \\le I_{Z\\max}$（C 正确）。若正负极反接，稳压管如同普通二极管正向导通，两端电压仅约 $0.7\\text{ V}$，无法得到 $U_Z$（D 错误）。",
    "keyFormula": "$I_{Z\\min} \\le I_Z \\le I_{Z\\max}$"
  },
  {
    "id": "c1-q35",
    "chapter": 1,
    "sourceId": "c1-p1-10",
    "sourceLabel": "习题 1.10 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "如图所示电路，已知 $V_{CC} = 12\\text{ V}$，$R_c = 1\\text{ k}\\Omega$，$R_b = 5\\text{ k}\\Omega$，$U_{BE} = 0.7\\text{ V}$，$\\beta = 50$。忽略饱和压降 $U_{CES}$（即取 $U_{CES} \\approx 0\\text{ V}$），求晶体管的临界饱和基极电流 $I_{BS}$（单位：$\\text{mA}$）。",
    "images": [
      "assets/circuits/p1_10.png"
    ],
    "imageCaption": "图 P1.10 晶体管工作状态判别电路（可调直流电源标作 $u_I$）",
    "answer": {
      "display": "0.24 mA",
      "unit": "mA",
      "numValue": 0.24,
      "tolerance": 0.01,
      "aliases": [
        "0.24",
        "0.24mA",
        "240uA"
      ]
    },
    "explanation": "忽略 $U_{CES}$ 时，临界饱和集电极电流 $I_{CS} \\approx \\frac{V_{CC}}{R_c} = \\frac{12\\text{ V}}{1\\text{ k}\\Omega} = 12\\text{ mA}$，故临界饱和基极电流：\n$$I_{BS} = \\frac{I_{CS}}{\\beta} = \\frac{12\\text{ mA}}{50} = 0.24\\text{ mA}$$（注：若计 $U_{CES} = 0.3\\text{ V}$，则为 $0.234\\text{ mA}$）。",
    "keyFormula": "$I_{BS} \\approx \\frac{V_{CC}}{\\beta R_c}$"
  },
  {
    "id": "c1-q36",
    "chapter": 1,
    "sourceId": "c1-p1-10",
    "sourceLabel": "习题 1.10 · 大题改单选",
    "isHomeworkCore": true,
    "variantTag": "大题改单选",
    "type": "single",
    "difficulty": 1,
    "stem": "在图 P1.10 电路中（$V_{CC} = 12\\text{ V}$，$R_c = 1\\text{ k}\\Omega$，$R_b = 5\\text{ k}\\Omega$，$U_{BE} = 0.7\\text{ V}$，$\\beta = 50$），当输入直流电压 $V_{BB} = 0\\text{ V}$（图中可调直流电源标作 $u_I$）时，晶体管的工作状态和输出电压 $u_O$ 分别为（ ）。",
    "images": [
      "assets/circuits/p1_10.png"
    ],
    "imageCaption": "图 P1.10 晶体管工作状态判别电路（可调直流电源标作 $u_I$）",
    "options": [
      "截止区，$u_O = 12\\text{ V}$",
      "放大区，$u_O = 6\\text{ V}$",
      "饱和区，$u_O = 0\\text{ V}$",
      "截止区，$u_O = 0\\text{ V}$"
    ],
    "answer": 0,
    "explanation": "当 $V_{BB} = 0\\text{ V}$ 时，发射结电压 $U_{BE} = 0 < 0.7\\text{ V}$，发射结未导通，晶体管处于截止区，故 $I_B = 0$，$I_C = 0$，$u_O = V_{CC} - I_C R_c = 12\\text{ V}$。",
    "keyFormula": "$V_{BB} = 0 \\Rightarrow \\text{截止，} u_O = V_{CC} = 12\\text{ V}$"
  },
  {
    "id": "c1-q37",
    "chapter": 1,
    "sourceId": "c1-p1-10",
    "sourceLabel": "习题 1.10 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 P1.10 电路中（$V_{CC} = 12\\text{ V}$，$R_c = 1\\text{ k}\\Omega$，$R_b = 5\\text{ k}\\Omega$，$U_{BE} = 0.7\\text{ V}$，$\\beta = 50$），当 $V_{BB} = 1\\text{ V}$（图中可调直流电源标作 $u_I$）时，求输出电压 $u_O$（单位：$\\text{V}$）。",
    "images": [
      "assets/circuits/p1_10.png"
    ],
    "imageCaption": "图 P1.10 晶体管工作状态判别电路（可调直流电源标作 $u_I$）",
    "answer": {
      "display": "9 V",
      "unit": "V",
      "numValue": 9,
      "tolerance": 0.1,
      "aliases": [
        "9",
        "9.0",
        "9V"
      ]
    },
    "explanation": "计算基极电流：$I_B = \\frac{V_{BB} - U_{BE}}{R_b} = \\frac{1 - 0.7}{5\\text{ k}\\Omega} = 0.06\\text{ mA} < I_{BS} = 0.24\\text{ mA}$，故晶体管工作在放大区。$I_C = \\beta I_B = 50 \\times 0.06 = 3\\text{ mA}$，因此：\n$$u_O = V_{CC} - I_C R_c = 12 - 3 \\times 1 = 9\\text{ V}$$",
    "keyFormula": "$I_B < I_{BS} \\Rightarrow u_O = V_{CC} - \\beta I_B R_c$"
  },
  {
    "id": "c1-q38",
    "chapter": 1,
    "sourceId": "c1-p1-10",
    "sourceLabel": "习题 1.10 · 大题改单选",
    "isHomeworkCore": true,
    "variantTag": "大题改单选",
    "type": "single",
    "difficulty": 2,
    "stem": "在图 P1.10 电路中（$V_{CC} = 12\\text{ V}$，$R_c = 1\\text{ k}\\Omega$，$R_b = 5\\text{ k}\\Omega$，$U_{BE} = 0.7\\text{ V}$，$\\beta = 50$），当 $V_{BB} = 3\\text{ V}$（图中可调直流电源标作 $u_I$）时，晶体管的工作状态及输出电压 $u_O$ 分别为（ ）。",
    "images": [
      "assets/circuits/p1_10.png"
    ],
    "imageCaption": "图 P1.10 晶体管工作状态判别电路（可调直流电源标作 $u_I$）",
    "options": [
      "放大区，$u_O = -11\\text{ V}$",
      "饱和区，$u_O = U_{CES} \\approx 0\\text{ V}$（或 $0.3\\text{ V}$）",
      "放大区，$u_O = 3\\text{ V}$",
      "截止区，$u_O = 12\\text{ V}$"
    ],
    "answer": 1,
    "explanation": "计算基极电流：$I_B = \\frac{3 - 0.7}{5\\text{ k}\\Omega} = 0.46\\text{ mA} > I_{BS} = 0.24\\text{ mA}$。若按放大公式算得 $I_C = 23\\text{ mA}$ 超过电源极限 $12\\text{ mA}$，说明管子已深度饱和，$u_O = U_{CES} \\approx 0\\text{ V}$（实际硅管约 $0.3\\text{ V}$）。",
    "keyFormula": "$I_B = 0.46\\text{ mA} > I_{BS} \\Rightarrow \\text{饱和，} u_O = U_{CES}$"
  },
  {
    "id": "c1-q39",
    "chapter": 1,
    "sourceId": "c1-p1-10",
    "sourceLabel": "习题 1.10 · 参数变式",
    "isHomeworkCore": true,
    "variantTag": "参数变式",
    "type": "fill",
    "difficulty": 3,
    "stem": "参数变式：在图 P1.10 电路中（$V_{CC} = 12\\text{ V}$，$R_c = 1\\text{ k}\\Omega$，$R_b = 5\\text{ k}\\Omega$，$U_{BE} = 0.7\\text{ V}$，$\\beta = 50$，忽略 $U_{CES}$），欲使晶体管刚好进入临界饱和状态，所需的最小输入电压 $V_{BB}$（图中可调直流电源标作 $u_I$）为多少（单位：$\\text{V}$）？",
    "images": [
      "assets/circuits/p1_10.png"
    ],
    "imageCaption": "图 P1.10 晶体管工作状态判别电路（可调直流电源标作 $u_I$）",
    "answer": {
      "display": "1.9 V",
      "unit": "V",
      "numValue": 1.9,
      "tolerance": 0.05,
      "aliases": [
        "1.9",
        "1.90",
        "1.9V"
      ]
    },
    "explanation": "临界饱和基极电流 $I_{BS} = \\frac{V_{CC}}{\\beta R_c} = 0.24\\text{ mA}$，则所需临界输入电压为：\n$$V_{BB\\min} = U_{BE} + I_{BS} R_b = 0.7 + 0.24\\text{ mA} \\times 5\\text{ k}\\Omega = 0.7 + 1.2 = 1.9\\text{ V}$$",
    "keyFormula": "$V_{BB\\text{临界}} = U_{BE} + I_{BS} R_b$"
  },
  {
    "id": "c1-q40",
    "chapter": 1,
    "sourceId": "c1-p1-10",
    "sourceLabel": "习题 1.10 · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "judge",
    "difficulty": 2,
    "stem": "判断：在图 P1.10 电路中，当 $V_{BB} = 3\\text{ V}$（图中可调直流电源标作 $u_I$）时管子已处于深度饱和状态；此时若将管子更换为 $\\beta = 100$ 的同型号硅管，集电极电流 $I_C$ 将增大一倍，输出电压 $u_O$ 会变为负值。",
    "images": [
      "assets/circuits/p1_10.png"
    ],
    "imageCaption": "图 P1.10 晶体管工作状态判别电路（可调直流电源标作 $u_I$）",
    "answer": false,
    "explanation": "错误。晶体管进入饱和区后失去电流放大控制能力，$I_C$ 不再等于 $\\beta I_B$，而是完全由外电路决定：$I_{CS} \\approx \\frac{V_{CC} - U_{CES}}{R_c}$，输出电压钳位在 $U_{CES} > 0$，绝不会随 $\\beta$ 增大而变为负值。",
    "keyFormula": "$\\text{饱和区：} I_{CS} \\approx \\frac{V_{CC} - U_{CES}}{R_c} \\text{（与 } \\beta \\text{ 无关）}$"
  },
  {
    "id": "c2-q01",
    "chapter": 2,
    "sourceId": "c2-p2-4",
    "sourceLabel": "习题 2.4 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 1,
    "stem": "如图所示固定偏置共射放大电路，已知 $V_{CC} = 12\\text{ V}$，$V_{BB} = 1\\text{ V}$，$R_b = 15\\text{ k}\\Omega$，$R_c = 3\\text{ k}\\Omega$，$U_{BEQ} = 0.7\\text{ V}$，由输出特性曲线知 $\\beta = 100$。求空载（$R_L = \\infty$）时的静态管压降 $U_{CEQ}$（单位：$\\text{V}$）。",
    "images": [
      "assets/circuits/p2_4.png"
    ],
    "imageCaption": "图 P2.4 固定偏置共射电路（注意 $R_L$ 直接耦合在集电极与地之间）",
    "answer": {
      "display": "6 V",
      "unit": "V",
      "numValue": 6,
      "tolerance": 0.1,
      "aliases": [
        "6",
        "6.0",
        "6V"
      ]
    },
    "explanation": "空载时基极电流 $I_{BQ} = \\frac{V_{BB} - U_{BEQ}}{R_b} = \\frac{1 - 0.7}{15\\text{ k}\\Omega} = 20\\ \\mu\\text{A}$，集电极电流 $I_{CQ} = \\beta I_{BQ} = 100 \\times 20\\ \\mu\\text{A} = 2\\text{ mA}$，因此：\n$$U_{CEQ} = V_{CC} - I_{CQ} R_c = 12 - 2 \\times 3 = 6\\text{ V}$$",
    "keyFormula": "$I_{BQ} = \\frac{V_{BB} - U_{BEQ}}{R_b},\\; U_{CEQ} = V_{CC} - I_{CQ} R_c$"
  },
  {
    "id": "c2-q02",
    "chapter": 2,
    "sourceId": "c2-p2-4",
    "sourceLabel": "习题 2.4 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 P2.4 空载电路中，已知 $V_{CC} = 12\\text{ V}$，静态管压降 $U_{CEQ} = 6\\text{ V}$，饱和压降 $U_{CES} = 0.7\\text{ V}$。求该电路空载时的最大不失真输出电压有效值 $U_{om}$（单位：$\\text{V}$，保留两位小数）。",
    "images": [
      "assets/circuits/p2_4.png"
    ],
    "imageCaption": "图 P2.4 固定偏置共射电路",
    "answer": {
      "display": "3.75 V",
      "unit": "V",
      "numValue": 3.75,
      "tolerance": 0.08,
      "aliases": [
        "3.75",
        "3.74",
        "3.75V"
      ]
    },
    "explanation": "空载时 $u_{CE}$ 向上最大摆幅为 $V_{CC} - U_{CEQ} = 12 - 6 = 6\\text{ V}$，向下最大摆幅为 $U_{CEQ} - U_{CES} = 6 - 0.7 = 5.3\\text{ V}$。最大不失真输出峰值取两者较小值 $U_{om\\text{峰值}} = 5.3\\text{ V}$，故有效值为：\n$$U_{om} = \\frac{5.3}{\\sqrt{2}} \\approx 3.75\\text{ V}$$",
    "keyFormula": "$U_{om} = \\frac{\\min(U_{CEQ} - U_{CES},\\; V_{CC} - U_{CEQ})}{\\sqrt{2}}$"
  },
  {
    "id": "c2-q03",
    "chapter": 2,
    "sourceId": "c2-p2-4",
    "sourceLabel": "习题 2.4 · 大题改单选",
    "isHomeworkCore": true,
    "variantTag": "大题改单选",
    "type": "single",
    "difficulty": 2,
    "stem": "在图 P2.4 中，若在集电极与地之间直接接入负载电阻 $R_L = 3\\text{ k}\\Omega$（无输出耦合电容），对集电极外电路（$V_{CC}=12\\text{ V}$、$R_c=3\\text{ k}\\Omega$、$R_L=3\\text{ k}\\Omega$）作戴维南等效，等效电源 $V'_{CC}$ 与等效电阻 $R'_c$ 分别为（ ）。",
    "images": [
      "assets/circuits/p2_4.png"
    ],
    "imageCaption": "图 P2.4 直接耦合负载的共射电路",
    "options": [
      "$V'_{CC} = 6\\text{ V},\\; R'_c = 6\\text{ k}\\Omega$",
      "$V'_{CC} = 12\\text{ V},\\; R'_c = 1.5\\text{ k}\\Omega$",
      "$V'_{CC} = 6\\text{ V},\\; R'_c = 1.5\\text{ k}\\Omega$",
      "$V'_{CC} = 12\\text{ V},\\; R'_c = 3\\text{ k}\\Omega$"
    ],
    "answer": 2,
    "explanation": "因无输出耦合电容，$R_L$ 直接接于集电极与地之间，既参与直流分压也参与交流并联。从集电极看出去的戴维南等效电路为：\n$$V'_{CC} = V_{CC} \\frac{R_L}{R_c + R_L} = 12 \\times \\frac{3}{3 + 3} = 6\\text{ V},\\quad R'_c = R_c \\parallel R_L = 3 \\parallel 3 = 1.5\\text{ k}\\Omega$$",
    "keyFormula": "$V'_{CC} = V_{CC}\\frac{R_L}{R_c + R_L},\\; R'_c = R_c \\parallel R_L$"
  },
  {
    "id": "c2-q04",
    "chapter": 2,
    "sourceId": "c2-p2-4",
    "sourceLabel": "习题 2.4 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 P2.4 中（$V_{CC} = 12\\text{ V}$，$R_c = 3\\text{ k}\\Omega$），当集电极直接接入 $R_L = 3\\text{ k}\\Omega$ 后，已知 $I_{BQ} = 20\\ \\mu\\text{A}$，$I_{CQ} = 2\\text{ mA}$，求此时新的静态管压降 $U_{CEQ}$（单位：$\\text{V}$）。",
    "images": [
      "assets/circuits/p2_4.png"
    ],
    "imageCaption": "图 P2.4 直接耦合负载的共射电路",
    "answer": {
      "display": "3 V",
      "unit": "V",
      "numValue": 3,
      "tolerance": 0.1,
      "aliases": [
        "3",
        "3.0",
        "3V"
      ]
    },
    "explanation": "利用集电极回路的戴维南等效参数 $V'_{CC} = 6\\text{ V}$、$R'_c = 1.5\\text{ k}\\Omega$，且基极回路不受影响仍为 $I_{CQ} = 2\\text{ mA}$，得：\n$$U_{CEQ} = V'_{CC} - I_{CQ} R'_c = 6 - 2\\text{ mA} \\times 1.5\\text{ k}\\Omega = 3\\text{ V}$$",
    "keyFormula": "$U_{CEQ} = V'_{CC} - I_{CQ} R'_c$"
  },
  {
    "id": "c2-q05",
    "chapter": 2,
    "sourceId": "c2-p2-4",
    "sourceLabel": "习题 2.4 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 3,
    "stem": "在图 P2.4 中直接接入 $R_L = 3\\text{ k}\\Omega$ 后，求此时的最大不失真输出电压有效值 $U_{om}$（已知 $V'_{CC} = 6\\text{ V}$，$U_{CEQ} = 3\\text{ V}$，$U_{CES} = 0.7\\text{ V}$，单位：$\\text{V}$，保留两位小数）。",
    "images": [
      "assets/circuits/p2_4.png"
    ],
    "imageCaption": "图 P2.4 直接耦合负载的共射电路",
    "answer": {
      "display": "1.63 V",
      "unit": "V",
      "numValue": 1.63,
      "tolerance": 0.05,
      "aliases": [
        "1.63",
        "1.62",
        "1.63V"
      ]
    },
    "explanation": "直接耦合带载后，交直流负载线重合，截止点电压为 $V'_{CC} = 6\\text{ V}$，静态工作点 $U_{CEQ} = 3\\text{ V}$。向上最大摆幅 $6 - 3 = 3\\text{ V}$，向下最大摆幅 $3 - 0.7 = 2.3\\text{ V}$。故不失真峰值为 $2.3\\text{ V}$，有效值：\n$$U_{om} = \\frac{2.3}{\\sqrt{2}} \\approx 1.63\\text{ V}$$",
    "keyFormula": "$U_{om} = \\frac{\\min(U_{CEQ} - U_{CES},\\; V'_{CC} - U_{CEQ})}{\\sqrt{2}}$"
  },
  {
    "id": "c2-q06",
    "chapter": 2,
    "sourceId": "c2-p2-4",
    "sourceLabel": "习题 2.4 · 波形判别",
    "isHomeworkCore": true,
    "variantTag": "波形判别",
    "type": "single",
    "difficulty": 2,
    "stem": "在图 P2.4 空载共射放大电路中，若减小偏置电阻 $R_b$ 使静态工作点 $Q$ 过高（靠近饱和区），逐渐增大正弦输入信号 $u_i$ 时，输出电压 $u_O$ 的波形将首先出现（ ）。",
    "images": [
      "assets/circuits/p2_4.png"
    ],
    "imageCaption": "图 P2.4 固定偏置共射电路",
    "options": [
      "截止失真，表现为输出电压 $u_O$ 的顶部（正半周）削波",
      "饱和失真，表现为输出电压 $u_O$ 的顶部（正半周）削波",
      "截止失真，表现为输出电压 $u_O$ 的底部（负半周）削波",
      "饱和失真，表现为输出电压 $u_O$ 的底部（负半周）削波"
    ],
    "answer": 3,
    "explanation": "对于 NPN 管共射电路，$Q$ 点过高靠近饱和区时，输入正半周使 $i_B$、$i_C$ 增大进入饱和区，$u_{CE} = u_O$ 下降到 $U_{CES}$ 后不能继续下降，因此输出电压 $u_O$ 出现底部（负半周）削波，即饱和失真。",
    "keyFormula": "$\\text{NPN 共射：} Q \\text{ 过高} \\Rightarrow \\text{饱和失真（}u_O\\text{ 底部削波）}$"
  },
  {
    "id": "c2-q07",
    "chapter": 2,
    "sourceId": "c2-p2-4",
    "sourceLabel": "习题 2.4 · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "judge",
    "difficulty": 2,
    "stem": "判断：图 P2.4 中负载电阻 $R_L$ 直接接在集电极与地之间（无输出耦合电容），因此接入 $R_L$ 不仅改变交流负载线斜率，还会改变电路的静态工作点 $U_{CEQ}$。",
    "images": [
      "assets/circuits/p2_4.png"
    ],
    "imageCaption": "图 P2.4 直接耦合负载的共射电路",
    "answer": true,
    "explanation": "正确。若存在隔直输出耦合电容 $C_2$，则 $R_L$ 仅影响交流负载线而不改变 $Q$ 点；但图 P2.4 无输出耦合电容，$R_L$ 在直流通路中直接从集电极分流，导致 $V'_{CC}$ 和 $U_{CEQ}$ 同步下降。",
    "keyFormula": "$\\text{无输出电容} \\Rightarrow R_L \\text{ 同时影响直流与交流负载线}$"
  },
  {
    "id": "c2-q08",
    "chapter": 2,
    "sourceId": "c2-p2-6",
    "sourceLabel": "习题 2.6(1) · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "如图所示共射电路，$V_{CC} = 15\\text{ V}$，$R_c = 5.1\\text{ k}\\Omega$，$R_{b1} = 4.3\\text{ k}\\Omega$，$R_{b2} = 82\\text{ k}\\Omega$，$\\beta = 120$，$U_{BE} = 0.7\\text{ V}$。令输入端 $u_I = 0$（对地短路），求正常情况下的静态基极电流 $I_B$（单位：$\\mu\\text{A}$，保留一位小数）。",
    "images": [
      "assets/circuits/p2_6.png"
    ],
    "imageCaption": "图 P2.6 直接耦合共射电路与故障诊断",
    "answer": {
      "display": "11.6 μA",
      "unit": "μA",
      "numValue": 11.6,
      "tolerance": 0.4,
      "aliases": [
        "11.6",
        "11.6uA",
        "11.6μA"
      ]
    },
    "explanation": "令 $u_I = 0$ 后，$R_{b1}$ 一端接基极、另一端接地。对基极节点列 KCL：\n$$I_B = \\frac{V_{CC} - U_{BE}}{R_{b2}} - \\frac{U_{BE}}{R_{b1}} = \\frac{15 - 0.7}{82\\text{ k}\\Omega} - \\frac{0.7}{4.3\\text{ k}\\Omega} \\approx 0.1744 - 0.1628 = 0.0116\\text{ mA} = 11.6\\ \\mu\\text{A}$$",
    "keyFormula": "$I_B = \\frac{V_{CC} - U_{BE}}{R_{b2}} - \\frac{U_{BE}}{R_{b1}}$"
  },
  {
    "id": "c2-q09",
    "chapter": 2,
    "sourceId": "c2-p2-6",
    "sourceLabel": "习题 2.6(1) · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 P2.6 中，已知正常情况下 $I_B = 11.6\\ \\mu\\text{A}$，$\\beta = 120$，$V_{CC} = 15\\text{ V}$，$R_c = 5.1\\text{ k}\\Omega$，求静态集电极电位 $U_C$（单位：$\\text{V}$，保留一位小数）。",
    "images": [
      "assets/circuits/p2_6.png"
    ],
    "imageCaption": "图 P2.6 直接耦合共射电路与故障诊断",
    "answer": {
      "display": "7.9 V",
      "unit": "V",
      "numValue": 7.9,
      "tolerance": 0.2,
      "aliases": [
        "7.9",
        "7.90",
        "7.9V"
      ]
    },
    "explanation": "静态集电极电流 $I_C = \\beta I_B = 120 \\times 11.6\\ \\mu\\text{A} \\approx 1.39\\text{ mA}$，故集电极电位：\n$$U_C = V_{CC} - I_C R_c = 15 - 1.39\\text{ mA} \\times 5.1\\text{ k}\\Omega \\approx 15 - 7.1 = 7.9\\text{ V}$$",
    "keyFormula": "$U_C = V_{CC} - \\beta I_B R_c$"
  },
  {
    "id": "c2-q10",
    "chapter": 2,
    "sourceId": "c2-p2-6",
    "sourceLabel": "习题 2.6(3) · 故障诊断",
    "isHomeworkCore": true,
    "variantTag": "故障诊断",
    "type": "single",
    "difficulty": 2,
    "stem": "在图 P2.6 电路中（$V_{CC} = 15\\text{ V}$，$R_c = 5.1\\text{ k}\\Omega$，$R_{b1} = 4.3\\text{ k}\\Omega$，$R_{b2} = 82\\text{ k}\\Omega$，$\\beta = 120$，$U_{BE} = 0.7\\text{ V}$，$U_{CES} = 0.5\\text{ V}$），若电阻 $R_{b1}$ 发生开路故障（$u_I = 0$），则晶体管状态与 $U_C$ 变为（ ）。",
    "images": [
      "assets/circuits/p2_6.png"
    ],
    "imageCaption": "图 P2.6 直接耦合共射电路与故障诊断",
    "options": [
      "深度饱和，$U_C = U_{CES} = 0.5\\text{ V}$",
      "完全截止，$U_C = 15\\text{ V}$",
      "仍处放大区，$U_C \\approx 7.9\\text{ V}$",
      "发射结烧毁，$U_C = 0\\text{ V}$"
    ],
    "answer": 0,
    "explanation": "$R_{b1}$ 开路后不再有下拉分流支路，全部 $R_{b2}$ 电流注入基极：$I_B = \\frac{15 - 0.7}{82\\text{ k}\\Omega} \\approx 174.4\\ \\mu\\text{A}$。此时 $\\beta I_B \\approx 20.9\\text{ mA} \\gg I_{CS} = \\frac{15 - 0.5}{5.1\\text{ k}\\Omega} \\approx 2.84\\text{ mA}$，故晶体管深度饱和，$U_C = U_{CES} = 0.5\\text{ V}$。",
    "keyFormula": "$R_{b1}\\text{ 开路} \\Rightarrow I_B = 174.4\\ \\mu\\text{A} \\gg I_{BS} \\Rightarrow U_C = 0.5\\text{ V}$"
  },
  {
    "id": "c2-q11",
    "chapter": 2,
    "sourceId": "c2-p2-6",
    "sourceLabel": "习题 2.6(2) · 故障诊断",
    "isHomeworkCore": true,
    "variantTag": "故障诊断",
    "type": "single",
    "difficulty": 2,
    "stem": "在图 P2.6 电路中（令 $u_I = 0$），若电阻 $R_{b1}$ 发生短路故障，则晶体管的状态和集电极电位 $U_C$ 分别为（ ）。",
    "images": [
      "assets/circuits/p2_6.png"
    ],
    "imageCaption": "图 P2.6 直接耦合共射电路与故障诊断",
    "options": [
      "饱和，$U_C = 0.5\\text{ V}$",
      "截止，$U_C = 15\\text{ V}$",
      "放大，$U_C = 7.9\\text{ V}$",
      "烧毁，$U_C = 0\\text{ V}$"
    ],
    "answer": 1,
    "explanation": "$u_I = 0$ 且 $R_{b1}$ 短路时，晶体管基极被直接短接到地，$U_{BE} = 0\\text{ V}$，发射结零偏截止，$I_B = 0$、$I_C = 0$，故 $U_C = V_{CC} = 15\\text{ V}$。",
    "keyFormula": "$R_{b1}\\text{ 短路} \\Rightarrow U_B = 0 \\Rightarrow \\text{截止，} U_C = V_{CC}$"
  },
  {
    "id": "c2-q12",
    "chapter": 2,
    "sourceId": "c2-p2-6",
    "sourceLabel": "习题 2.6(5) · 故障诊断",
    "isHomeworkCore": true,
    "variantTag": "故障诊断",
    "type": "single",
    "difficulty": 2,
    "stem": "在图 P2.6 电路中（$V_{CC} = 15\\text{ V}$），若偏置电阻 $R_{b2}$ 发生短路故障，最可能出现的后果是（ ）。",
    "images": [
      "assets/circuits/p2_6.png"
    ],
    "imageCaption": "图 P2.6 直接耦合共射电路与故障诊断",
    "options": [
      "电路正常工作，只是静态工作点略微上移",
      "晶体管安全截止，$U_C = 15\\text{ V}$",
      "基极直接接至 $+15\\text{ V}$ 电源，发射结因严重过流而烧毁",
      "负载电阻 $R_c$ 立即断路，晶体管不受影响"
    ],
    "answer": 2,
    "explanation": "$R_{b2}$ 短路后，$+15\\text{ V}$ 电源直接加在晶体管基极与发射极（接地）之间，发射结正向串联回路毫无限流电阻，将产生极大正向电流导致发射结瞬间烧毁。",
    "keyFormula": "$R_{b2}\\text{ 短路} \\Rightarrow U_{BE} \\to V_{CC} \\Rightarrow \\text{发射结过流烧毁}$"
  },
  {
    "id": "c2-q13",
    "chapter": 2,
    "sourceId": "c2-p2-6",
    "sourceLabel": "习题 2.6 · 多选综合",
    "isHomeworkCore": true,
    "variantTag": "多选综合",
    "type": "multi",
    "difficulty": 3,
    "stem": "对图 P2.6 电路进行静态测试（$u_I = 0$），测得集电极电位 $U_C = 15\\text{ V}$（等于 $V_{CC}$）。下列单一故障中，可能引起该现象的有（ ）。",
    "images": [
      "assets/circuits/p2_6.png"
    ],
    "imageCaption": "图 P2.6 直接耦合共射电路与故障诊断",
    "options": [
      "$R_{b1}$ 短路",
      "$R_{b2}$ 开路",
      "$R_c$ 短路",
      "$R_{b1}$ 开路"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "逐项分析：\n- $R_{b1}$ 短路：基极接地截止，$U_C = 15\\text{ V}$（符合）；\n- $R_{b2}$ 开路：无基极供电电源，管子截止，$U_C = 15\\text{ V}$（符合）；\n- $R_c$ 短路：集电极直连 $+15\\text{ V}$，$U_C = 15\\text{ V}$（符合，且管子可能因功耗过大损坏）；\n- $R_{b1}$ 开路：管子深饱和，$U_C = 0.5\\text{ V}$（不符合）。",
    "keyFormula": "$U_C = V_{CC} \\Leftarrow \\text{截止（}R_{b1}\\text{短/ }R_{b2}\\text{开）或 } R_c\\text{ 短路}$"
  },
  {
    "id": "c2-q14",
    "chapter": 2,
    "sourceId": "c2-p2-6",
    "sourceLabel": "习题 2.6 · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "judge",
    "difficulty": 2,
    "stem": "判断：在图 P2.6 中，由于无输入耦合电容，当静态测试令 $u_I = 0$ 时，信号源端相当于接地，因此 $R_{b1}$ 与 $R_{b2}$ 共同决定了基极的静态偏置电流。",
    "images": [
      "assets/circuits/p2_6.png"
    ],
    "imageCaption": "图 P2.6 直接耦合共射电路与故障诊断",
    "answer": true,
    "explanation": "正确。直接耦合输入电路中，静态时信号源视为短路（$u_I = 0$），$R_{b1}$ 接地后形成下拉支路，从 $R_{b2}$ 提供的电流中分走 $\\frac{U_{BE}}{R_{b1}}$，精确控制基极电流 $I_B$。",
    "keyFormula": "$I_B = I_{Rb2} - I_{Rb1}$"
  },
  {
    "id": "c2-q15",
    "chapter": 2,
    "sourceId": "c2-p2-7",
    "sourceLabel": "习题 2.7 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "如图所示直接耦合共射放大电路，已知 $V_{CC} = 15\\text{ V}$，$R_b = 56\\text{ k}\\Omega$，$R_c = 5\\text{ k}\\Omega$，$R_s = 3\\text{ k}\\Omega$，$\\beta = 80$，$U_{BEQ} = 0.7\\text{ V}$。求静态基极电流 $I_{BQ}$（单位：$\\mu\\text{A}$，取整数）。",
    "images": [
      "assets/circuits/p2_7.png"
    ],
    "imageCaption": "图 P2.7 直接耦合共射放大电路",
    "answer": {
      "display": "22 μA",
      "unit": "μA",
      "numValue": 22,
      "tolerance": 0.6,
      "aliases": [
        "22",
        "22.0",
        "22uA",
        "22μA"
      ]
    },
    "explanation": "画直流通路时信号源 $u_s$ 短路，$R_s = 3\\text{ k}\\Omega$ 相当于基极下拉接地电阻，因此：\n$$I_{BQ} = \\frac{V_{CC} - U_{BEQ}}{R_b} - \\frac{U_{BEQ}}{R_s} = \\frac{15 - 0.7}{56\\text{ k}\\Omega} - \\frac{0.7}{3\\text{ k}\\Omega} = 0.2554 - 0.2333 \\approx 0.022\\text{ mA} = 22\\ \\mu\\text{A}$$",
    "keyFormula": "$I_{BQ} = \\frac{V_{CC} - U_{BEQ}}{R_b} - \\frac{U_{BEQ}}{R_s}$"
  },
  {
    "id": "c2-q16",
    "chapter": 2,
    "sourceId": "c2-p2-7",
    "sourceLabel": "习题 2.7 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 P2.7 中，已知 $I_{BQ} = 22\\ \\mu\\text{A}$，$\\beta = 80$，$r_{bb'} = 100\\ \\Omega$，常温 $U_T = 26\\text{ mV}$，求晶体管微变等效输入电阻 $r_{be}$（单位：$\\text{k}\\Omega$，保留一位小数）。",
    "images": [
      "assets/circuits/p2_7.png"
    ],
    "imageCaption": "图 P2.7 直接耦合共射放大电路",
    "answer": {
      "display": "1.3 kΩ",
      "unit": "kΩ",
      "numValue": 1.3,
      "tolerance": 0.05,
      "aliases": [
        "1.3",
        "1.30",
        "1.3kΩ",
        "1.3kohm",
        "1300Ω",
        "1300ohm"
      ]
    },
    "explanation": "静态集电极电流 $I_{CQ} = \\beta I_{BQ} = 80 \\times 22\\ \\mu\\text{A} = 1.76\\text{ mA}$，$I_{EQ} \\approx I_{CQ} = 1.76\\text{ mA}$。代入 $r_{be}$ 公式：\n$$r_{be} = r_{bb'} + (1 + \\beta)\\frac{U_T}{I_{EQ}} = 100 + 81 \\times \\frac{26}{1.76} \\approx 100 + 1197 = 1297\\ \\Omega \\approx 1.3\\text{ k}\\Omega$$",
    "keyFormula": "$r_{be} = r_{bb'} + (1 + \\beta)\\frac{26\\text{ mV}}{I_{EQ}(\\text{mA})}$"
  },
  {
    "id": "c2-q17",
    "chapter": 2,
    "sourceId": "c2-p2-7",
    "sourceLabel": "习题 2.7 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 P2.7 电路中，已知 $\\beta = 80$，$R_c = 5\\text{ k}\\Omega$，$r_{be} = 1.3\\text{ k}\\Omega$，求空载（$R_L = \\infty$）时的电压放大倍数 $\\dot{A}_u$（注意正负号，取整数）。",
    "images": [
      "assets/circuits/p2_7.png"
    ],
    "imageCaption": "图 P2.7 直接耦合共射放大电路",
    "answer": {
      "display": "-308",
      "unit": "",
      "numValue": -308,
      "tolerance": 3,
      "aliases": [
        "-308",
        "-307.7"
      ]
    },
    "explanation": "共射放大电路空载电压放大倍数为：\n$$\\dot{A}_u = -\\frac{\\beta R_c}{r_{be}} = -\\frac{80 \\times 5\\text{ k}\\Omega}{1.3\\text{ k}\\Omega} \\approx -308$$",
    "keyFormula": "$\\dot{A}_u = -\\frac{\\beta R_c}{r_{be}}$"
  },
  {
    "id": "c2-q18",
    "chapter": 2,
    "sourceId": "c2-p2-7",
    "sourceLabel": "习题 2.7 · 大题改单选",
    "isHomeworkCore": true,
    "variantTag": "大题改单选",
    "type": "single",
    "difficulty": 2,
    "stem": "在图 P2.7 空载电路中（$R_b = 56\\text{ k}\\Omega$，$R_c = 5\\text{ k}\\Omega$，$R_s = 3\\text{ k}\\Omega$，$r_{be} = 1.3\\text{ k}\\Omega$，$\\dot{A}_u \\approx -308$），该电路的输入电阻 $R_i$、输出电阻 $R_o$ 及源电压放大倍数 $\\dot{A}_{us}$ 分别约为（ ）。",
    "images": [
      "assets/circuits/p2_7.png"
    ],
    "imageCaption": "图 P2.7 直接耦合共射放大电路",
    "options": [
      "$R_i \\approx 4.3\\text{ k}\\Omega,\\; R_o = 5\\text{ k}\\Omega,\\; \\dot{A}_{us} \\approx -93$",
      "$R_i \\approx 56\\text{ k}\\Omega,\\; R_o = 5\\text{ k}\\Omega,\\; \\dot{A}_{us} \\approx -292$",
      "$R_i \\approx 1.3\\text{ k}\\Omega,\\; R_o = 1.3\\text{ k}\\Omega,\\; \\dot{A}_{us} \\approx -308$",
      "$R_i \\approx 1.3\\text{ k}\\Omega,\\; R_o = 5\\text{ k}\\Omega,\\; \\dot{A}_{us} \\approx -93$"
    ],
    "answer": 3,
    "explanation": "输入电阻 $R_i = R_b \\parallel r_{be} = 56 \\parallel 1.3 \\approx 1.27\\text{ k}\\Omega \\approx 1.3\\text{ k}\\Omega$；输出电阻 $R_o = R_c = 5\\text{ k}\\Omega$；计入信号源内阻 $R_s = 3\\text{ k}\\Omega$ 的分压衰减：\n$$\\dot{A}_{us} = \\frac{R_i}{R_s + R_i}\\dot{A}_u = \\frac{1.3}{3 + 1.3} \\times (-308) \\approx -93$$",
    "keyFormula": "$R_i = R_b \\parallel r_{be},\\; R_o = R_c,\\; \\dot{A}_{us} = \\frac{R_i}{R_s + R_i}\\dot{A}_u$"
  },
  {
    "id": "c2-q19",
    "chapter": 2,
    "sourceId": "c2-p2-7",
    "sourceLabel": "习题 2.7 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 3,
    "stem": "在图 P2.7 直接耦合电路中（$V_{CC} = 15\\text{ V}$，$R_c = 5\\text{ k}\\Omega$，$I_{CQ} = 1.76\\text{ mA}$），若在输出端直接接上负载电阻 $R_L = 3\\text{ k}\\Omega$（无输出耦合电容），求此时新的静态管压降 $U_{CEQ}$（单位：$\\text{V}$，保留一位小数）。",
    "images": [
      "assets/circuits/p2_7.png"
    ],
    "imageCaption": "图 P2.7 直接耦合共射放大电路",
    "answer": {
      "display": "2.3 V",
      "unit": "V",
      "numValue": 2.3,
      "tolerance": 0.1,
      "aliases": [
        "2.3",
        "2.32",
        "2.33",
        "2.3V"
      ]
    },
    "explanation": "直接耦合接入 $R_L = 3\\text{ k}\\Omega$ 时，集电极外电路戴维南等效为：$V'_{CC} = 15 \\times \\frac{3}{5 + 3} = 5.625\\text{ V}$，$R'_L = 5 \\parallel 3 = 1.875\\text{ k}\\Omega$。静态集电极电流仍为 $I_{CQ} = 1.76\\text{ mA}$，故：\n$$U_{CEQ} = V'_{CC} - I_{CQ} R'_L = 5.625 - 1.76 \\times 1.875 = 5.625 - 3.3 = 2.325\\text{ V} \\approx 2.3\\text{ V}$$",
    "keyFormula": "$U_{CEQ} = V_{CC}\\frac{R_L}{R_c + R_L} - I_{CQ}(R_c \\parallel R_L)$"
  },
  {
    "id": "c2-q20",
    "chapter": 2,
    "sourceId": "c2-p2-7",
    "sourceLabel": "习题 2.7 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 P2.7 中，当直接接入负载电阻 $R_L = 3\\text{ k}\\Omega$ 后（$\\beta = 80$，$R_c = 5\\text{ k}\\Omega$，$r_{be} = 1.3\\text{ k}\\Omega$），求带载电压放大倍数 $\\dot{A}_u$（注意正负号，取整数）。",
    "images": [
      "assets/circuits/p2_7.png"
    ],
    "imageCaption": "图 P2.7 直接耦合共射放大电路",
    "answer": {
      "display": "-115",
      "unit": "",
      "numValue": -115,
      "tolerance": 2,
      "aliases": [
        "-115",
        "-115.4"
      ]
    },
    "explanation": "等效交流负载 $R'_L = R_c \\parallel R_L = 5 \\parallel 3 = 1.875\\text{ k}\\Omega$，故带载电压放大倍数为：\n$$\\dot{A}_u = -\\frac{\\beta R'_L}{r_{be}} = -\\frac{80 \\times 1.875\\text{ k}\\Omega}{1.3\\text{ k}\\Omega} \\approx -115$$",
    "keyFormula": "$\\dot{A}_u = -\\frac{\\beta (R_c \\parallel R_L)}{r_{be}}$"
  },
  {
    "id": "c2-q21",
    "chapter": 2,
    "sourceId": "c2-p2-7",
    "sourceLabel": "习题 2.7 · 参数变式",
    "isHomeworkCore": true,
    "variantTag": "参数变式",
    "type": "single",
    "difficulty": 2,
    "stem": "在图 P2.7 电路中接入负载 $R_L = 3\\text{ k}\\Omega$ 后，带载源电压放大倍数 $\\dot{A}_{us}$ 与电路输出电阻 $R_o$ 分别为（ ）。",
    "images": [
      "assets/circuits/p2_7.png"
    ],
    "imageCaption": "图 P2.7 直接耦合共射放大电路",
    "options": [
      "$\\dot{A}_{us} \\approx -35$，$R_o$ 仍为 $5\\text{ k}\\Omega$（不含 $R_L$）",
      "$\\dot{A}_{us} \\approx -35$，$R_o$ 变为 $1.875\\text{ k}\\Omega$",
      "$\\dot{A}_{us} \\approx -115$，$R_o$ 仍为 $5\\text{ k}\\Omega$",
      "$\\dot{A}_{us} \\approx -93$，$R_o$ 变为 $1.875\\text{ k}\\Omega$"
    ],
    "answer": 0,
    "explanation": "带载后 $R_i \\approx 1.3\\text{ k}\\Omega$ 不变，故 $\\dot{A}_{us} = \\frac{1.3}{3 + 1.3} \\times (-115) \\approx -35$。而输出电阻 $R_o$ 是从放大电路输出端向左看入的等效内阻（定义中不含外部负载 $R_L$），因此仍为 $R_o = R_c = 5\\text{ k}\\Omega$。",
    "keyFormula": "$\\dot{A}_{us} = \\frac{R_i}{R_s + R_i}\\dot{A}_u,\\; R_o \\text{ 与 } R_L \\text{ 无关}$"
  },
  {
    "id": "c2-q22",
    "chapter": 2,
    "sourceId": "c2-p2-12",
    "sourceLabel": "习题 2.12(1) · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "如图所示共集放大电路（射极跟随器），已知 $V_{CC} = 15\\text{ V}$，$R_b = 200\\text{ k}\\Omega$，$R_e = 3\\text{ k}\\Omega$，$R_s = 2\\text{ k}\\Omega$，$\\beta = 80$，$U_{BEQ} = 0.7\\text{ V}$。求静态基极电流 $I_{BQ}$（单位：$\\mu\\text{A}$，保留一位小数）。",
    "images": [
      "assets/circuits/p2_12.png"
    ],
    "imageCaption": "图 P2.12 共集放大电路（射极跟随器）",
    "answer": {
      "display": "32.3 μA",
      "unit": "μA",
      "numValue": 32.3,
      "tolerance": 0.6,
      "aliases": [
        "32.3",
        "32",
        "32.3uA",
        "32μA"
      ]
    },
    "explanation": "对基极-发射极直流回路列 KVL：$V_{CC} = I_{BQ} R_b + U_{BEQ} + (1 + \\beta) I_{BQ} R_e$，解得：\n$$I_{BQ} = \\frac{V_{CC} - U_{BEQ}}{R_b + (1 + \\beta) R_e} = \\frac{15 - 0.7}{200 + 81 \\times 3}\\text{ mA} = \\frac{14.3}{443}\\text{ mA} \\approx 32.3\\ \\mu\\text{A}$$",
    "keyFormula": "$I_{BQ} = \\frac{V_{CC} - U_{BEQ}}{R_b + (1 + \\beta) R_e}$"
  },
  {
    "id": "c2-q23",
    "chapter": 2,
    "sourceId": "c2-p2-12",
    "sourceLabel": "习题 2.12(1) · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 P2.12 中，已知 $V_{CC} = 15\\text{ V}$，$R_e = 3\\text{ k}\\Omega$，$I_{EQ} \\approx 2.6\\text{ mA}$，求静态管压降 $U_{CEQ}$（单位：$\\text{V}$，保留一位小数）。",
    "images": [
      "assets/circuits/p2_12.png"
    ],
    "imageCaption": "图 P2.12 共集放大电路（射极跟随器）",
    "answer": {
      "display": "7.2 V",
      "unit": "V",
      "numValue": 7.2,
      "tolerance": 0.15,
      "aliases": [
        "7.2",
        "7.16",
        "7.2V"
      ]
    },
    "explanation": "由集电极-发射极直流回路：$I_{EQ} = (1 + \\beta) I_{BQ} = 81 \\times 32.3\\ \\mu\\text{A} \\approx 2.6\\text{ mA}$，故：\n$$U_{CEQ} = V_{CC} - I_{EQ} R_e = 15 - 2.6 \\times 3 = 7.2\\text{ V}$$",
    "keyFormula": "$U_{CEQ} = V_{CC} - I_{EQ} R_e$"
  },
  {
    "id": "c2-q24",
    "chapter": 2,
    "sourceId": "c2-p2-12",
    "sourceLabel": "习题 2.12(2) · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 P2.12 共集放大电路中，已知 $R_b = 200\\text{ k}\\Omega$，$R_e = 3\\text{ k}\\Omega$，$\\beta = 80$，$r_{be} = 1\\text{ k}\\Omega$，求空载（$R_L = \\infty$）时的输入电阻 $R_i$（单位：$\\text{k}\\Omega$，取整数）。",
    "images": [
      "assets/circuits/p2_12.png"
    ],
    "imageCaption": "图 P2.12 共集放大电路（射极跟随器）",
    "answer": {
      "display": "110 kΩ",
      "unit": "kΩ",
      "numValue": 110,
      "tolerance": 2,
      "aliases": [
        "110",
        "109.9",
        "110kΩ"
      ]
    },
    "explanation": "共集放大电路空载输入电阻为 $R_i = R_b \\parallel [r_{be} + (1 + \\beta) R_e]$。先算基极看入电阻：$1 + 81 \\times 3 = 244\\text{ k}\\Omega$，再与 $R_b = 200\\text{ k}\\Omega$ 并联：\n$$R_i = 200 \\parallel 244 = \\frac{200 \\times 244}{444} \\approx 110\\text{ k}\\Omega$$",
    "keyFormula": "$R_i = R_b \\parallel \\left[r_{be} + (1 + \\beta) R'_L\\right]$"
  },
  {
    "id": "c2-q25",
    "chapter": 2,
    "sourceId": "c2-p2-12",
    "sourceLabel": "习题 2.12(2) · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 P2.12 共集放大电路中（$R_b = 200\\text{ k}\\Omega$，$R_e = 3\\text{ k}\\Omega$，$\\beta = 80$，$r_{be} = 1\\text{ k}\\Omega$），当经电容 $C_2$ 接入负载电阻 $R_L = 3\\text{ k}\\Omega$ 时，求带载输入电阻 $R_i$（单位：$\\text{k}\\Omega$，取整数）。",
    "images": [
      "assets/circuits/p2_12.png"
    ],
    "imageCaption": "图 P2.12 共集放大电路（射极跟随器）",
    "answer": {
      "display": "76 kΩ",
      "unit": "kΩ",
      "numValue": 76,
      "tolerance": 1.5,
      "aliases": [
        "76",
        "75.9",
        "76.0",
        "76kΩ"
      ]
    },
    "explanation": "带载后发射极交流等效负载 $R'_L = R_e \\parallel R_L = 3 \\parallel 3 = 1.5\\text{ k}\\Omega$，基极看入电阻 $r_{be} + (1 + \\beta) R'_L = 1 + 81 \\times 1.5 = 122.5\\text{ k}\\Omega$，故：\n$$R_i = 200 \\parallel 122.5 = \\frac{200 \\times 122.5}{322.5} \\approx 76\\text{ k}\\Omega$$",
    "keyFormula": "$R'_L = R_e \\parallel R_L,\\; R_i = R_b \\parallel \\left[r_{be} + (1 + \\beta) R'_L\\right]$"
  },
  {
    "id": "c2-q26",
    "chapter": 2,
    "sourceId": "c2-p2-12",
    "sourceLabel": "习题 2.12(2) · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 3,
    "stem": "在图 P2.12 共集放大电路中，已知 $R_b = 200\\text{ k}\\Omega$，$R_e = 3\\text{ k}\\Omega$，$R_s = 2\\text{ k}\\Omega$，$\\beta = 80$，$r_{be} = 1\\text{ k}\\Omega$，求电路的输出电阻 $R_o$（单位：$\\Omega$，取整数）。",
    "images": [
      "assets/circuits/p2_12.png"
    ],
    "imageCaption": "图 P2.12 共集放大电路（射极跟随器）",
    "answer": {
      "display": "36 Ω",
      "unit": "Ω",
      "numValue": 36,
      "tolerance": 1.5,
      "aliases": [
        "36",
        "36.3",
        "36.4",
        "36Ω",
        "36ohm",
        "37"
      ]
    },
    "explanation": "共集电路输出电阻公式为 $R_o = R_e \\parallel \\frac{r_{be} + R'_s}{1 + \\beta}$，其中 $R'_s = R_b \\parallel R_s = 200 \\parallel 2 \\approx 1.98\\text{ k}\\Omega$。\n$$\\frac{r_{be} + R'_s}{1 + \\beta} = \\frac{1000 + 1980.2}{81} \\approx 36.79\\ \\Omega$$\n与 $R_e = 3000\\ \\Omega$ 并联得 $R_o = 3000 \\parallel 36.79 \\approx 36.35\\ \\Omega \\approx 36\\ \\Omega$（注：教材 p.513 忽略 $R_b$ 与 $R_e$ 近似得 $(1000 + 2000)/81 \\approx 37\\ \\Omega$）。",
    "keyFormula": "$R_o = R_e \\parallel \\frac{r_{be} + (R_b \\parallel R_s)}{1 + \\beta}$"
  },
  {
    "id": "c2-q27",
    "chapter": 2,
    "sourceId": "c2-p2-12",
    "sourceLabel": "习题 2.12(2) · 大题改单选",
    "isHomeworkCore": true,
    "variantTag": "大题改单选",
    "type": "single",
    "difficulty": 1,
    "stem": "在图 P2.12 共集放大电路中（$R_e = 3\\text{ k}\\Omega$，$\\beta = 80$，$r_{be} = 1\\text{ k}\\Omega$），空载（$R_L = \\infty$）与带载（$R_L = 3\\text{ k}\\Omega$）时的电压放大倍数 $\\dot{A}_u$ 分别约为（ ）。",
    "images": [
      "assets/circuits/p2_12.png"
    ],
    "imageCaption": "图 P2.12 共集放大电路（射极跟随器）",
    "options": [
      "$-0.996$ 和 $-0.992$",
      "$0.996$ 和 $0.992$",
      "$243$ 和 $121.5$",
      "$0.500$ 和 $0.333$"
    ],
    "answer": 1,
    "explanation": "共集放大电路电压放大倍数为正（同相）且略小于 $1$：\n- 空载：$\\dot{A}_u = \\frac{(1+\\beta)R_e}{r_{be}+(1+\\beta)R_e} = \\frac{81 \\times 3}{1 + 81 \\times 3} = \\frac{243}{244} \\approx 0.996$；\n- 带载（$R'_L = 1.5\\text{ k}\\Omega$）：$\\dot{A}_u = \\frac{81 \\times 1.5}{1 + 81 \\times 1.5} = \\frac{121.5}{122.5} \\approx 0.992$。",
    "keyFormula": "$\\dot{A}_u = \\frac{(1 + \\beta) R'_L}{r_{be} + (1 + \\beta) R'_L} \\approx 1$"
  },
  {
    "id": "c2-q28",
    "chapter": 2,
    "sourceId": "c2-p2-12",
    "sourceLabel": "习题 2.12 · 多选综合",
    "isHomeworkCore": true,
    "variantTag": "多选综合",
    "type": "multi",
    "difficulty": 2,
    "stem": "结合习题 2.12 的计算结果，下列关于共集放大电路（射极跟随器）特点的叙述中正确的有（ ）。",
    "options": [
      "电压放大倍数略小于 $1$，且输出电压与输入电压同相",
      "输入电阻很高，且随外部负载电阻 $R_L$ 减小而减小",
      "输出电阻很低，且与信号源内阻 $R_s$ 有关",
      "具有很强的电压放大能力，常作为多级放大器的主放大中间级"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "共集放大电路的特点是“电压跟随、高输入电阻、低输出电阻、具有电流放大能力”（A、B、C 均正确）；它不放大电压（$A_u < 1$），因此用作多级放大器的输入级、输出级或级间缓冲级，而非电压放大中间级（D 错误）。",
    "keyFormula": "$A_u \\lesssim 1,\\; R_i \\text{ 大（与 }R_L\\text{ 有关）},\\; R_o \\text{ 小（与 }R_s\\text{ 有关）}$"
  },
  {
    "id": "c2-q29",
    "chapter": 2,
    "sourceId": "c2-p2-16",
    "sourceLabel": "习题 2.16 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "如图所示 N 沟道增强型 MOS 管共源放大电路，$V_{DD} = 15\\text{ V}$，$V_{GG} = 3\\text{ V}$，$R_g = 10\\text{ M}\\Omega$，$R_d = 10\\text{ k}\\Omega$。由转移特性知 $U_{GS(\\text{th})} = 2\\text{ V}$，当 $u_{GS} = 4\\text{ V}$ 时 $i_D = 4\\text{ mA}$。求静态管压降 $U_{DSQ}$（单位：$\\text{V}$）。",
    "images": [
      "assets/circuits/p2_16.png"
    ],
    "imageCaption": "图 P2.16 N 沟道增强型 MOS 管共源放大电路",
    "answer": {
      "display": "5 V",
      "unit": "V",
      "numValue": 5,
      "tolerance": 0.1,
      "aliases": [
        "5",
        "5.0",
        "5V"
      ]
    },
    "explanation": "MOS 管栅极无直流电流，故 $U_{GSQ} = V_{GG} = 3\\text{ V}$。由 $i_D = I_{DO}\\left(\\frac{u_{GS}}{U_{GS(\\text{th})}} - 1\\right)^2$，代入 $(4\\text{ V}, 4\\text{ mA})$ 得 $I_{DO} = 4\\text{ mA}$，即 $i_D = (u_{GS} - 2)^2\\text{ mA}$。因此 $I_{DQ} = (3 - 2)^2 = 1\\text{ mA}$，管压降：\n$$U_{DSQ} = V_{DD} - I_{DQ} R_d = 15 - 1\\text{ mA} \\times 10\\text{ k}\\Omega = 5\\text{ V}$$\n检验：$U_{DSQ} = 5\\text{ V} > U_{GSQ} - U_{GS(\\text{th})} = 1\\text{ V}$，确处于恒流区。",
    "keyFormula": "$i_D = I_{DO}\\left(\\frac{u_{GS}}{U_{GS(\\text{th})}} - 1\\right)^2,\\; U_{DSQ} = V_{DD} - I_{DQ} R_d$"
  },
  {
    "id": "c2-q30",
    "chapter": 2,
    "sourceId": "c2-p2-16",
    "sourceLabel": "习题 2.16 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 P2.16 中，已知该 MOS 管转移特性方程为 $i_D = (u_{GS} - 2)^2\\text{ mA}$，静态工作点 $U_{GSQ} = 3\\text{ V}$，求该工作点处的低频跨导 $g_m$（单位：$\\text{mS}$）。",
    "images": [
      "assets/circuits/p2_16.png"
    ],
    "imageCaption": "图 P2.16 N 沟道增强型 MOS 管共源放大电路",
    "answer": {
      "display": "2 mS",
      "unit": "mS",
      "numValue": 2,
      "tolerance": 0.05,
      "aliases": [
        "2",
        "2.0",
        "2mS"
      ]
    },
    "explanation": "对转移特性求导得低频跨导：\n$$g_m = \\left.\\frac{\\mathrm{d}i_D}{\\mathrm{d}u_{GS}}\\right|_{Q} = 2(U_{GSQ} - 2) = 2 \\times (3 - 2) = 2\\text{ mS}$$",
    "keyFormula": "$g_m = \\frac{2\\sqrt{I_{DO} I_{DQ}}}{U_{GS(\\text{th})}}$"
  },
  {
    "id": "c2-q31",
    "chapter": 2,
    "sourceId": "c2-p2-16",
    "sourceLabel": "习题 2.16 · 大题改填空",
    "isHomeworkCore": true,
    "variantTag": "大题改填空",
    "type": "fill",
    "difficulty": 2,
    "stem": "在图 P2.16 中，已知 $g_m = 2\\text{ mS}$，$R_d = 10\\text{ k}\\Omega$，求空载时的电压放大倍数 $\\dot{A}_u$（注意正负号）。",
    "images": [
      "assets/circuits/p2_16.png"
    ],
    "imageCaption": "图 P2.16 N 沟道增强型 MOS 管共源放大电路",
    "answer": {
      "display": "-20",
      "unit": "",
      "numValue": -20,
      "tolerance": 0.3,
      "aliases": [
        "-20",
        "-20.0"
      ]
    },
    "explanation": "共源放大电路的电压放大倍数为反相放大：\n$$\\dot{A}_u = -g_m R_d = -2\\text{ mS} \\times 10\\text{ k}\\Omega = -20$$",
    "keyFormula": "$\\dot{A}_u = -g_m R_d$"
  },
  {
    "id": "c2-q32",
    "chapter": 2,
    "sourceId": "c2-p2-16",
    "sourceLabel": "习题 2.16 · 参数变式",
    "isHomeworkCore": true,
    "variantTag": "参数变式",
    "type": "fill",
    "difficulty": 2,
    "stem": "参数变式：若在图 P2.16 电路的输出端通过隔直耦合电容接入负载电阻 $R_L = 10\\text{ k}\\Omega$（其余参数不变，$g_m = 2\\text{ mS}$，$R_d = 10\\text{ k}\\Omega$），求带载电压放大倍数 $\\dot{A}_u$（注意正负号）。",
    "images": [
      "assets/circuits/p2_16.png"
    ],
    "imageCaption": "图 P2.16 N 沟道增强型 MOS 管共源放大电路",
    "answer": {
      "display": "-10",
      "unit": "",
      "numValue": -10,
      "tolerance": 0.2,
      "aliases": [
        "-10",
        "-10.0"
      ]
    },
    "explanation": "隔直电容不改变静态工作点 $Q$ 与跨导 $g_m$，交流负载变为 $R'_L = R_d \\parallel R_L = 10 \\parallel 10 = 5\\text{ k}\\Omega$，故：\n$$\\dot{A}_u = -g_m (R_d \\parallel R_L) = -2\\text{ mS} \\times 5\\text{ k}\\Omega = -10$$",
    "keyFormula": "$\\dot{A}_u = -g_m (R_d \\parallel R_L)$"
  },
  {
    "id": "c2-q33",
    "chapter": 2,
    "sourceId": "c2-p2-16",
    "sourceLabel": "习题 2.16 · 参数变式",
    "isHomeworkCore": true,
    "variantTag": "参数变式",
    "type": "single",
    "difficulty": 3,
    "stem": "参数变式：在图 P2.16 电路中，若将栅极直流偏压 $V_{GG}$ 由 $3\\text{ V}$ 提高至 $3.5\\text{ V}$（其余参数 $V_{DD}=15\\text{ V}, R_d=10\\text{ k}\\Omega$ 不变），则 MOS 管将工作在（ ）。",
    "images": [
      "assets/circuits/p2_16.png"
    ],
    "imageCaption": "图 P2.16 N 沟道增强型 MOS 管共源放大电路",
    "options": [
      "截止区，$I_{DQ} = 0$",
      "恒流区，且电压放大倍数增大为 $-30$",
      "可变电阻区（非饱和区），无法正常线性放大",
      "击穿区，器件立即损坏"
    ],
    "answer": 2,
    "explanation": "若假设仍在恒流区，则 $I_D = (3.5 - 2)^2 = 2.25\\text{ mA}$，算得 $U_{DS} = 15 - 2.25 \\times 10 = -7.5\\text{ V} < 0$，显然与 $U_{DS} \\ge U_{GS} - U_{GS(\\text{th})} = 1.5\\text{ V}$ 矛盾！这说明管子已退出恒流区进入可变电阻区（压降受限于外电路）。",
    "keyFormula": "$\\text{恒流区条件：} U_{DS} \\ge U_{GS} - U_{GS(\\text{th})}$"
  },
  {
    "id": "c2-q34",
    "chapter": 2,
    "sourceId": "c2-p2-16",
    "sourceLabel": "习题 2.16 · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "judge",
    "difficulty": 1,
    "stem": "判断：图 P2.16 所示 MOS 管共源放大电路的输入电阻 $R_i = R_g = 10\\text{ M}\\Omega$，远高于一般双极型晶体管共射放大电路。",
    "images": [
      "assets/circuits/p2_16.png"
    ],
    "imageCaption": "图 P2.16 N 沟道增强型 MOS 管共源放大电路",
    "answer": false,
    "explanation": "错误。在图 P2.16(a) 中，$R_g = 10\\text{ M}\\Omega$ 是**串联**在输入电压源与绝缘栅极之间（而非并联在栅极与地之间）。由于 MOS 管栅极与沟道间有二氧化硅绝缘层，$r_{gs} \\to \\infty$，因此该电路的输入电阻 $R_i = R_g + r_{gs} \\to \\infty$（远高于 $10\\text{ M}\\Omega$）；只有当 $R_g$ 接在栅极与地之间（分流偏置）时，才有 $R_i = R_g$。",
    "keyFormula": "$R_g \\text{ 与绝缘栅极串联} \\Rightarrow R_i = R_g + r_{gs} \\to \\infty$"
  },
  {
    "id": "c2-q35",
    "chapter": 2,
    "sourceId": "c2-p2-18",
    "sourceLabel": "习题 2.18 · 原题重现",
    "isHomeworkCore": true,
    "variantTag": "原题重现",
    "type": "multi",
    "difficulty": 3,
    "stem": "如图所示 7 种晶体管/场效应管连接方式中，能够正确构成复合管（达林顿管/组合管）的有（ ）。",
    "images": [
      "assets/circuits/p2_18.png"
    ],
    "imageCaption": "图 P2.18 复合管连接方式判别（a）~（g）",
    "options": [
      "图 (a)",
      "图 (b)",
      "图 (c)",
      "图 (d)",
      "图 (e)",
      "图 (f)",
      "图 (g)"
    ],
    "answer": [
      2,
      5,
      6
    ],
    "explanation": "逐图按电流流向与结电压偏置判别（教材原题要求标出可构成复合管的等效电极 $b$、$e$、$c$ 或 $d$、$g$、$s$）：\n- (a) 不能：两只 NPN 管中 $c_1$ 接 $b_2$，两者电流均须流入管内，无法流通；\n- (b) 不能：NPN 管发射极接后级增强型 MOS 管栅极，MOS 栅极绝缘无直流电流通路；\n- (c) **能**：$T_1$(NPN) 集电极接 $T_2$(PNP) 基极（$i_{B2}$ 流出恰好流入 $c_1$），$e_1$ 与 $c_2$ 相连，等效 NPN 型（左 $b$、上 $c$、下 $e$）；\n- (d) 不能：两只 PNP 管 $c_1$ 接 $e_2$、$e_1$ 接 $b_2$，$T_2$ 发射结正偏要求 $U_{C1} > U_{E1}$，与 $T_1$ 放大区 $U_{E1} > U_{C1}$ 矛盾；\n- (e) 不能：两只 N 沟道 JFET 级联，前管源极接后管栅极，栅源反偏无直流电流通路；\n- (f) **能**：$T_1$(PNP)+$T_2$(PNP)+$T_3$(NPN) 电流方向与各结偏置完全自洽，等效 PNP 型（左 $b$、上 $e$、下 $c$）；\n- (g) **能**：$T_1$(NPN)+$T_2$(PNP)+$T_3$(NPN) 各管电流方向与偏置自洽，等效 NPN 型（左 $b$、上 $c$、下 $e$）。\n（因含场效应管的图 (b)、(e) 均不能构成复合管，本题中能构成的三个复合管均为等效双极型晶体管。）",
    "keyFormula": "能构成复合管：(c) NPN、(f) PNP、(g) NPN"
  },
  {
    "id": "c2-q36",
    "chapter": 2,
    "sourceId": "c2-p2-18",
    "sourceLabel": "习题 2.18 · 大题改单选",
    "isHomeworkCore": true,
    "variantTag": "大题改单选",
    "type": "single",
    "difficulty": 2,
    "stem": "在图 P2.18 中，能够正确构成复合管的 (c)、(f)、(g) 三个电路，它们的等效晶体管类型依次为（ ）。",
    "images": [
      "assets/circuits/p2_18.png"
    ],
    "imageCaption": "图 P2.18 复合管连接方式判别（a）~（g）",
    "options": [
      "PNP、PNP、NPN",
      "PNP、NPN、NPN",
      "NPN、NPN、PNP",
      "NPN、PNP、NPN"
    ],
    "answer": 3,
    "explanation": "复合管的等效类型完全由第一级（输入级）管子 $T_1$ 的类型决定：\n- 图 (c) 第一级 $T_1$ 为 NPN $\\Rightarrow$ 等效 **NPN**（左 $b$、上 $c$、下 $e$）；\n- 图 (f) 第一级 $T_1$ 为 PNP $\\Rightarrow$ 等效 **PNP**（左 $b$、上 $e$、下 $c$）；\n- 图 (g) 第一级 $T_1$ 为 NPN $\\Rightarrow$ 等效 **NPN**（左 $b$、上 $c$、下 $e$）。",
    "keyFormula": "等效复合管类型由第一级输入管 $T_1$ 决定"
  },
  {
    "id": "c2-q37",
    "chapter": 2,
    "sourceId": "c2-p2-18",
    "sourceLabel": "习题 2.18 · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "single",
    "difficulty": 2,
    "stem": "图 P2.18(d) 中两只 PNP 晶体管的连接看似电流方向相符，但实际上不能构成复合管，其根本原因是（ ）。",
    "images": [
      "assets/circuits/p2_18.png"
    ],
    "imageCaption": "图 P2.18(d) 两只 PNP 管的错误接法",
    "options": [
      "$T_2$ 发射结正偏要求 $U_{E2} > U_{B2}$（即 $U_{C1} > U_{E1}$），与 PNP 管 $T_1$ 放大区 $U_{E1} > U_{C1}$ 矛盾",
      "两只同类型 PNP 管绝对不能组成复合管",
      "$T_1$ 的发射极电流无法流出至 $T_2$ 的基极",
      "该电路缺少场效应管作为输入缓冲"
    ],
    "answer": 0,
    "explanation": "在图 (d) 中，$e_1$ 接 $b_2$ 且 $c_1$ 接 $e_2$。若要 $T_2$（PNP）发射结正偏，必有 $U_{E2} > U_{B2}$，即 $U_{C1} > U_{E1}$；但 $T_1$（PNP）工作在放大区要求 $U_{E1} > U_{B1} > U_{C1}$。两条件互相矛盾，因此两管不可能同时工作在放大区。",
    "keyFormula": "$U_{E2} > U_{B2} \\Leftrightarrow U_{C1} > U_{E1}$（与 $T_1$ 放大区矛盾）"
  },
  {
    "id": "c2-q38",
    "chapter": 2,
    "sourceId": "c2-p2-18",
    "sourceLabel": "习题 2.18 · 故障诊断",
    "isHomeworkCore": true,
    "variantTag": "故障诊断",
    "type": "single",
    "difficulty": 2,
    "stem": "图 P2.18 中 (b) 与 (e) 均不能构成复合管，两者失败的共同直接原因是（ ）。",
    "images": [
      "assets/circuits/p2_18.png"
    ],
    "imageCaption": "图 P2.18 含场效应管的错误连接 (b) 与 (e)",
    "options": [
      "场效应管不能参与任何复合管的构成",
      "后级采用场效应管，其栅极无直流电流，导致前级输出电极无直流通路",
      "前级管子的电流放大系数太小，无法驱动场效应管",
      "场效应管栅源电压不能超过 $0.7\\text{ V}$"
    ],
    "answer": 1,
    "explanation": "场效应管是电压控制型器件，栅极电流 $I_G \\approx 0$。若将场效应管放在后级直接承接前级管子的发射极或源极（无并联偏置电阻），前级管子便没有直流电流通路，无法建立静态工作点。注意：场效应管可以作为复合管的**第一级**去驱动后级 BJT，此时复合管等效为场效应管，对应标出等效电极 $g$、$d$、$s$！",
    "keyFormula": "$I_{G2} = 0 \\Rightarrow I_{E1} = 0$ 或 $I_{S1} = 0$（无直流通路）"
  },
  {
    "id": "c2-q39",
    "chapter": 2,
    "sourceId": "c2-p2-18",
    "sourceLabel": "习题 2.18 · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "judge",
    "difficulty": 1,
    "stem": "判断：复合管的等效类型（如 NPN 型、PNP 型或场效应管类型）取决于复合管中最后一级（输出级）管子的类型。",
    "answer": false,
    "explanation": "错误。复合管的等效类型（NPN 型、PNP 型，或前级为场效应管时对应的等效场效应管类型及 $g$、$d$、$s$ 极）完全由**第一级（输入级）**管子 $T_1$ 的类型决定，因为对外表现为基极电流流入（NPN）、流出（PNP）还是栅极电压控制（FET）均取决于输入管 $T_1$。",
    "keyFormula": "复合管等效类型及电极（$b,e,c$ 或 $d,g,s$）由第一级 $T_1$ 决定"
  },
  {
    "id": "c2-q40",
    "chapter": 2,
    "sourceId": "c2-p2-18",
    "sourceLabel": "习题 2.18 · 概念辨析",
    "isHomeworkCore": true,
    "variantTag": "概念辨析",
    "type": "single",
    "difficulty": 2,
    "stem": "若用两只电流放大系数分别为 $\\beta_1 = 50$、$\\beta_2 = 80$ 的双极型晶体管正确组成复合管（如标准达林顿管或图 P2.18(c)），则该复合管的等效电流放大系数 $\\beta$ 约为（ ）。",
    "images": [
      "assets/circuits/p2_18.png"
    ],
    "imageCaption": "图 P2.18 复合管连接方式判别（a）~（g）",
    "options": [
      "$65$",
      "$130$",
      "$4000$",
      "$30$"
    ],
    "answer": 2,
    "explanation": "两管正确复合后，第一级输出电流作为第二级基极驱动电流，等效电流放大系数近似等于两管放大系数之积：\n$$\\beta \\approx \\beta_1 \\beta_2 = 50 \\times 80 = 4000$$",
    "keyFormula": "$\\beta \\approx \\beta_1 \\beta_2$"
  }
]);
})();
