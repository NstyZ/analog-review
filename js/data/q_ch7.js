/* ==========================================================================
   第7章 波形的发生和信号的转换 · 题库（50题，覆盖全部5道作业核心母题）
   核心母题：c7-p7-1, c7-p7-3, c7-p7-14, c7-p7-17, c7-p7-22
   ========================================================================== */
(function () {
  window.ANALOG_DATA = window.ANALOG_DATA || {};
  window.ANALOG_DATA.questions = (window.ANALOG_DATA.questions || []).concat([
      {
          "id": "c7-q01",
          "chapter": 7,
          "sourceId": "c7-p7-1",
          "sourceLabel": "习题 7.1(1) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "judge",
          "difficulty": 1,
          "stem": "判断正误：在图 P7.1 所示方框图中，只要 $\\dot{A}$ 和 $\\dot{F}$ 同符号，就有可能产生正弦波振荡。",
          "images": [
              "assets/circuits/p7_1.png"
          ],
          "imageCaption": "图 P7.1",
          "answer": true,
          "explanation": "正确（√）！注意题干关键词是“**就有可能**”而非“就一定能”：$\\dot{A}$ 和 $\\dot{F}$ 同符号意味着满足正反馈相位平衡条件 $\\varphi_A + \\varphi_F = 2n\\pi$；只要电路同时满足起振幅值条件 $|\\dot{A}\\dot{F}| > 1$（平衡时 $|\\dot{A}\\dot{F}| = 1$）并配合选频特性，即可起振产生正弦波振荡，故“有可能产生”是正确的。（易错对比：若题干改成“就**一定能**产生正弦波振荡”，则因漏掉起振幅值条件而为错误！）",
          "keyFormula": "$\\varphi_A + \\varphi_F = 2n\\pi$（相位条件）；起振还需 $|\\dot{A}\\dot{F}| > 1$"
      },
      {
          "id": "c7-q02",
          "chapter": 7,
          "sourceId": "c7-p7-1",
          "sourceLabel": "习题 7.1(2) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "judge",
          "difficulty": 2,
          "stem": "判断正误：因为 RC 串并联选频网络作为反馈网络时的 $\\varphi_F = 0^\\circ$、单管共集放大电路的 $\\varphi_A = 0^\\circ$、满足相位条件 $\\varphi_A + \\varphi_F = 2n\\pi$，故合理连接它们可以构成正弦波振荡电路。",
          "images": [],
          "imageCaption": "",
          "answer": false,
          "explanation": "错误。虽然相位条件满足（$\\varphi_A + \\varphi_F = 0^\\circ + 0^\\circ = 0^\\circ$），但单管共集放大电路的电压放大倍数 $A_u < 1$，而 RC 串并联选频网络在 $f_0$ 处的传输系数 $|\\dot{F}| = \\frac{1}{3}$，导致环路增益 $|\\dot{A}\\dot{F}| < \\frac{1}{3} < 1$，根本无法满足起振幅值条件 $|\\dot{A}\\dot{F}| > 1$，因此不能构成正弦波振荡电路！",
          "keyFormula": "$|\\dot{A}\\dot{F}| = A_u \\cdot \\frac{1}{3} < \\frac{1}{3} < 1$"
      },
      {
          "id": "c7-q03",
          "chapter": 7,
          "sourceId": "c7-p7-1",
          "sourceLabel": "习题 7.1(3) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "judge",
          "difficulty": 1,
          "stem": "判断正误：只要电路满足幅值平衡条件 $|\\dot{A}\\dot{F}| = 1$，就一定能产生持续的等幅正弦波振荡。",
          "images": [
              "assets/circuits/p7_1.png"
          ],
          "imageCaption": "图 P7.1",
          "answer": false,
          "explanation": "错误。等幅振荡需要幅值条件 $|\\dot{A}\\dot{F}| = 1$ 与相位条件 $\\varphi_A + \\varphi_F = 2n\\pi$（正反馈）同时满足，缺一不可。",
          "keyFormula": "$\\dot{A}\\dot{F} = 1 \\iff |\\dot{A}\\dot{F}|=1 \\ \\text{且}\\ \\varphi_A+\\varphi_F=2n\\pi$"
      },
      {
          "id": "c7-q04",
          "chapter": 7,
          "sourceId": "c7-p7-1",
          "sourceLabel": "习题 7.1(4) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "judge",
          "difficulty": 1,
          "stem": "判断正误：凡是引入了负反馈的放大电路，在任何频率下都绝对不可能产生自激振荡。",
          "images": [],
          "imageCaption": "",
          "answer": false,
          "explanation": "错误。中频段引入负反馈的放大电路，在高频段（或低频段）由于电抗元件的附加相移，当附加相移达到 $\\pm 180^\\circ$ 时，负反馈将转化为正反馈；若此时 $|\\dot{A}\\dot{F}| \\ge 1$，就会产生自激振荡。",
          "keyFormula": "$\\varphi_A + \\varphi_F = \\pm 180^\\circ \\ \\text{且}\\ |\\dot{A}\\dot{F}| \\ge 1 \\Rightarrow \\text{自激振荡}$"
      },
      {
          "id": "c7-q05",
          "chapter": 7,
          "sourceId": "c7-p7-1",
          "sourceLabel": "习题 7.1(5) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "judge",
          "difficulty": 1,
          "stem": "判断正误：在 $LC$ 正弦波振荡电路中，不用通用型集成运放作放大电路的原因是其上限截止频率太低。",
          "images": [],
          "imageCaption": "",
          "answer": true,
          "explanation": "正确。$LC$ 正弦波振荡电路的工作频率通常高达数百 $\\text{kHz}$ 至数十 $\\text{MHz}$ 以上，而通用型集成运放的上限截止频率太低（带宽有限、压摆率较低），在高频下增益不足且附加相移过大，因此 $LC$ 振荡电路一般采用高频晶体管或高频宽带运放。",
          "keyFormula": "$f_{0(\\text{LC})} \\gg f_{H(\\text{通用运放})}$"
      },
      {
          "id": "c7-q06",
          "chapter": 7,
          "sourceId": "c7-p7-1",
          "sourceLabel": "习题 7.1(6) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "judge",
          "difficulty": 2,
          "stem": "判断正误：只要在集成运放电路中引入了正反馈，集成运放就一定工作在非线性区（饱和限幅状态）。",
          "images": [],
          "imageCaption": "",
          "answer": false,
          "explanation": "错误。例如 RC 桥式正弦波振荡电路中，虽然在同相端经 RC 串并联网络引入了正反馈，但同时在反相端引入了足够深的负反馈（且带热敏电阻或二极管稳幅环节），使运放工作在线性区从而输出失真极小的正弦波。",
          "keyFormula": "$\\text{正反馈选频} + \\text{负反馈稳幅} \\Rightarrow \\text{线性区正弦振荡}$"
      },
      {
          "id": "c7-q07",
          "chapter": 7,
          "sourceId": "c7-p7-1",
          "sourceLabel": "习题 7.1 · 概念辨析",
          "isHomeworkCore": true,
          "variantTag": "概念辨析",
          "type": "single",
          "difficulty": 1,
          "stem": "参考图 P7.1，正弦波振荡电路从通电“起振”过渡到“稳定等幅振荡”的过程中，环路增益幅值 $|\\dot{A}\\dot{F}|$ 的变化规律应为：",
          "images": [
              "assets/circuits/p7_1.png"
          ],
          "imageCaption": "图 P7.1",
          "options": [
              "起振时 $|\\dot{A}\\dot{F}| < 1$，随后自动增至 $|\\dot{A}\\dot{F}| = 1$",
              "起振时 $|\\dot{A}\\dot{F}| > 1$，靠稳幅环节自动降至 $|\\dot{A}\\dot{F}| = 1$ 维持等幅振荡",
              "全过程必须严格恒等于 $1$，绝不能大于 $1$",
              "起振时 $|\\dot{A}\\dot{F}| = 1$，稳态后自动增至 $|\\dot{A}\\dot{F}| > 1$"
          ],
          "answer": 1,
          "explanation": "为保证电路从微小噪声扰动中顺利建立振荡，起振阶段必须满足 $|\\dot{A}\\dot{F}| > 1$ 使振幅不断增长；当振幅增至目标值时，依靠非线性稳幅环节自动降低增益使 $|\\dot{A}\\dot{F}| = 1$，实现稳定的低失真正弦波输出。",
          "keyFormula": "$\\text{起振：}|\\dot{A}\\dot{F}| > 1 \\longrightarrow \\text{平衡：}|\\dot{A}\\dot{F}| = 1$"
      },
      {
          "id": "c7-q08",
          "chapter": 7,
          "sourceId": "c7-p7-1",
          "sourceLabel": "习题 7.1 · 大题改填空",
          "isHomeworkCore": true,
          "variantTag": "大题改填空",
          "type": "fill",
          "difficulty": 1,
          "stem": "RC 桥式正弦波振荡电路中，RC 串并联选频网络在振荡频率 $f_0 = \\frac{1}{2\\pi RC}$ 处的反馈系数 $|\\dot{F}| = \\frac{1}{3}$，则同相比例放大电路为满足起振条件，其电压放大倍数 $A_u$ 应略大于 ______ 。",
          "images": [],
          "imageCaption": "",
          "answer": {
              "display": "3",
              "unit": "",
              "numValue": 3,
              "tolerance": 0.05,
              "aliases": [
                  "3",
                  ">3"
              ]
          },
          "explanation": "起振条件要求 $|\\dot{A}_u \\dot{F}| = A_u \\cdot \\frac{1}{3} > 1 \\Rightarrow A_u = 1 + \\frac{R_f}{R_1} > 3$（即 $R_f > 2R_1$）。",
          "keyFormula": "$|\\dot{A}_u\\dot{F}| > 1,\\; A_u = 1 + \\frac{R_f}{R_1}$"
      },
      {
          "id": "c7-q09",
          "chapter": 7,
          "sourceId": "c7-p7-1",
          "sourceLabel": "习题 7.1 · 参数变式",
          "isHomeworkCore": true,
          "variantTag": "参数变式",
          "type": "fill",
          "difficulty": 2,
          "stem": "某 RC 桥式正弦波振荡电路选频网络参数为 $R = 10\\text{ k}\\Omega$、$C = 0.01\\ \\mu\\text{F}$，则其振荡频率 $f_0$ 约为 ______ $\\text{kHz}$（保留两位小数）。",
          "images": [],
          "imageCaption": "",
          "answer": {
              "display": "1.59 kHz",
              "unit": "kHz",
              "numValue": 1.59,
              "tolerance": 0.03,
              "aliases": [
                  "1.59",
                  "1.59kHz",
                  "1.6",
                  "1.592"
              ]
          },
          "explanation": "$f_0 = \\frac{1}{2\\pi RC} = \\frac{1}{2\\pi \\times 10^4 \\times 10^{-8}} = \\frac{10^4}{2\\pi} \\approx 1591.5\\text{ Hz} \\approx 1.59\\text{ kHz}$。",
          "keyFormula": "$f_0 = \\frac{1}{2\\pi RC}$"
      },
      {
          "id": "c7-q10",
          "chapter": 7,
          "sourceId": "c7-p7-1",
          "sourceLabel": "习题 7.1 · 多选综合",
          "isHomeworkCore": true,
          "variantTag": "多选综合",
          "type": "multi",
          "difficulty": 2,
          "stem": "一个完整的实用正弦波振荡电路通常由哪四个基本组成部分构成？",
          "images": [
              "assets/circuits/p7_1.png"
          ],
          "imageCaption": "图 P7.1",
          "options": [
              "放大电路（提供能量放大以补偿损耗）",
              "选频网络（决定单一振荡频率 $f_0$）",
              "正反馈网络（满足相位平衡条件 $\\varphi_A+\\varphi_F=2n\\pi$）",
              "稳幅环节（利用非线性元件使振幅稳定且波形失真小）"
          ],
          "answer": [
              0,
              1,
              2,
              3
          ],
          "explanation": "放大电路、选频网络、正反馈网络、稳幅环节是正弦波振荡电路的四大核心模块（实际电路中选频网络常兼作正反馈网络的一部分）。",
          "keyFormula": "$\\text{放大} + \\text{选频} + \\text{正反馈} + \\text{稳幅}$"
      },
      {
          "id": "c7-q11",
          "chapter": 7,
          "sourceId": "c7-p7-3",
          "sourceLabel": "习题 7.3(1) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 1,
          "stem": "对于 LC 并联谐振网络，当信号频率分别满足 $f = f_0$、$f > f_0$、$f < f_0$ 时，网络的等效阻抗性质依次为：",
          "images": [],
          "imageCaption": "",
          "options": [
              "容性、阻性、感性",
              "阻性、感性、容性",
              "阻性、容性、感性",
              "感性、阻性、容性"
          ],
          "answer": 2,
          "explanation": "LC 并联网络：$f = f_0$ 谐振时导纳虚部为零，呈纯阻性且阻抗最大；$f > f_0$ 时容抗 $X_C = \\frac{1}{\\omega C}$ 小于感抗 $X_L = \\omega L$，并联电路以小阻抗支路（电容支路）电流为主，故呈容性；$f < f_0$ 时感抗较小、电感支路电流为主，故呈感性。（注意不要与 LC 串联网络混淆！）",
          "keyFormula": "$\\text{LC并联：}f=f_0\\text{(阻)}, f>f_0\\text{(容)}, f<f_0\\text{(感)}$"
      },
      {
          "id": "c7-q12",
          "chapter": 7,
          "sourceId": "c7-p7-3",
          "sourceLabel": "习题 7.3(2) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 1,
          "stem": "石英晶体谐振器有两个极接近的谐振频率 $f_s$（串联谐振频率）和 $f_p$（并联谐振频率，$f_s < f_p$）。当工作频率位于 $f_s < f < f_p$ 之间时，石英晶体等效呈现：",
          "images": [],
          "imageCaption": "",
          "options": [
              "容性",
              "纯阻性",
              "开路特性",
              "感性"
          ],
          "answer": 3,
          "explanation": "石英晶体的电抗频率特性非常经典：仅在极窄的频带 $f_s < f < f_p$ 之间呈**感性**（等效为一个超高品质因数 $Q$ 的电感）；在 $f = f_s$ 或 $f = f_p$ 时呈**阻性**；在 $f < f_s$ 或 $f > f_p$ 其余所有频段均呈**容性**。",
          "keyFormula": "$f_s < f < f_p \\Rightarrow \\text{石英晶体呈感性}$"
      },
      {
          "id": "c7-q13",
          "chapter": 7,
          "sourceId": "c7-p7-3",
          "sourceLabel": "习题 7.3(2) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 2,
          "stem": "石英晶体谐振器在 $f = f_s$ 或 $f = f_p$ 时，以及在 $f < f_s$ 或 $f > f_p$ 时的电抗性质分别是：",
          "images": [],
          "imageCaption": "",
          "options": [
              "前者呈阻性，后者呈容性",
              "前者呈阻性，后者呈感性",
              "前者呈感性，后者呈容性",
              "前者呈容性，后者呈阻性"
          ],
          "answer": 0,
          "explanation": "在串联谐振点 $f_s$（总阻抗最小）和并联谐振点 $f_p$（总阻抗最大）处，石英晶体电抗均为零，呈纯**阻性**；在 $f < f_s$ 及 $f > f_p$ 频段均呈**容性**。",
          "keyFormula": "$f=f_s,\\ f_p\\text{：阻性}；\\quad f<f_s\\text{ 或 }f>f_p\\text{：容性}$"
      },
      {
          "id": "c7-q14",
          "chapter": 7,
          "sourceId": "c7-p7-3",
          "sourceLabel": "习题 7.3(3) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 1,
          "stem": "RC 串并联选频网络在特征频率 $f_0 = \\frac{1}{2\\pi RC}$ 处，网络总体呈现哪种性质？",
          "images": [],
          "imageCaption": "",
          "options": [
              "容性",
              "阻性",
              "感性",
              "纯虚阻抗"
          ],
          "answer": 1,
          "explanation": "RC 串并联网络的传输系数 $\\dot{F} = \\frac{1}{3 + \\mathrm{j}\\left(\\frac{f}{f_0} - \\frac{f_0}{f}\\right)}$。当 $f = f_0$ 时虚部为零，$\\dot{F} = \\frac{1}{3}$（相移 $\\varphi_F = 0^\\circ$），此时等效呈**阻性**（无相位超前或滞后）。",
          "keyFormula": "$\\dot{F}(f_0) = \\frac{1}{3},\\quad \\varphi_F(f_0) = 0^\\circ \\Rightarrow$ 阻性"
      },
      {
          "id": "c7-q15",
          "chapter": 7,
          "sourceId": "c7-p7-3",
          "sourceLabel": "习题 7.3 · 概念辨析",
          "isHomeworkCore": true,
          "variantTag": "概念辨析",
          "type": "single",
          "difficulty": 2,
          "stem": "很多同学容易把 LC 并联与 LC 串联的电抗性质记反。当 $f > f_0$ 时，LC 并联网络呈容性而 LC 串联网络呈感性，其根本物理原因是：",
          "images": [],
          "imageCaption": "",
          "options": [
              "LC 并联网络没有谐振频率",
              "频率升高时 $X_C$ 增大、$X_L$ 减小",
              "频率升高时 $X_C$ 减小、$X_L$ 增大：并联看导纳（小阻抗支路 $C$ 电流占主导），串联看阻抗（大阻抗元件 $L$ 压降占主导）",
              "电感只在高频下起作用，电容只在低频下起作用"
          ],
          "answer": 2,
          "explanation": "极佳的防混淆口诀：频率 $f > f_0$ 时必有 $X_L = \\omega L > X_C = \\frac{1}{\\omega C}$。串联回路电流相同，谁阻抗大谁压降占主导（感性）；并联回路电压相同，谁阻抗小谁电流占主导（容性）！",
          "keyFormula": "$f > f_0 \\Rightarrow X_L > X_C \\Rightarrow \\text{串联感性，并联容性}$"
      },
      {
          "id": "c7-q16",
          "chapter": 7,
          "sourceId": "c7-p7-3",
          "sourceLabel": "习题 7.3 · 概念辨析",
          "isHomeworkCore": true,
          "variantTag": "概念辨析",
          "type": "judge",
          "difficulty": 2,
          "stem": "并联型石英晶体振荡电路正是利用石英晶体在 $f_s < f < f_p$ 之间呈感性的特点，将其作为等效高 $Q$ 电感接入电容三点式（考毕兹）振荡电路中。",
          "images": [],
          "imageCaption": "",
          "answer": true,
          "explanation": "正确。依据三点式振荡电路的“射同基反”相位准则，发射极两支路为同性质电抗（两只电容），集电极与基极之间需接异性质电抗（电感）；用石英晶体取代该电感，即迫使电路只能在 $f_s < f < f_p$ 极窄频带内起振，获得极高的频率稳定度。",
          "keyFormula": "$\\text{并联型晶振：晶体工作在 } f_s < f < f_p \\text{ 感性区}$"
      },
      {
          "id": "c7-q17",
          "chapter": 7,
          "sourceId": "c7-p7-3",
          "sourceLabel": "习题 7.3 · 概念辨析",
          "isHomeworkCore": true,
          "variantTag": "概念辨析",
          "type": "judge",
          "difficulty": 2,
          "stem": "串联型石英晶体振荡电路利用石英晶体在串联谐振频率 $f_s$ 处呈纯阻性且阻抗最小的特性，将其串联在正反馈通路中，使电路只在 $f = f_s$ 处反馈最强而起振。",
          "images": [],
          "imageCaption": "",
          "answer": true,
          "explanation": "正确。当 $f = f_s$ 时，石英晶体串联支路发生串联谐振，电抗抵消、等效阻抗最小且相移为 $0^\\circ$，正反馈最强，满足起振条件；偏离 $f_s$ 时阻抗骤增且产生相移，无法起振。",
          "keyFormula": "$\\text{串联型晶振：晶体工作在 } f = f_s \\text{ 阻性最小阻抗点}$"
      },
      {
          "id": "c7-q18",
          "chapter": 7,
          "sourceId": "c7-p7-3",
          "sourceLabel": "习题 7.3 · 参数变式",
          "isHomeworkCore": true,
          "variantTag": "参数变式",
          "type": "fill",
          "difficulty": 2,
          "stem": "某 LC 并联选频网络中，$L = 100\\ \\mu\\text{H}$，$C = 100\\text{ pF}$，则其谐振频率 $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$ 约为 ______ $\\text{MHz}$（保留两位小数）。",
          "images": [],
          "imageCaption": "",
          "answer": {
              "display": "1.59 MHz",
              "unit": "MHz",
              "numValue": 1.59,
              "tolerance": 0.03,
              "aliases": [
                  "1.59",
                  "1.59MHz",
                  "1.6",
                  "1.592"
              ]
          },
          "explanation": "$\\sqrt{LC} = \\sqrt{100\\times 10^{-6} \\times 100\\times 10^{-12}} = \\sqrt{10^{-14}} = 10^{-7}\\text{ s}$，故 $f_0 = \\frac{1}{2\\pi \\times 10^{-7}} = \\frac{10^7}{2\\pi} \\approx 1.59\\text{ MHz}$。",
          "keyFormula": "$f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$"
      },
      {
          "id": "c7-q19",
          "chapter": 7,
          "sourceId": "c7-p7-3",
          "sourceLabel": "习题 7.3 · 多选综合",
          "isHomeworkCore": true,
          "variantTag": "多选综合",
          "type": "multi",
          "difficulty": 2,
          "stem": "对比 RC 串并联网络、LC 并联网络与石英晶体三种选频元件，下列说法正确的有：",
          "images": [],
          "imageCaption": "",
          "options": [
              "RC 振荡电路适用于几赫至数百千赫的低频段，调频方便但频率稳定度较低",
              "三种选频网络在各自的振荡特征频率点均一定呈感性",
              "石英晶体品质因数 $Q$ 极高（可达 $10^4\\sim 10^6$），频率稳定度最高，但频率不易大范围连续调节",
              "LC 振荡电路适用于几百千赫至数十兆赫的高频段，品质因数 $Q$ 高于 RC 网络"
          ],
          "answer": [
              0,
              2,
              3
          ],
          "explanation": "A、C、D 准确总结了三种选频振荡电路的频段与优缺点对比。B 错误：RC 串并联在 $f_0$ 呈阻性、LC 并联在 $f_0$ 呈阻性、石英晶体在 $f_s$ 和 $f_p$ 呈阻性（仅在 $f_s<f<f_p$ 之间呈感性）。",
          "keyFormula": "$Q_{\\text{石英}} \\gg Q_{\\text{LC}} > Q_{\\text{RC}}$"
      },
      {
          "id": "c7-q20",
          "chapter": 7,
          "sourceId": "c7-p7-14",
          "sourceLabel": "习题 7.14 · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 1,
          "stem": "根据图 P7.14(a)、(b)、(c) 所示的电压传输特性曲线，三种电压比较器依次属于：",
          "images": [
              "assets/circuits/p7_14.png"
          ],
          "imageCaption": "图 P7.14",
          "options": [
              "窗口比较器、反相滞回比较器、同相单限比较器",
              "反相单限比较器、同相滞回比较器、窗口比较器",
              "同相单限比较器、同相滞回比较器、双限单出比较器",
              "同相单限比较器、反相滞回比较器、窗口比较器"
          ],
          "answer": 3,
          "explanation": "图(a) 仅有一个阈值 $U_T = 2\\text{ V}$，且 $u_I > 2\\text{ V}$ 时输出正高电平 $+6\\text{ V}$，是**同相单限比较器**；图(b) 有双阈值 $U_{T1} = 0\\text{ V}, U_{T2} = 2\\text{ V}$，且 $u_I$ 大于 $2\\text{ V}$ 时输出低电平 $-6\\text{ V}$，上跳在 $0\\text{ V}$、下跳在 $2\\text{ V}$，呈顺时针滞回特性，是**反相滞回比较器**；图(c) 在 $0 < u_I < 2\\text{ V}$ 区间输出 $0\\text{ V}$，区间外输出 $+6\\text{ V}$，是**窗口比较器**。",
          "keyFormula": "$(a)\\text{同相单限},\\ (b)\\text{反相滞回},\\ (c)\\text{窗口比较器}$"
      },
      {
          "id": "c7-q21",
          "chapter": 7,
          "sourceId": "c7-p7-14",
          "sourceLabel": "习题 7.14(a) · 波形判别",
          "isHomeworkCore": true,
          "variantTag": "波形判别",
          "type": "single",
          "difficulty": 2,
          "stem": "将图 P7.14(d) 所示双峰输入电压 $u_I$（两波峰均高于 $2\\text{ V}$，两峰间波谷约为 $1.2\\text{ V}$）加至图(a) 同相单限比较器，其输出 $u_{O1}$ 的波形特点为：",
          "images": [
              "assets/circuits/p7_14.png"
          ],
          "imageCaption": "图 P7.14",
          "options": [
              "对应两个波峰超过 $2\\text{ V}$ 的时段输出两个分离的正脉冲（$+6\\text{ V}$），其余时段（包括中间波谷）均为 $-6\\text{ V}$",
              "全过程仅输出一个宽正脉冲（$+6\\text{ V}$），不受中间波谷影响",
              "对应两个波峰输出两个负脉冲（$-6\\text{ V}$），其余时段为 $+6\\text{ V}$",
              "输出恒定为 $+6\\text{ V}$ 不跳变"
          ],
          "answer": 0,
          "explanation": "图(a) 单限比较器唯一阈值为 $U_T = 2\\text{ V}$：$u_I > 2\\text{ V}$ 输出 $+6\\text{ V}$，$u_I < 2\\text{ V}$ 输出 $-6\\text{ V}$。输入波形在第一峰上穿 $2\\text{ V}$ 变 $+6\\text{ V}$，跌入波谷（$1.2\\text{ V} < 2\\text{ V}$）立即跌回 $-6\\text{ V}$，第二峰再上穿 $2\\text{ V}$ 又变 $+6\\text{ V}$，故输出两个独立的正脉冲。",
          "keyFormula": "$u_{O1} = \\begin{cases} +6\\text{ V}, & u_I > 2\\text{ V} \\\\ -6\\text{ V}, & u_I < 2\\text{ V} \\end{cases}$"
      },
      {
          "id": "c7-q22",
          "chapter": 7,
          "sourceId": "c7-p7-14",
          "sourceLabel": "习题 7.14(b) · 波形判别",
          "isHomeworkCore": true,
          "variantTag": "波形判别",
          "type": "single",
          "difficulty": 2,
          "stem": "将图 P7.14(d) 所示双峰输入电压 $u_I$ 加至图(b) 反相滞回比较器（阈值 $U_{T1}=0\\text{ V}, U_{T2}=2\\text{ V}$），其输出 $u_{O2}$ 的波形特点为：",
          "images": [
              "assets/circuits/p7_14.png"
          ],
          "imageCaption": "图 P7.14",
          "options": [
              "在两个波峰处各产生一个负脉冲（共两个负脉冲）",
              "首峰上升过 $2\\text{ V}$ 时由 $+6\\text{ V}$ 跳变至 $-6\\text{ V}$，中间波谷（约 $1.2\\text{ V} > 0\\text{ V}$）不触发翻转，直至次峰结束后下降过 $0\\text{ V}$ 才跳回 $+6\\text{ V}$，全过程仅输出一个宽负脉冲",
              "首峰上升过 $0\\text{ V}$ 时即由 $+6\\text{ V}$ 跳变至 $-6\\text{ V}$，次峰下降过 $2\\text{ V}$ 时跳回 $+6\\text{ V}$",
              "全过程保持 $-6\\text{ V}$ 不变"
          ],
          "answer": 1,
          "explanation": "起始时 $u_I < 0\\text{ V}$，故 $u_{O2} = +6\\text{ V}$。$u_I$ 上升过 $0\\text{ V}$ 时不翻转，直到上升越过上限阈值 $U_{T2} = 2\\text{ V}$ 才由 $+6\\text{ V}$ 下跳至 $-6\\text{ V}$；此后中间波谷降至约 $1.2\\text{ V}$，因未低于下限阈值 $U_{T1} = 0\\text{ V}$，输出保持 $-6\\text{ V}$ 不翻转（抗干扰）；直到第二峰结束后 $u_I$ 下降穿过 $0\\text{ V}$ 才跳回 $+6\\text{ V}$！",
          "keyFormula": "$\\text{下跳点：}u_I\\uparrow 2\\text{ V}；\\quad \\text{上跳点：}u_I\\downarrow 0\\text{ V}$"
      },
      {
          "id": "c7-q23",
          "chapter": 7,
          "sourceId": "c7-p7-14",
          "sourceLabel": "习题 7.14(c) · 波形判别",
          "isHomeworkCore": true,
          "variantTag": "波形判别",
          "type": "single",
          "difficulty": 2,
          "stem": "将图 P7.14(d) 所示双峰输入电压 $u_I$ 加至图(c) 窗口比较器，当输入处于中间波谷（约 $1.2\\text{ V}$）以及处于两波峰顶部（$>2\\text{ V}$）时，输出 $u_{O3}$ 的电平依次为：",
          "images": [
              "assets/circuits/p7_14.png"
          ],
          "imageCaption": "图 P7.14",
          "options": [
              "中间波谷时为 $-6\\text{ V}$，波峰顶部时为 $+6\\text{ V}$",
              "中间波谷时为 $+6\\text{ V}$，波峰顶部时为 $0\\text{ V}$",
              "中间波谷时为 $0\\text{ V}$，波峰顶部时为 $+6\\text{ V}$",
              "两个时段均为 $+6\\text{ V}$"
          ],
          "answer": 2,
          "explanation": "由图 P7.14(c) 传输特性直接读出：在窗口内 $0 < u_I < 2\\text{ V}$ 时 $u_{O3} = 0\\text{ V}$；在窗口外（$u_I < 0\\text{ V}$ 或 $u_I > 2\\text{ V}$）时 $u_{O3} = +6\\text{ V}$。中间波谷约 $1.2\\text{ V}$ 恰好落在窗口内，故 $u_{O3} = 0\\text{ V}$；两波峰顶部 $> 2\\text{ V}$ 落在窗口外，故 $u_{O3} = +6\\text{ V}$。",
          "keyFormula": "$u_{O3} = \\begin{cases} 0\\text{ V}, & 0 < u_I < 2\\text{ V} \\\\ +6\\text{ V}, & u_I < 0 \\text{ 或 } u_I > 2\\text{ V} \\end{cases}$"
      },
      {
          "id": "c7-q24",
          "chapter": 7,
          "sourceId": "c7-p7-14",
          "sourceLabel": "习题 7.14(b) · 大题改填空",
          "isHomeworkCore": true,
          "variantTag": "大题改填空",
          "type": "fill",
          "difficulty": 1,
          "stem": "图 P7.14(b) 所示反相滞回比较器的回差电压（滞回宽度）$\\Delta U_T = U_{T2} - U_{T1} =$ ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p7_14.png"
          ],
          "imageCaption": "图 P7.14",
          "answer": {
              "display": "2 V",
              "unit": "V",
              "numValue": 2,
              "tolerance": 0.05,
              "aliases": [
                  "2",
                  "2V"
              ]
          },
          "explanation": "由图 P7.14(b) 读出两个阈值电压分别为 $U_{T1} = 0\\text{ V}$ 和 $U_{T2} = 2\\text{ V}$，故回差电压 $\\Delta U_T = 2 - 0 = 2\\text{ V}$。",
          "keyFormula": "$\\Delta U_T = U_{T2} - U_{T1}$"
      },
      {
          "id": "c7-q25",
          "chapter": 7,
          "sourceId": "c7-p7-14",
          "sourceLabel": "习题 7.14(c) · 大题改填空",
          "isHomeworkCore": true,
          "variantTag": "大题改填空",
          "type": "fill",
          "difficulty": 3,
          "stem": "将图 P7.14(d) 所示完整波形输入图 P7.14(c) 窗口比较器，整个时间轴上输出 $u_{O3}$ 一共发生 ______ 次电平跳变（包含 $0\\text{ V} \\to +6\\text{ V}$ 与 $+6\\text{ V} \\to 0\\text{ V}$）。",
          "images": [
              "assets/circuits/p7_14.png"
          ],
          "imageCaption": "图 P7.14",
          "answer": {
              "display": "6 次",
              "unit": "次",
              "numValue": 6,
              "tolerance": 0,
              "aliases": [
                  "6",
                  "6次"
              ]
          },
          "explanation": "沿着图(d) 时间轴逐次追踪 $u_I$ 穿越 $0\\text{ V}$ 与 $2\\text{ V}$ 的时刻：① 上穿 $0\\text{ V}$（$+6\\to 0$）；② 第一峰上穿 $2\\text{ V}$（$0\\to +6$）；③ 第一峰后下穿 $2\\text{ V}$ 入波谷（$+6\\to 0$）；④ 第二峰前上穿 $2\\text{ V}$（$0\\to +6$）；⑤ 第二峰后下穿 $2\\text{ V}$（$+6\\to 0$）；⑥ 末尾下穿 $0\\text{ V}$（$0\\to +6$）。共 $6$ 次跳变！",
          "keyFormula": "跳变次数 = 输入穿越 $U_{T1}$ 与 $U_{T2}$ 的总次数"
      },
      {
          "id": "c7-q26",
          "chapter": 7,
          "sourceId": "c7-p7-14",
          "sourceLabel": "习题 7.14 · 概念辨析",
          "isHomeworkCore": true,
          "variantTag": "概念辨析",
          "type": "single",
          "difficulty": 1,
          "stem": "对比图 P7.14(a) 与 (b) 对双峰波形的响应可见，滞回比较器 (b) 能够滤除波峰间的凹陷抖动而只输出一个干净的脉冲，其根本原因是：",
          "images": [
              "assets/circuits/p7_14.png"
          ],
          "imageCaption": "图 P7.14",
          "options": [
              "滞回比较器内部加入了 RC 低通滤波电容",
              "滞回比较器的输出幅值比单限比较器更大",
              "滞回比较器的响应速度非常慢，来不及响应波谷",
              "滞回比较器引入正反馈形成回差电压 $\\Delta U_T = 2\\text{ V}$，只要干扰幅度未越过另一阈值就不会引起输出误翻转"
          ],
          "answer": 3,
          "explanation": "滞回比较器通过正反馈在上下跳变间建立 $2\\text{ V}$ 的回差带（滞回窗口），形成抗干扰死区；只要毛刺或凹陷未反向越过另一阈值，输出状态就保持锁存，从而显著提高抗干扰能力。",
          "keyFormula": "$\\text{抗干扰能力} \\propto \\Delta U_T$"
      },
      {
          "id": "c7-q27",
          "chapter": 7,
          "sourceId": "c7-p7-14",
          "sourceLabel": "习题 7.14(b) · 参数变式",
          "isHomeworkCore": true,
          "variantTag": "参数变式",
          "type": "single",
          "difficulty": 2,
          "stem": "若将图 P7.14(d) 中两个波峰之间的波谷加深，使其最低点跌至 $-0.5\\text{ V}$（低于 $0\\text{ V}$），则图(b) 反相滞回比较器的输出 $u_{O2}$ 将如何变化？",
          "images": [
              "assets/circuits/p7_14.png"
          ],
          "imageCaption": "图 P7.14",
          "options": [
              "在波谷跌破 $0\\text{ V}$ 时跳回 $+6\\text{ V}$，随后第二峰升破 $2\\text{ V}$ 时再次跳回 $-6\\text{ V}$，输出变为两个负脉冲",
              "依然只输出一个宽负脉冲",
              "输出将永久锁死在 $-6\\text{ V}$",
              "输出变为两个正脉冲"
          ],
          "answer": 0,
          "explanation": "波谷最低点 $-0.5\\text{ V}$ 已经低于反相滞回比较器的下限阈值 $U_{T1} = 0\\text{ V}$，因此会触发输出由 $-6\\text{ V}$ 跳回 $+6\\text{ V}$；紧接着第二峰重新上穿 $U_{T2} = 2\\text{ V}$ 时再次下跳为 $-6\\text{ V}$，最终输出两个分离的负脉冲。",
          "keyFormula": "$u_{I(\\text{谷})} = -0.5\\text{ V} < U_{T1} = 0\\text{ V} \\Rightarrow \\text{触发翻转}$"
      },
      {
          "id": "c7-q28",
          "chapter": 7,
          "sourceId": "c7-p7-14",
          "sourceLabel": "习题 7.14 · 概念辨析",
          "isHomeworkCore": true,
          "variantTag": "概念辨析",
          "type": "judge",
          "difficulty": 1,
          "stem": "与滞回比较器相比，单限比较器的灵敏度更高，但抗干扰能力较差。",
          "images": [
              "assets/circuits/p7_14.png"
          ],
          "imageCaption": "图 P7.14",
          "answer": true,
          "explanation": "正确。单限比较器只有一个阈值（回差 $\\Delta U_T = 0$），输入电压在阈值附近极微小的变化就能引起翻转，故灵敏度高，但也因此极易受叠加噪声干扰产生频繁误翻转；滞回比较器以牺牲部分灵敏度（引入回差）换取强抗干扰能力。",
          "keyFormula": "$\\text{灵敏度与抗干扰能力是一对折中矛盾}$"
      },
      {
          "id": "c7-q29",
          "chapter": 7,
          "sourceId": "c7-p7-14",
          "sourceLabel": "习题 7.14 · 多选综合",
          "isHomeworkCore": true,
          "variantTag": "多选综合",
          "type": "multi",
          "difficulty": 2,
          "stem": "关于图 P7.14 所示单限、滞回与窗口三种电压比较器，下列判断正确的有：",
          "images": [
              "assets/circuits/p7_14.png"
          ],
          "imageCaption": "图 P7.14",
          "options": [
              "电压比较器中的集成运放均工作在非线性区（开环或仅引入正反馈），不满足“虚短”，但仍近似满足“虚断”",
              "滞回比较器传输特性中存在两个不同的阈值，对处于两阈值之间的输入电压，输出电平还取决于此前状态（具有记忆特性）",
              "窗口比较器通常由两个单限比较器配合二极管“或/与”门电路组合而成",
              "图 P7.14(a) 和 (b) 的输出高、低电平均为 $\\pm 6\\text{ V}$，通常是在输出端接双向稳压管限幅实现的"
          ],
          "answer": [
              0,
              1,
              2,
              3
          ],
          "explanation": "四项均完全正确！牢记分析电压比较器的黄金法则：没有负反馈 $\\Rightarrow$ 运放处于非线性区 $\\Rightarrow$ 不能用“虚短”，只能用“虚断”和 $u_+ > u_- \\Rightarrow +U_{OM}$（或 $+U_Z$）判断输出电平。",
          "keyFormula": "$\\text{比较器：无虚短，有虚断}$"
      },
      {
          "id": "c7-q30",
          "chapter": 7,
          "sourceId": "c7-p7-17",
          "sourceLabel": "习题 7.17 · 大题改填空",
          "isHomeworkCore": true,
          "variantTag": "大题改填空",
          "type": "fill",
          "difficulty": 1,
          "stem": "图 P7.17 所示占空比可调矩形波发生电路中，已知集成运放输出最大幅值 $\\pm U_{OM} = \\pm 12\\text{ V}$，同相分压两电阻相等均为 $R$。则该滞回比较器的上限阈值电压 $+U_T =$ ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p7_17.png"
          ],
          "imageCaption": "图 P7.17",
          "answer": {
              "display": "6 V",
              "unit": "V",
              "numValue": 6,
              "tolerance": 0.05,
              "aliases": [
                  "6",
                  "+6",
                  "6V",
                  "+6V"
              ]
          },
          "explanation": "同相输入端由两只等值电阻 $R$ 构成分压正反馈，反馈系数 $F = \\frac{R}{R + R} = 0.5$，因此阈值电压 $\\pm U_T = \\pm F U_{OM} = \\pm 0.5 \\times 12 = \\pm 6\\text{ V}$。",
          "keyFormula": "$\\pm U_T = \\pm \\frac{R}{R+R} U_{OM}$"
      },
      {
          "id": "c7-q31",
          "chapter": 7,
          "sourceId": "c7-p7-17",
          "sourceLabel": "习题 7.17 · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 2,
          "stem": "在图 P7.17 所示矩形波发生电路中，当输出电压 $u_O = +12\\text{ V}$ 时，二极管 $D_1, D_2$ 的工作状态及电容 $C$ 的充放电路径为：",
          "images": [
              "assets/circuits/p7_17.png"
          ],
          "imageCaption": "图 P7.17",
          "options": [
              "$D_2$ 导通、$D_1$ 截止，输出经 $D_2$ 和 $R_2$ 对电容 $C$ 充电",
              "$D_1$ 导通、$D_2$ 截止，输出经 $D_1$ 和 $R_1$ 对电容 $C$ 充电",
              "$D_1$ 和 $D_2$ 同时导通，经 $R_1 \\parallel R_2$ 对电容 $C$ 充电",
              "$D_1$ 导通、$D_2$ 截止，电容 $C$ 经 $R_1$ 和 $D_1$ 放电"
          ],
          "answer": 1,
          "explanation": "观察图 P7.17 二极管方向：$D_1$ 阳极朝右接 $u_O$、阴极朝左接 $R_1$；$D_2$ 阳极朝左接 $R_2$、阴极朝右接 $u_O$。当 $u_O = +12\\text{ V} > u_C$（$u_C \\in [-6, +6]\\text{ V}$）时，$D_1$ 正偏导通、$D_2$ 反偏截止，电流从 $u_O$ 向左经 $D_1, R_1$ 给电容 $C$ 充电！同理 $u_O = -12\\text{ V}$ 时 $D_2$ 导通，电容经 $R_2, D_2$ 放电。",
          "keyFormula": "$u_O=+U_{OM}\\text{：经 }D_1, R_1\\text{ 充电}；\\quad u_O=-U_{OM}\\text{：经 }R_2, D_2\\text{ 放电}$"
      },
      {
          "id": "c7-q32",
          "chapter": 7,
          "sourceId": "c7-p7-17",
          "sourceLabel": "习题 7.17 · 大题改填空",
          "isHomeworkCore": true,
          "variantTag": "大题改填空",
          "type": "fill",
          "difficulty": 2,
          "stem": "图 P7.17 中已知 $R_1 = 10\\text{ k}\\Omega$，$R_2 = 20\\text{ k}\\Omega$，$C = 0.01\\ \\mu\\text{F}$，同相分压反馈系数 $F = 0.5$，忽略二极管正向压降，则输出矩形波的正脉冲宽度 $T_1 \\approx$ ______ $\\text{ms}$（保留两位小数）。",
          "images": [
              "assets/circuits/p7_17.png"
          ],
          "imageCaption": "图 P7.17",
          "answer": {
              "display": "0.11 ms",
              "unit": "ms",
              "numValue": 0.11,
              "tolerance": 0.008,
              "aliases": [
                  "0.11",
                  "0.11ms",
                  "0.1099",
                  "0.110"
              ]
          },
          "explanation": "$u_O = +12\\text{ V}$ 时 $C$ 经 $R_1$ 从 $-U_T$ 充至 $+U_T$，由三要素法得 $T_1 = R_1 C \\ln\\frac{1+F}{1-F} = R_1 C \\ln\\frac{1+0.5}{1-0.5} = R_1 C \\ln 3$。代入 $R_1 C = 10\\times 10^3 \\times 0.01\\times 10^{-6} = 10^{-4}\\text{ s} = 0.1\\text{ ms}$，得 $T_1 = 0.1 \\times 1.0986 \\approx 0.11\\text{ ms}$。（勘误提示：原教材第5版书后答案将小数点误印为 $1.1\\text{ ms}$，那实际对应 $C = 0.1\\ \\mu\\text{F}$；严格按题面 $C = 0.01\\ \\mu\\text{F}$ 计算应为 $0.11\\text{ ms}$！）",
          "keyFormula": "$T_1 = R_1 C \\ln\\frac{1+F}{1-F}$"
      },
      {
          "id": "c7-q33",
          "chapter": 7,
          "sourceId": "c7-p7-17",
          "sourceLabel": "习题 7.17 · 大题改填空",
          "isHomeworkCore": true,
          "variantTag": "大题改填空",
          "type": "fill",
          "difficulty": 2,
          "stem": "接上题（$R_1 = 10\\text{ k}\\Omega$，$R_2 = 20\\text{ k}\\Omega$，$C = 0.01\\ \\mu\\text{F}$，$F = 0.5$），图 P7.17 矩形波发生电路的振荡周期 $T \\approx$ ______ $\\text{ms}$（保留两位小数）。",
          "images": [
              "assets/circuits/p7_17.png"
          ],
          "imageCaption": "图 P7.17",
          "answer": {
              "display": "0.33 ms",
              "unit": "ms",
              "numValue": 0.33,
              "tolerance": 0.015,
              "aliases": [
                  "0.33",
                  "0.33ms",
                  "0.3296",
                  "0.330"
              ]
          },
          "explanation": "放电时间（负脉冲宽度）$T_2 = R_2 C \\ln 3 = 0.2\\text{ ms}\\times 1.0986 \\approx 0.22\\text{ ms}$，总周期 $T = T_1 + T_2 = (R_1 + R_2)C \\ln\\frac{1+F}{1-F} = 30\\text{ k}\\Omega \\times 0.01\\ \\mu\\text{F} \\times \\ln 3 = 0.3\\text{ ms} \\times 1.0986 \\approx 0.33\\text{ ms}$（频率约 $3.03\\text{ kHz}$）。（勘误提示：原书第5版书后答案误印为 $3.3\\text{ ms}$，严格按题面 $C = 0.01\\ \\mu\\text{F}$ 应为 $0.33\\text{ ms}$！）",
          "keyFormula": "$T = (R_1 + R_2)C \\ln\\frac{1+F}{1-F}$"
      },
      {
          "id": "c7-q34",
          "chapter": 7,
          "sourceId": "c7-p7-17",
          "sourceLabel": "习题 7.17 · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 1,
          "stem": "图 P7.17 所示占空比可调矩形波发生电路（$R_1 = 10\\text{ k}\\Omega$，$R_2 = 20\\text{ k}\\Omega$）输出矩形波的占空比 $\\delta = \\frac{T_1}{T}$ 为：",
          "images": [
              "assets/circuits/p7_17.png"
          ],
          "imageCaption": "图 P7.17",
          "options": [
              "$\\frac{1}{2} = 50\\%$",
              "$\\frac{2}{3} \\approx 66.7\\%$",
              "$\\frac{1}{3} \\approx 33.3\\%$",
              "$\\frac{1}{4} = 25\\%$"
          ],
          "answer": 2,
          "explanation": "由于 $T_1 = R_1 C \\ln 3$、$T = (R_1 + R_2) C \\ln 3$，分子分母中 $C \\ln\\frac{1+F}{1-F}$ 完全约去，故占空比 $\\delta = \\frac{T_1}{T} = \\frac{R_1}{R_1 + R_2} = \\frac{10}{10 + 20} = \\frac{1}{3} \\approx 33.3\\%$！",
          "keyFormula": "$\\delta = \\frac{T_1}{T} = \\frac{R_1}{R_1 + R_2} = \\frac{1}{3} \\approx 33.3\\%$"
      },
      {
          "id": "c7-q35",
          "chapter": 7,
          "sourceId": "c7-p7-17",
          "sourceLabel": "习题 7.17 · 大题改填空",
          "isHomeworkCore": true,
          "variantTag": "大题改填空",
          "type": "fill",
          "difficulty": 1,
          "stem": "在图 P7.17 电路稳态振荡期间（$\\pm U_{OM} = \\pm 12\\text{ V}$，$F = 0.5$），电容两端电压 $u_C$ 在 $-U_T$ 与 $+U_T$ 之间往复充放电，其峰峰值 $U_{C(\\text{p-p})} =$ ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p7_17.png"
          ],
          "imageCaption": "图 P7.17",
          "answer": {
              "display": "12 V",
              "unit": "V",
              "numValue": 12,
              "tolerance": 0.1,
              "aliases": [
                  "12",
                  "12V"
              ]
          },
          "explanation": "稳态振荡时，电容电压 $u_C$ 在 $-6\\text{ V}$ 和 $+6\\text{ V}$ 之间按指数规律上升与下降，峰峰值为 $6 - (-6) = 12\\text{ V}$。",
          "keyFormula": "$U_{C(\\text{p-p})} = 2U_T = 2 F U_{OM}$"
      },
      {
          "id": "c7-q36",
          "chapter": 7,
          "sourceId": "c7-p7-17",
          "sourceLabel": "习题 7.17 · 参数变式",
          "isHomeworkCore": true,
          "variantTag": "参数变式",
          "type": "single",
          "difficulty": 2,
          "stem": "若仅将图 P7.17 中的两只二极管 $D_1$ 和 $D_2$ 同时反接（$R_1 = 10\\text{ k}\\Omega$、$R_2 = 20\\text{ k}\\Omega$、$C = 0.01\\ \\mu\\text{F}$ 保持不变），则振荡周期 $T$ 和占空比 $\\delta$ 将变为：",
          "images": [
              "assets/circuits/p7_17.png"
          ],
          "imageCaption": "图 P7.17",
          "options": [
              "$T$ 与 $\\delta$ 均保持不变",
              "$T$ 变为 $0.66\\text{ ms}$，占空比 $\\delta$ 仍为 $33.3\\%$",
              "电路停止振荡",
              "$T$ 仍为 $0.33\\text{ ms}$，占空比 $\\delta$ 变为 $\\frac{2}{3} \\approx 66.7\\%$"
          ],
          "answer": 3,
          "explanation": "$D_1, D_2$ 同时反接后，充电通路变为 $R_2\\ (20\\text{ k}\\Omega)$、放电通路变为 $R_1\\ (10\\text{ k}\\Omega)$。总电阻 $R_1 + R_2$ 不变故周期 $T \\approx 0.33\\text{ ms}$ 不变；但正脉冲宽度 $T_1$ 与负脉冲宽度 $T_2$ 互换，占空比变为 $\\delta = \\frac{R_2}{R_1+R_2} = \\frac{20}{30} = \\frac{2}{3} \\approx 66.7\\%$。",
          "keyFormula": "$T = (R_1+R_2)C\\ln 3 \\text{ 不变},\\quad \\delta' = \\frac{R_2}{R_1+R_2} = 66.7\\%$"
      },
      {
          "id": "c7-q37",
          "chapter": 7,
          "sourceId": "c7-p7-17",
          "sourceLabel": "习题 7.17 · 参数变式",
          "isHomeworkCore": true,
          "variantTag": "参数变式",
          "type": "fill",
          "difficulty": 1,
          "stem": "若将图 P7.17 中的电容增大 $10$ 倍改为 $C = 0.1\\ \\mu\\text{F}$（$R_1 = 10\\text{ k}\\Omega, R_2 = 20\\text{ k}\\Omega, F = 0.5$ 不变，恰好对应原书答案错印值），则振荡周期 $T \\approx$ ______ $\\text{ms}$（保留一位小数）。",
          "images": [
              "assets/circuits/p7_17.png"
          ],
          "imageCaption": "图 P7.17",
          "answer": {
              "display": "3.3 ms",
              "unit": "ms",
              "numValue": 3.3,
              "tolerance": 0.1,
              "aliases": [
                  "3.3",
                  "3.3ms",
                  "3.30"
              ]
          },
          "explanation": "周期 $T$ 与电容 $C$ 成正比：$T = (10+20)\\text{ k}\\Omega \\times 0.1\\ \\mu\\text{F} \\times \\ln 3 = 3\\text{ ms} \\times 1.0986 \\approx 3.3\\text{ ms}$。这也印证了第五版书后答案把 $C = 0.01\\ \\mu\\text{F}$ 误算成 $0.1\\ \\mu\\text{F}$ 的勘误来源！",
          "keyFormula": "$T = (R_1 + R_2)C \\ln\\frac{1+F}{1-F}$"
      },
      {
          "id": "c7-q38",
          "chapter": 7,
          "sourceId": "c7-p7-17",
          "sourceLabel": "习题 7.17 · 故障诊断",
          "isHomeworkCore": true,
          "variantTag": "故障诊断",
          "type": "single",
          "difficulty": 3,
          "stem": "在图 P7.17 所示矩形波发生电路中，若二极管 $D_2$ 意外开路，电路通电后将会出现什么现象？",
          "images": [
              "assets/circuits/p7_17.png"
          ],
          "imageCaption": "图 P7.17",
          "options": [
              "电路停振：一旦输出进入 $-12\\text{ V}$ 状态（无论上电初始为 $-12\\text{ V}$，还是由 $+12\\text{ V}$ 充电至 $u_C = +6\\text{ V}$ 后翻转），电容均失去经 $D_2$ 的放电通路，输出永久锁定在 $-12\\text{ V}$",
              "电路仍能振荡，只是占空比变为 $50\\%$",
              "电路停振，输出永久锁定在 $+12\\text{ V}$",
              "振荡频率变为原来的 $2$ 倍"
          ],
          "answer": 0,
          "explanation": "$D_2$ 负责 $u_O = -12\\text{ V}$ 时的电容放电通路。$D_2$ 开路后，无论上电初始状态如何，均会锁死在 $-12\\text{ V}$：① 若上电初始 $u_O = +12\\text{ V}$，电容 $C$ 经 $D_1, R_1$ 充电至 $u_C = +6\\text{ V}$ 后使运放翻转为 $u_O = -12\\text{ V}$；② 若上电初始即进入 $u_O = -12\\text{ V}$ 状态（此时 $u_C(0) = 0\\text{ V} > u_+ = -6\\text{ V}$），电路直接处于负向饱和。在这两种情形下，一旦 $u_O = -12\\text{ V}$，二极管 $D_1$ 反偏截止而 $D_2$ 开路，理想运放反相端虚断无电流，电容 $C$ 没有任何经 $D_2$ 的放电通路，$u_C$ 无法降至 $-6\\text{ V}$ 以下（始终满足 $u_- = u_C > u_+ = -6\\text{ V}$），输出因此永久锁定在 $-12\\text{ V}$ 停振！",
          "keyFormula": "$D_2$ 开路 $\\Rightarrow$ 无放电通路 $\\Rightarrow u_O \\equiv -12\\text{ V}$"
      },
      {
          "id": "c7-q39",
          "chapter": 7,
          "sourceId": "c7-p7-17",
          "sourceLabel": "习题 7.17 · 概念辨析",
          "isHomeworkCore": true,
          "variantTag": "概念辨析",
          "type": "judge",
          "difficulty": 2,
          "stem": "在理想集成运放且忽略二极管正向导通压降的前提下，图 P7.17 矩形波发生电路的振荡周期 $T$ 与占空比 $\\delta$ 均与运放输出限幅值 $\\pm U_{OM}$ 的大小无关。",
          "images": [
              "assets/circuits/p7_17.png"
          ],
          "imageCaption": "图 P7.17",
          "answer": true,
          "explanation": "正确。虽然 $U_{OM}$ 增大使阈值 $\\pm U_T = \\pm F U_{OM}$ 成比例增大，但驱动电容充放电的电源电压 $\\pm U_{OM}$ 也同比增大，因此在充放电时间公式 $T = (R_1+R_2)C\\ln\\frac{U_{OM}+U_T}{U_{OM}-U_T} = (R_1+R_2)C\\ln\\frac{1+F}{1-F}$ 中，$U_{OM}$ 被完全消去！",
          "keyFormula": "$T = (R_1+R_2)C\\ln\\frac{1+F}{1-F} \\ \\text{与 } U_{OM}\\text{ 无关}$"
      },
      {
          "id": "c7-q40",
          "chapter": 7,
          "sourceId": "c7-p7-17",
          "sourceLabel": "习题 7.17 · 多选综合",
          "isHomeworkCore": true,
          "variantTag": "多选综合",
          "type": "multi",
          "difficulty": 2,
          "stem": "关于图 P7.17 所示占空比可调矩形波发生电路的工作原理与工程调节，下列叙述正确的有：",
          "images": [
              "assets/circuits/p7_17.png"
          ],
          "imageCaption": "图 P7.17",
          "options": [
              "电路由同相端正反馈构成的滞回比较器与反相端 RC 充放电延迟环节组合而成",
              "若用一只电位器替代 $R_1$ 和 $R_2$（动片接电容，两端分别接 $D_1$、$D_2$），则调节动片可在保持总阻值 $R_1+R_2$ 及周期 $T$ 基本不变的情况下连续改变占空比",
              "电容两端电压 $u_C$ 的波形是严格的线性对称三角波",
              "增大同相端接地电阻（使反馈系数 $F$ 增大）会使回差增大，振荡周期 $T$ 变长、频率降低"
          ],
          "answer": [
              0,
              1,
              3
          ],
          "explanation": "A、B、D 均正确。C 错误：电容 $C$ 是通过电阻 $R_1, R_2$ 充放电，并非恒流源充放电，因此 $u_C$ 是按指数规律上升与下降的非线性曲线（且 $R_1 \\neq R_2$ 时不对称）；若要获得严格线性三角波，需用滞回比较器加积分电路级联构成。",
          "keyFormula": "$T = (R_1+R_2)C\\ln\\frac{1+F}{1-F},\\quad \\delta = \\frac{R_1}{R_1+R_2}$"
      },
      {
          "id": "c7-q41",
          "chapter": 7,
          "sourceId": "c7-p7-22",
          "sourceLabel": "习题 7.22(a) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 2,
          "stem": "图 P7.22(a) 所示双运放精密整流电路中，已知 $R_1 = R_4 = R_5 = 10\\text{ k}\\Omega$，忽略二极管导通压降影响，其输出电压 $u_O$ 与输入电压 $u_I$ 的关系为：",
          "images": [
              "assets/circuits/p7_22a.png"
          ],
          "imageCaption": "图 P7.22(a)",
          "options": [
              "$u_O = -|u_I|$",
              "$u_O = |u_I|$",
              "$u_O = \\begin{cases} u_I, & u_I > 0 \\\\ 0, & u_I \\le 0 \\end{cases}$",
              "$u_O = 2|u_I|$"
          ],
          "answer": 1,
          "explanation": "当 $u_I > 0$ 时，$A_1$ 输出为负使 $D_1$ 导通、$D_2$ 截止；$A_2$ 输出为正使 $D_4$ 导通、$D_3$ 截止，$A_2$ 构成电压跟随器输出 $u_O = u_I$。当 $u_I < 0$ 时，$A_1$ 输出为正使 $D_2$ 导通、$D_1$ 截止，$A_1$ 构成反相比例电路 $u_O = -\\frac{R_4}{R_1}u_I = -u_I > 0$（同时 $A_2$ 输出为负，$D_3$ 导通、$D_4$ 截止）。综合两半周得 $u_O = |u_I|$（精密全波整流/绝对值电路）！",
          "keyFormula": "$u_O = |u_I|$"
      },
      {
          "id": "c7-q42",
          "chapter": 7,
          "sourceId": "c7-p7-22",
          "sourceLabel": "习题 7.22(a) · 大题改单选",
          "isHomeworkCore": true,
          "variantTag": "大题改单选",
          "type": "single",
          "difficulty": 2,
          "stem": "在图 P7.22(a) 所示精密全波整流电路中，当输入电压 $u_I > 0$ 时，四只二极管的通断状态以及主导输出 $u_O$ 的运放分别是：",
          "images": [
              "assets/circuits/p7_22a.png"
          ],
          "imageCaption": "图 P7.22(a)",
          "options": [
              "$D_1, D_3$ 导通，$D_2, D_4$ 截止，输出 $u_O = 0$",
              "$D_2, D_3$ 导通，$D_1, D_4$ 截止，由 $A_1$ 构成反相比例输出 $u_O = -u_I$",
              "$D_1, D_4$ 导通，$D_2, D_3$ 截止，由 $A_2$ 构成电压跟随器输出 $u_O = u_I$",
              "$D_2, D_4$ 导通，$D_1, D_3$ 截止，$A_1$ 与 $A_2$ 同时驱动输出"
          ],
          "answer": 2,
          "explanation": "$u_I > 0$ 时：$A_1$ 反相端趋势为正 $\\Rightarrow A_1$ 输出为负 $\\Rightarrow D_1$ 导通钳位（维持 $A_1(-)$ 虚地并防止 $A_1$ 深饱和）、$D_2$ 反偏截止；$A_2$ 同相端接 $u_I > 0 \\Rightarrow A_2$ 输出为正 $\\Rightarrow D_4$ 导通、$D_3$ 截止，$R_5$ 将 $u_O$ 反馈至 $A_2(-)$，因虚断无压降故 $u_O = u_{-2} = u_{+2} = u_I$。",
          "keyFormula": "$u_I > 0 \\Rightarrow D_1, D_4\\text{ 导通},\\ u_O = u_I$"
      },
      {
          "id": "c7-q43",
          "chapter": 7,
          "sourceId": "c7-p7-22",
          "sourceLabel": "习题 7.22(a) · 大题改单选",
          "isHomeworkCore": true,
          "variantTag": "大题改单选",
          "type": "single",
          "difficulty": 2,
          "stem": "在图 P7.22(a) 电路中，当输入电压 $u_I < 0$ 时，四只二极管的通断状态及主导输出 $u_O$ 的运放分别是：",
          "images": [
              "assets/circuits/p7_22a.png"
          ],
          "imageCaption": "图 P7.22(a)",
          "options": [
              "$D_1, D_2$ 导通，$D_3, D_4$ 截止，输出 $u_O = -2u_I$",
              "$D_1, D_4$ 导通，$D_2, D_3$ 截止，由 $A_2$ 输出 $u_O = u_I$",
              "$D_2, D_4$ 导通，$D_1, D_3$ 截止，输出 $u_O = 0$",
              "$D_2, D_3$ 导通，$D_1, D_4$ 截止，由 $A_1$ 构成反相比例电路输出 $u_O = -\\frac{R_4}{R_1}u_I = -u_I$"
          ],
          "answer": 3,
          "explanation": "$u_I < 0$ 时：$A_1$ 反相端趋势为负 $\\Rightarrow A_1$ 输出为正 $\\Rightarrow D_2$ 导通、$D_1$ 截止，$A_1$ 通过 $R_4$ 形成反相比例电路 $u_O = -\\frac{R_4}{R_1}u_I = -u_I > 0$；同时 $A_2$ 同相端接 $u_I < 0 \\Rightarrow A_2$ 输出为负 $\\Rightarrow D_3$ 导通钳位、$D_4$ 反偏截止与输出隔离。",
          "keyFormula": "$u_I < 0 \\Rightarrow D_2, D_3\\text{ 导通},\\ u_O = -\\frac{R_4}{R_1}u_I$"
      },
      {
          "id": "c7-q44",
          "chapter": 7,
          "sourceId": "c7-p7-22",
          "sourceLabel": "习题 7.22(a) · 参数变式",
          "isHomeworkCore": true,
          "variantTag": "参数变式",
          "type": "fill",
          "difficulty": 2,
          "stem": "若将图 P7.22(a) 中的电阻 $R_4$ 改为 $20\\text{ k}\\Omega$（$R_1 = R_5 = 10\\text{ k}\\Omega$ 保持不变），当输入直流电压 $u_I = -2\\text{ V}$ 时，输出电压 $u_O =$ ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p7_22a.png"
          ],
          "imageCaption": "图 P7.22(a)",
          "answer": {
              "display": "4 V",
              "unit": "V",
              "numValue": 4,
              "tolerance": 0.05,
              "aliases": [
                  "4",
                  "+4",
                  "4V",
                  "+4V"
              ]
          },
          "explanation": "当 $u_I = -2\\text{ V} < 0$ 时，由 $A_1$ 构成反相比例电路决定输出：$u_O = -\\frac{R_4}{R_1}u_I = -\\frac{20}{10}\\times(-2) = +4\\text{ V}$。（注：若输入 $+2\\text{ V}$，则由 $A_2$ 跟随输出 $+2\\text{ V}$，可见 $R_4 = R_1$ 才是对称绝对值电路的必要条件！）",
          "keyFormula": "$u_I < 0 \\Rightarrow u_O = -\\frac{R_4}{R_1}u_I$"
      },
      {
          "id": "c7-q45",
          "chapter": 7,
          "sourceId": "c7-p7-22",
          "sourceLabel": "习题 7.22(b) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 2,
          "stem": "图 P7.22(b) 所示运放与桥式整流组合电路中，负载电阻 $R_L$ 两端输出电压 $u_O$（上正下负）与输入电压 $u_I$ 的关系为：",
          "images": [
              "assets/circuits/p7_22b.png"
          ],
          "imageCaption": "图 P7.22(b)",
          "options": [
              "$u_O = \\frac{R_L}{R_1}|u_I|$",
              "$u_O = -\\frac{R_L}{R_1}|u_I|$",
              "$u_O = |u_I|$",
              "$u_O = \\left(1 + \\frac{R_L}{R_1}\\right)|u_I|$"
          ],
          "answer": 0,
          "explanation": "无论 $u_I$ 正负，整流桥均处于运放的负反馈通路中，故运放反相端保持虚地，输入电流大小 $|i_I| = \\frac{|u_I|}{R_1}$。由于四只二极管均向上导通，$u_I > 0$ 时电流经 $D_1 \\to R_L(\\text{上}\\to\\text{下}) \\to D_4$ 流入运放输出端；$u_I < 0$ 时电流从运放输出端经 $D_3 \\to R_L(\\text{上}\\to\\text{下}) \\to D_2$ 流出至 $R_1$。流过 $R_L$ 的电流始终自上而下且等于 $\\frac{|u_I|}{R_1}$，故 $u_O = i_L R_L = \\frac{R_L}{R_1}|u_I|$！",
          "keyFormula": "$u_O = \\frac{R_L}{R_1}|u_I|$"
      },
      {
          "id": "c7-q46",
          "chapter": 7,
          "sourceId": "c7-p7-22",
          "sourceLabel": "习题 7.22(b) · 大题改单选",
          "isHomeworkCore": true,
          "variantTag": "大题改单选",
          "type": "single",
          "difficulty": 2,
          "stem": "在图 P7.22(b) 电路中，当输入电压 $u_I > 0$ 时，整流桥中导通的两只二极管以及负载 $R_L$ 中的电流方向分别是：",
          "images": [
              "assets/circuits/p7_22b.png"
          ],
          "imageCaption": "图 P7.22(b)",
          "options": [
              "$D_2, D_3$ 导通，电流自上而下流过 $R_L$",
              "$D_1, D_4$ 导通，电流自上而下流过 $R_L$",
              "$D_1, D_3$ 导通，电流自下而上流过 $R_L$",
              "$D_2, D_4$ 导通，电流自下而上流过 $R_L$"
          ],
          "answer": 1,
          "explanation": "$u_I > 0$ 时，$i_I = u_I/R_1$ 向右流入电桥左中点（$A(-)$），运放输出为负。左中点电流只能向上经 $D_1$ 流出，自上而下流过 $R_L$ 到达电桥底端，再向上经 $D_4$ 流入电桥右中点（运放输出端），故 $D_1, D_4$ 导通，$u_O > 0$。",
          "keyFormula": "$u_I > 0 \\Rightarrow i_I \\to D_1 \\to R_L(\\downarrow) \\to D_4 \\to u_{OA}$"
      },
      {
          "id": "c7-q47",
          "chapter": 7,
          "sourceId": "c7-p7-22",
          "sourceLabel": "习题 7.22(b) · 大题改单选",
          "isHomeworkCore": true,
          "variantTag": "大题改单选",
          "type": "single",
          "difficulty": 2,
          "stem": "在图 P7.22(b) 电路中，当输入电压 $u_I < 0$ 时，整流桥中导通的两只二极管以及负载 $R_L$ 中的电流方向分别是：",
          "images": [
              "assets/circuits/p7_22b.png"
          ],
          "imageCaption": "图 P7.22(b)",
          "options": [
              "$D_1, D_4$ 导通，电流自下而上流过 $R_L$",
              "$D_2, D_3$ 导通，电流自下而上流过 $R_L$",
              "$D_2, D_3$ 导通，电流自上而下流过 $R_L$",
              "$D_1, D_2$ 导通，电流为零"
          ],
          "answer": 2,
          "explanation": "$u_I < 0$ 时，运放输出为正，电流从运放输出端（右中点）向上经 $D_3$ 流出，再自上而下流过 $R_L$ 到达电桥底端，经 $D_2$ 向上流向左中点，最后经 $R_1$ 流回输入源 $u_I$。故 $D_2, D_3$ 导通，流过 $R_L$ 的电流方向依然自上而下！",
          "keyFormula": "$u_I < 0 \\Rightarrow u_{OA} \\to D_3 \\to R_L(\\downarrow) \\to D_2 \\to R_1$"
      },
      {
          "id": "c7-q48",
          "chapter": 7,
          "sourceId": "c7-p7-22",
          "sourceLabel": "习题 7.22(b) · 参数变式",
          "isHomeworkCore": true,
          "variantTag": "参数变式",
          "type": "fill",
          "difficulty": 2,
          "stem": "在图 P7.22(b) 电路中，设 $R_1 = 10\\text{ k}\\Omega$，$R_L = 20\\text{ k}\\Omega$，输入正弦交流电压 $u_I = 1.5\\sin\\omega t\\text{ (V)}$（运放未饱和），则负载 $R_L$ 两端全波整流输出电压的峰值 $U_{Om} =$ ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p7_22b.png"
          ],
          "imageCaption": "图 P7.22(b)",
          "answer": {
              "display": "3 V",
              "unit": "V",
              "numValue": 3,
              "tolerance": 0.05,
              "aliases": [
                  "3",
                  "3V",
                  "+3V"
              ]
          },
          "explanation": "由 $u_O = \\frac{R_L}{R_1}|u_I|$，代入 $R_L/R_1 = 20/10 = 2$、$U_{Im} = 1.5\\text{ V}$，得输出全波整流峰值 $U_{Om} = 2 \\times 1.5 = 3\\text{ V}$。",
          "keyFormula": "$U_{Om} = \\frac{R_L}{R_1} U_{Im}$"
      },
      {
          "id": "c7-q49",
          "chapter": 7,
          "sourceId": "c7-p7-22",
          "sourceLabel": "习题 7.22 · 概念辨析",
          "isHomeworkCore": true,
          "variantTag": "概念辨析",
          "type": "judge",
          "difficulty": 1,
          "stem": "普通二极管整流电路对幅值小于 $0.5\\text{ V}$ 的微弱信号几乎无法整流，而图 P7.22 将二极管置于集成运放负反馈环中构成精密整流电路后，等效死区电压被缩小了约 $A_{od}$ 倍，因而能对毫伏级交流信号实现线性精密整流。",
          "images": [
              "assets/circuits/p7_22.png"
          ],
          "imageCaption": "图 P7.22",
          "answer": true,
          "explanation": "正确。二极管位于运放负反馈环路内部时，运放只需极微小的净输入电压 $u_d \\approx U_D / A_{od}$（微伏量级）即可使输出端抬升 $U_D$ 克服二极管正向导通压降，从而彻底消除普通整流电路的死区非线性误差。",
          "keyFormula": "$U_{D(\\text{等效})} \\approx \\frac{U_D}{A_{od}} \\to 0$"
      },
      {
          "id": "c7-q50",
          "chapter": 7,
          "sourceId": "c7-p7-22",
          "sourceLabel": "习题 7.22 · 多选综合",
          "isHomeworkCore": true,
          "variantTag": "多选综合",
          "type": "multi",
          "difficulty": 3,
          "stem": "深入对比图 P7.22(a) 与 (b) 两种精密全波整流电路的工程特性，下列说法正确的有：",
          "images": [
              "assets/circuits/p7_22.png"
          ],
          "imageCaption": "图 P7.22",
          "options": [
              "图(a) 的输出电压 $u_O$ 与输入信号共地，便于直接驱动后续共地放大或采样电路",
              "图(b) 的负载 $R_L$ 悬浮不接地，特别适合直接串接磁电式微安表头构成高线性度交流毫伏表",
              "图(b) 在运放不饱和范围内，流过 $R_L$ 的整流电流 $i_L = |u_I|/R_1$ 与 $R_L$ 阻值无关，具有电压-电流转换（恒流驱动）特性",
              "图(a) 中二极管 $D_1$ 和 $D_3$ 分别在 $A_1, A_2$ 不对外输出时导通构成局部负反馈，防止非工作运放进入深度饱和以提高电路转换速度"
          ],
          "answer": [
              0,
              1,
              2,
              3
          ],
          "explanation": "四项均是模拟电子技术中精密整流电路的核心工程洞察！特别是图(a) 中 $D_1, D_3$ 的防深度饱和钳位作用，以及图(b) 的悬浮表头交流毫伏表应用，都是考试与实验中的高频压轴考点。",
          "keyFormula": "$(a)\\text{共地电压输出 } u_O=|u_I|;\\quad (b)\\text{浮地电流输出 } i_L=\\frac{|u_I|}{R_1}$"
      }
  ]);
})();
