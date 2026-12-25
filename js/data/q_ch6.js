/* ==========================================================================
   第6章 信号的运算和处理 · 题库（62题，覆盖全部8道作业核心母题）
   核心母题：c6-p6-1, c6-p6-2, c6-p6-3, c6-p6-6, c6-p6-10, c6-p6-11, c6-p6-18, c6-p6-20
   ========================================================================== */
(function () {
  window.ANALOG_DATA = window.ANALOG_DATA || {};
  window.ANALOG_DATA.questions = (window.ANALOG_DATA.questions || []).concat([
      {
          "id": "c6-q01",
          "chapter": 6,
          "sourceId": "c6-p6-1",
          "sourceLabel": "习题 6.1(1) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 1,
          "stem": "根据基本运算电路的功能，可实现 $A_u > 1$ 的放大器应选用哪种基本运算电路？",
          "images": [],
          "imageCaption": "",
          "options": [
              "同相比例运算电路",
              "反相比例运算电路",
              "反相积分运算电路",
              "反相微分运算电路"
          ],
          "answer": 0,
          "explanation": "同相比例运算电路引入电压串联负反馈，输入电阻极高，输出电压与输入电压同相，闭环电压放大倍数 $A_{uf} = 1 + \\frac{R_f}{R_1} > 1$（当 $R_f > 0$ 且 $R_1$ 有限时恒大于 $1$）。",
          "keyFormula": "$A_{uf} = 1 + \\frac{R_f}{R_1} > 1$"
      },
      {
          "id": "c6-q02",
          "chapter": 6,
          "sourceId": "c6-p6-1",
          "sourceLabel": "习题 6.1(2) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 1,
          "stem": "根据基本运算电路的功能，可实现 $A_u < 0$ 的放大器应选用哪种运算电路？",
          "images": [],
          "imageCaption": "",
          "options": [
              "同相比例运算电路",
              "反相比例运算电路",
              "电压跟随器",
              "同相求和运算电路"
          ],
          "answer": 1,
          "explanation": "反相比例运算电路满足 $u_O = -\\frac{R_f}{R}u_I$，其电压放大倍数 $A_{uf} = -\\frac{R_f}{R} < 0$，输出与输入反相，且选取 $R_f < R$ 时还可实现反相衰减（同相比例增益恒 $\\ge 1$）。",
          "keyFormula": "$A_{uf} = -\\frac{R_f}{R} < 0$"
      },
      {
          "id": "c6-q03",
          "chapter": 6,
          "sourceId": "c6-p6-1",
          "sourceLabel": "习题 6.1(3) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 1,
          "stem": "欲将三角波电压转换成方波电压，应选用哪种运算电路？",
          "images": [],
          "imageCaption": "",
          "options": [
              "比例运算电路",
              "积分运算电路",
              "微分运算电路",
              "求和运算电路"
          ],
          "answer": 2,
          "explanation": "微分运算电路满足 $u_O = -RC\\frac{\\mathrm{d}u_I}{\\mathrm{d}t}$。三角波在上升段斜率为正恒定值、在下降段斜率为负恒定值，经微分后分别对应恒定负电平与恒定正电平，从而将三角波转换为方波电压；反之，将方波转换为三角波应选用积分运算电路。",
          "keyFormula": "$u_O = -RC \\frac{\\mathrm{d}u_I}{\\mathrm{d}t}$（三角波 $\\to$ 方波）"
      },
      {
          "id": "c6-q04",
          "chapter": 6,
          "sourceId": "c6-p6-1",
          "sourceLabel": "习题 6.1(4)(5) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 1,
          "stem": "欲实现线性组合关系 $Y = aX_1 + bX_2 + cX_3$：当系数 $a, b, c$ 均大于零时应选用（ ① ），当系数 $a, b, c$ 均小于零时应选用（ ② ）。①、② 依次为：",
          "images": [],
          "imageCaption": "",
          "options": [
              "① 反相求和运算电路，② 同相求和运算电路",
              "① 加减运算电路，② 减法运算电路",
              "① 积分运算电路，② 微分运算电路",
              "① 同相求和运算电路，② 反相求和运算电路"
          ],
          "answer": 3,
          "explanation": "当 $a, b, c$ 均为正值时，输出与各路输入同相相加，应选用**同相求和运算电路**；当 $a, b, c$ 均为负值时，输出与各路输入反相相加（$u_O = -R_f\\left(\\frac{u_{I1}}{R_1} + \\frac{u_{I2}}{R_2} + \\frac{u_{I3}}{R_3}\\right)$），应选用**反相求和运算电路**（反相输入端为“虚地”，各输入支路电流互不影响，独立调节方便）。",
          "keyFormula": "$a,b,c > 0 \\Rightarrow$ 同相求和；$a,b,c < 0 \\Rightarrow$ 反相求和"
      },
      {
          "id": "c6-q05",
          "chapter": 6,
          "sourceId": "c6-p6-1",
          "sourceLabel": "习题 6.1(6) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 1,
          "stem": "可实现函数 $Y = aX^2$ 的运算电路应选用：",
          "images": [],
          "imageCaption": "",
          "options": [
              "乘方运算电路（由模拟乘法器将两输入端并接构成）",
              "两级反相比例级联电路",
              "积分与微分级联电路",
              "同相求和运算电路"
          ],
          "answer": 0,
          "explanation": "比例、求和、积分、微分均为线性运算电路，无法产生平方非线性项；实现 $Y = aX^2$ 应选用由模拟乘法器构成的**乘方运算电路**：将模拟乘法器的 $X$、$Y$ 两输入端并接同一输入信号 $u_I$，即可得到 $u_O = k u_X u_Y = k u_I^2$。",
          "keyFormula": "$u_O = k u_X u_Y \\xrightarrow{u_X = u_Y = u_I} k u_I^2$"
      },
      {
          "id": "c6-q06",
          "chapter": 6,
          "sourceId": "c6-p6-1",
          "sourceLabel": "习题 6.1 · 概念辨析",
          "isHomeworkCore": true,
          "variantTag": "概念辨析",
          "type": "judge",
          "difficulty": 1,
          "stem": "与同相比例运算电路相比，反相比例运算电路存在“虚地”现象，因此其共模输入电压近似为零，对集成运放共模抑制比（CMRR）的要求较低。",
          "images": [],
          "imageCaption": "",
          "answer": true,
          "explanation": "正确。反相比例电路中 $u_- \\approx u_+ = 0$，共模输入电压 $u_{Ic} \\approx 0$；而同相比例电路中 $u_- \\approx u_+ = u_I$，共模输入电压近似等于输入信号 $u_I$，因此对运放的 CMRR 与最大共模输入电压要求更高。",
          "keyFormula": "$u_{Ic(\\text{反相})} \\approx 0,\\quad u_{Ic(\\text{同相})} \\approx u_I$"
      },
      {
          "id": "c6-q07",
          "chapter": 6,
          "sourceId": "c6-p6-1",
          "sourceLabel": "习题 6.1 · 多选综合",
          "isHomeworkCore": true,
          "variantTag": "多选综合",
          "type": "multi",
          "difficulty": 2,
          "stem": "下列关于集成运放基本运算电路选型与性能特点的说法中，正确的有：",
          "images": [],
          "imageCaption": "",
          "options": [
              "同相比例运算电路引入电压串联负反馈，输入电阻极高",
              "同相比例运算电路通过调节电阻比值可以实现绝对值小于 $1$ 的比例系数",
              "积分运算电路可将方波变换为三角波，也可将正弦波移相",
              "反相比例运算电路引入电压并联负反馈，输入电阻近似等于输入端串联电阻 $R$"
          ],
          "answer": [
              0,
              2,
              3
          ],
          "explanation": "A、C、D 均正确；B 错误，因为同相比例运算电路的闭环增益 $A_{uf} = 1 + R_f/R_1 \\ge 1$，最小只能做到 $1$（电压跟随器），不能实现小于 $1$ 的衰减。",
          "keyFormula": "$A_{uf(\\text{同相})} = 1 + \\frac{R_f}{R_1} \\ge 1$"
      },
      {
          "id": "c6-q08",
          "chapter": 6,
          "sourceId": "c6-p6-2",
          "sourceLabel": "习题 6.2(a) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 1,
          "stem": "如图 P6.2(a) 所示反相比例运算电路，已知 $R = 10\\text{ k}\\Omega$，$R_f = 100\\text{ k}\\Omega$，运放最大输出电压 $\\pm U_{OM} = \\pm 14\\text{ V}$。当输入直流电压 $u_I = 0.5\\text{ V}$ 时，输出电压 $u_{O1}$ 为：",
          "images": [
              "assets/circuits/p6_2.png"
          ],
          "imageCaption": "图 P6.2",
          "options": [
              "$+5\\text{ V}$",
              "$-5\\text{ V}$",
              "$-5.5\\text{ V}$",
              "$-14\\text{ V}$"
          ],
          "answer": 1,
          "explanation": "图 P6.2(a) 为反相比例电路，$u_{O1} = -\\frac{R_f}{R}u_I = -\\frac{100}{10}\\times 0.5 = -5\\text{ V}$。其绝对值小于 $14\\text{ V}$，运放工作在线性区。",
          "keyFormula": "$u_{O1} = -\\frac{R_f}{R}u_I = -10u_I$"
      },
      {
          "id": "c6-q09",
          "chapter": 6,
          "sourceId": "c6-p6-2",
          "sourceLabel": "习题 6.2(a) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 2,
          "stem": "如图 P6.2(a) 所示反相比例运算电路，$R = 10\\text{ k}\\Omega$，$R_f = 100\\text{ k}\\Omega$，集成运放最大输出电压 $\\pm U_{OM} = \\pm 14\\text{ V}$。当输入电压 $u_I = 1.5\\text{ V}$ 时，实际输出电压 $u_{O1}$ 为：",
          "images": [
              "assets/circuits/p6_2.png"
          ],
          "imageCaption": "图 P6.2",
          "options": [
              "$-15\\text{ V}$",
              "$+14\\text{ V}$",
              "$-14\\text{ V}$",
              "$-16.5\\text{ V}$"
          ],
          "answer": 2,
          "explanation": "按线性公式计算得 $-10 \\times 1.5 = -15\\text{ V}$，但已超过运放负向最大输出电压 $-U_{OM} = -14\\text{ V}$，运放进入负向饱和限幅状态，故实际输出 $u_{O1} = -14\\text{ V}$！考试极易漏看饱和限幅！",
          "keyFormula": "$u_{O1} = \\max\\left(-10u_I,\\ -14\\text{ V}\\right) = -14\\text{ V}$"
      },
      {
          "id": "c6-q10",
          "chapter": 6,
          "sourceId": "c6-p6-2",
          "sourceLabel": "习题 6.2(b) · 大题改填空",
          "isHomeworkCore": true,
          "variantTag": "大题改填空",
          "type": "fill",
          "difficulty": 1,
          "stem": "如图 P6.2(b) 所示同相比例运算电路，$R = 10\\text{ k}\\Omega$，$R_f = 100\\text{ k}\\Omega$，$\\pm U_{OM} = \\pm 14\\text{ V}$。当 $u_I = 1.0\\text{ V}$ 时，输出电压 $u_{O2} =$ ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p6_2.png"
          ],
          "imageCaption": "图 P6.2",
          "answer": {
              "display": "11 V",
              "unit": "V",
              "numValue": 11,
              "tolerance": 0.1,
              "aliases": [
                  "11",
                  "+11",
                  "11V",
                  "+11V"
              ]
          },
          "explanation": "图 P6.2(b) 为同相比例电路，比例系数 $A_{uf} = 1 + \\frac{R_f}{R} = 1 + \\frac{100}{10} = 11$。当 $u_I = 1.0\\text{ V}$ 时，$u_{O2} = 11 \\times 1.0 = 11\\text{ V} < 14\\text{ V}$，处于线性区。",
          "keyFormula": "$u_{O2} = \\left(1 + \\frac{R_f}{R}\\right)u_I$"
      },
      {
          "id": "c6-q11",
          "chapter": 6,
          "sourceId": "c6-p6-2",
          "sourceLabel": "习题 6.2(b) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 2,
          "stem": "如图 P6.2(b) 所示同相比例运算电路，$R = 10\\text{ k}\\Omega$，$R_f = 100\\text{ k}\\Omega$，$\\pm U_{OM} = \\pm 14\\text{ V}$。当输入电压 $u_I = 1.5\\text{ V}$ 时，实际输出电压 $u_{O2}$ 为：",
          "images": [
              "assets/circuits/p6_2.png"
          ],
          "imageCaption": "图 P6.2",
          "options": [
              "$+16.5\\text{ V}$",
              "$+15\\text{ V}$",
              "$-14\\text{ V}$",
              "$+14\\text{ V}$"
          ],
          "answer": 3,
          "explanation": "按线性公式 $u_{O2} = 11 \\times 1.5 = 16.5\\text{ V} > +14\\text{ V}$，超过集成运放正向最大输出电压 $+U_{OM} = +14\\text{ V}$，运放正向饱和，实际输出 $u_{O2} = +14\\text{ V}$。",
          "keyFormula": "$u_{O2} = \\min\\left(11u_I,\\ +14\\text{ V}\\right) = +14\\text{ V}$"
      },
      {
          "id": "c6-q12",
          "chapter": 6,
          "sourceId": "c6-p6-2",
          "sourceLabel": "习题 6.2 · 大题改填空",
          "isHomeworkCore": true,
          "variantTag": "大题改填空",
          "type": "fill",
          "difficulty": 2,
          "stem": "在图 P6.2(a) 电路中（$R=10\\text{ k}\\Omega, R_f=100\\text{ k}\\Omega, \\pm U_{OM}=\\pm 14\\text{ V}$），为保证电路始终工作在线性放大区而不发生饱和失真，输入直流电压 $|u_I|$ 允许的最大值为 ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p6_2.png"
          ],
          "imageCaption": "图 P6.2",
          "answer": {
              "display": "1.4 V",
              "unit": "V",
              "numValue": 1.4,
              "tolerance": 0.02,
              "aliases": [
                  "1.4",
                  "1.4V"
              ]
          },
          "explanation": "要求 $|u_{O1}| = 10|u_I| \\le 14\\text{ V}$，解得 $|u_I|_{\\max} = 14 / 10 = 1.4\\text{ V}$。同理对图(b) 线性上限为 $14/11 \\approx 1.27\\text{ V}$。",
          "keyFormula": "$|u_I|_{\\max} = \\frac{U_{OM}}{|A_{uf}|}$"
      },
      {
          "id": "c6-q13",
          "chapter": 6,
          "sourceId": "c6-p6-2",
          "sourceLabel": "习题 6.2 · 参数变式",
          "isHomeworkCore": true,
          "variantTag": "参数变式",
          "type": "fill",
          "difficulty": 2,
          "stem": "将图 P6.2(b) 中的反馈电阻改为 $R_f = 190\\text{ k}\\Omega$（$R = 10\\text{ k}\\Omega$、$\\pm U_{OM} = \\pm 14\\text{ V}$ 均不变），当输入 $u_I = 0.6\\text{ V}$ 时，输出电压 $u_{O2} =$ ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p6_2.png"
          ],
          "imageCaption": "图 P6.2",
          "answer": {
              "display": "12 V",
              "unit": "V",
              "numValue": 12,
              "tolerance": 0.1,
              "aliases": [
                  "12",
                  "+12",
                  "12V"
              ]
          },
          "explanation": "修改后闭环增益 $A_{uf} = 1 + \\frac{190}{10} = 20$，则 $u_{O2} = 20 \\times 0.6 = 12\\text{ V} < 14\\text{ V}$，未饱和，故输出为 $12\\text{ V}$。",
          "keyFormula": "$u_{O2} = \\left(1 + \\frac{R_f}{R}\\right) u_I$"
      },
      {
          "id": "c6-q14",
          "chapter": 6,
          "sourceId": "c6-p6-2",
          "sourceLabel": "习题 6.2 · 故障诊断",
          "isHomeworkCore": true,
          "variantTag": "故障诊断",
          "type": "single",
          "difficulty": 2,
          "stem": "在图 P6.2(a) 电路中，若反馈电阻 $R_f$ 意外开路，当输入直流电压 $u_I = +0.1\\text{ V}$ 时，输出电压 $u_{O1}$ 将变为（$\\pm U_{OM} = \\pm 14\\text{ V}$）：",
          "images": [
              "assets/circuits/p6_2.png"
          ],
          "imageCaption": "图 P6.2",
          "options": [
              "$-14\\text{ V}$",
              "$-1\\text{ V}$",
              "$0\\text{ V}$",
              "$+14\\text{ V}$"
          ],
          "answer": 0,
          "explanation": "$R_f$ 开路后负反馈消失，运放开环工作成为电压比较器。此时 $u_- = u_I = +0.1\\text{ V} > u_+ = 0\\text{ V}$，净输入 $u_+ - u_- < 0$，运放立即进入负向饱和，输出 $u_{O1} = -U_{OM} = -14\\text{ V}$。",
          "keyFormula": "$u_+ - u_- = -0.1\\text{ V} < 0 \\Rightarrow u_{O1} = -U_{OM} = -14\\text{ V}$"
      },
      {
          "id": "c6-q15",
          "chapter": 6,
          "sourceId": "c6-p6-2",
          "sourceLabel": "习题 6.2 · 概念辨析",
          "isHomeworkCore": true,
          "variantTag": "概念辨析",
          "type": "judge",
          "difficulty": 1,
          "stem": "图 P6.2(a) 和 (b) 中同相输入端所接的平衡电阻 $R \\parallel R_f$（约 $9.09\\text{ k}\\Omega$）会改变理想运放电路的闭环电压放大倍数。",
          "images": [
              "assets/circuits/p6_2.png"
          ],
          "imageCaption": "图 P6.2",
          "answer": false,
          "explanation": "错误。理想运放输入电流 $i_+ = i_- = 0$，平衡电阻上无压降，不影响理想闭环增益；它的实际工程作用是使两输入端对地直流电阻对称相等，从而消除输入偏置电流 $I_{IB}$ 引起的静态失调误差。",
          "keyFormula": "$R' = R \\parallel R_f$"
      },
      {
          "id": "c6-q16",
          "chapter": 6,
          "sourceId": "c6-p6-3",
          "sourceLabel": "习题 6.3 · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 1,
          "stem": "设计一个比例运算电路，要求输入电阻 $R_i = 20\\text{ k}\\Omega$、比例系数为 $-100$。若采用最基本的单电阻反馈反相比例电路，则输入电阻 $R$ 和反馈电阻 $R_f$ 应分别取：",
          "images": [],
          "imageCaption": "",
          "options": [
              "$R = 20\\text{ k}\\Omega,\\ R_f = 200\\text{ k}\\Omega$",
              "$R = 20\\text{ k}\\Omega,\\ R_f = 2\\text{ M}\\Omega$",
              "$R = 2\\text{ k}\\Omega,\\ R_f = 200\\text{ k}\\Omega$",
              "$R = 20\\text{ k}\\Omega,\\ R_f = 1.98\\text{ M}\\Omega$"
          ],
          "answer": 1,
          "explanation": "比例系数为负值，必选反相比例电路。由虚地知 $R_i = R = 20\\text{ k}\\Omega$；再由 $A_{uf} = -R_f / R = -100$ 得 $R_f = 100 \\times 20\\text{ k}\\Omega = 2000\\text{ k}\\Omega = 2\\text{ M}\\Omega$。",
          "keyFormula": "$R_i = R,\\quad A_{uf} = -\\frac{R_f}{R}$"
      },
      {
          "id": "c6-q17",
          "chapter": 6,
          "sourceId": "c6-p6-3",
          "sourceLabel": "习题 6.3 · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 2,
          "stem": "在习题 6.3 设计 $R_i = 20\\text{ k}\\Omega$、比例系数 $-100$ 的反相比例电路时，工程上往往不直接采用 $2\\text{ M}\\Omega$ 单电阻而改用 T 型反馈网络，主要原因是：",
          "images": [],
          "imageCaption": "",
          "options": [
              "T 型反馈网络可以把反相放大改为同相放大",
              "单电阻反馈电路的输入电阻无法做到 $20\\text{ k}\\Omega$",
              "避免使用兆欧级超大阻值电阻带来的精度差、热噪声大、分布电容及偏置电流影响",
              "T 型反馈网络可以突破集成运放 $\\pm U_{OM}$ 的限幅限制"
          ],
          "answer": 2,
          "explanation": "兆欧级电阻精度低、温漂和热噪声大，且运放微小的输入偏置电流在超大电阻上也会产生显著的失调误差。采用 T 型反馈网络可以用几十到几百千欧的常规电阻等效出 $2\\text{ M}\\Omega$ 的反馈电阻。",
          "keyFormula": "$R_f^{\\text{eq}} = R_2 + R_3 + \\frac{R_2 R_3}{R_4}$"
      },
      {
          "id": "c6-q18",
          "chapter": 6,
          "sourceId": "c6-p6-3",
          "sourceLabel": "习题 6.3 · 大题改填空",
          "isHomeworkCore": true,
          "variantTag": "大题改填空",
          "type": "fill",
          "difficulty": 2,
          "stem": "采用 T 型反馈网络设计习题 6.3 的反相比例运算电路（$R_i = 20\\text{ k}\\Omega$，比例系数 $-100$）：取输入电阻 $R_1 = 20\\text{ k}\\Omega$，T 型网络两臂电阻 $R_2 = R_3 = 200\\text{ k}\\Omega$，则 T 型网络中间接地电阻 $R_4$ 应取 ______ $\\text{k}\\Omega$。",
          "images": [],
          "imageCaption": "",
          "answer": {
              "display": "25 kΩ",
              "unit": "kΩ",
              "numValue": 25,
              "tolerance": 0.2,
              "aliases": [
                  "25",
                  "25k",
                  "25kohm",
                  "25kΩ"
              ]
          },
          "explanation": "要求等效反馈电阻 $R_f^{\\text{eq}} = 100 R_1 = 2000\\text{ k}\\Omega$。代入 T 型网络等效公式：$R_2 + R_3 + \\frac{R_2 R_3}{R_4} = 200 + 200 + \\frac{200\\times 200}{R_4} = 2000\\text{ k}\\Omega$，解得 $\\frac{40000}{R_4} = 1600 \\Rightarrow R_4 = 25\\text{ k}\\Omega$。",
          "keyFormula": "$R_f^{\\text{eq}} = R_2 + R_3 + \\frac{R_2 R_3}{R_4} = |A_{uf}| R_1$"
      },
      {
          "id": "c6-q19",
          "chapter": 6,
          "sourceId": "c6-p6-3",
          "sourceLabel": "习题 6.3 · 参数变式",
          "isHomeworkCore": true,
          "variantTag": "参数变式",
          "type": "fill",
          "difficulty": 2,
          "stem": "某 T 型反馈网络反相比例运算电路中，输入电阻 $R_1 = 10\\text{ k}\\Omega$，T 型反馈两水平臂 $R_2 = R_3 = 100\\text{ k}\\Omega$，中间接地电阻 $R_4 = 10\\text{ k}\\Omega$，则该电路的闭环电压放大倍数 $A_{uf} =$ ______ 。",
          "images": [],
          "imageCaption": "",
          "answer": {
              "display": "-120",
              "unit": "",
              "numValue": -120,
              "tolerance": 0.5,
              "aliases": [
                  "-120"
              ]
          },
          "explanation": "等效反馈电阻 $R_f^{\\text{eq}} = R_2 + R_3 + \\frac{R_2 R_3}{R_4} = 100 + 100 + \\frac{100\\times 100}{10} = 1200\\text{ k}\\Omega$，因此 $A_{uf} = -\\frac{R_f^{\\text{eq}}}{R_1} = -\\frac{1200}{10} = -120$。",
          "keyFormula": "$A_{uf} = -\\frac{R_2 + R_3 + R_2 R_3/R_4}{R_1}$"
      },
      {
          "id": "c6-q20",
          "chapter": 6,
          "sourceId": "c6-p6-3",
          "sourceLabel": "习题 6.3 · 概念辨析",
          "isHomeworkCore": true,
          "variantTag": "概念辨析",
          "type": "judge",
          "difficulty": 1,
          "stem": "将反相比例运算电路的单只反馈电阻替换为 T 型反馈网络后，只要运放工作在线性区，电路的反相输入端依然保持“虚地”，因此输入电阻仍等于输入串联电阻 $R_1$。",
          "images": [],
          "imageCaption": "",
          "answer": true,
          "explanation": "正确。T 型网络引入的仍是电压并联负反馈，运放反相输入端电位 $u_- = u_+ = 0$（虚地），输入电流 $i_I = u_I / R_1$，故输入电阻 $R_i = u_I / i_I = R_1$ 不受 T 型网络参数影响。",
          "keyFormula": "$R_i = R_1$"
      },
      {
          "id": "c6-q21",
          "chapter": 6,
          "sourceId": "c6-p6-3",
          "sourceLabel": "习题 6.3 · 多选综合",
          "isHomeworkCore": true,
          "variantTag": "多选综合",
          "type": "multi",
          "difficulty": 2,
          "stem": "关于采用 T 型反馈网络的高增益反相比例运算电路，下列结论正确的有：",
          "images": [],
          "imageCaption": "",
          "options": [
              "可用较小阻值电阻获得很大的等效反馈电阻 $R_f^{\\text{eq}} = R_2 + R_3 + \\frac{R_2 R_3}{R_4}$",
              "减小 T 型网络接地电阻 $R_4$，可以使闭环电压放大倍数 $|A_{uf}|$ 增大",
              "增大 T 型网络接地电阻 $R_4$，可以使闭环电压放大倍数 $|A_{uf}|$ 增大",
              "其同相端平衡电阻仍按输入端与反相端对地直流电阻对称的原则选取：$R' = R_1 \\parallel [R_2 + (R_3 \\parallel R_4)]$"
          ],
          "answer": [
              0,
              1,
              3
          ],
          "explanation": "由 $R_f^{\\text{eq}} = R_2 + R_3 + \\frac{R_2 R_3}{R_4}$ 可知，$R_4$ 越小，分流越强，输出需更大电压才能产生相同反馈电流，故 $|A_{uf}|$ 越大（B对C错）。从反相端看入反馈网络（令输出接地）的直流电阻为 $R_2 + (R_3\\parallel R_4)$，与 $R_1$ 并联即得平衡电阻（D对）。",
          "keyFormula": "$R_f^{\\text{eq}} = R_2 + R_3 + \\frac{R_2 R_3}{R_4}$"
      },
      {
          "id": "c6-q22",
          "chapter": 6,
          "sourceId": "c6-p6-6",
          "sourceLabel": "习题 6.6(a) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 2,
          "stem": "图 P6.6(a) 所示加减运算电路中，$R_1 = R_2 = 50\\text{ k}\\Omega$，$R_3 = 20\\text{ k}\\Omega$，$R_f = 100\\text{ k}\\Omega$，则输出电压 $u_O$ 与输入电压的运算关系为：",
          "images": [
              "assets/circuits/p6_6a.png"
          ],
          "imageCaption": "图 P6.6(a)",
          "options": [
              "$u_O = 5u_{I3} - u_{I1} - u_{I2}$",
              "$u_O = 4u_{I3} - 2u_{I1} - 2u_{I2}$",
              "$u_O = 3u_{I3} - 2u_{I1} - 2u_{I2}$",
              "$u_O = 5u_{I3} - 2u_{I1} - 2u_{I2}$"
          ],
          "answer": 3,
          "explanation": "因虚断 $i_+ = 0$，故 $u_+ = u_{I3}$。由叠加原理或节点方程：$u_O = \\left(1 + \\frac{R_f}{R_1 \\parallel R_2}\\right)u_{I3} - \\frac{R_f}{R_1}u_{I1} - \\frac{R_f}{R_2}u_{I2} = \\left(1 + \\frac{100}{25}\\right)u_{I3} - 2u_{I1} - 2u_{I2} = 5u_{I3} - 2u_{I1} - 2u_{I2}$。",
          "keyFormula": "$u_O = 5u_{I3} - 2u_{I1} - 2u_{I2}$"
      },
      {
          "id": "c6-q23",
          "chapter": 6,
          "sourceId": "c6-p6-6",
          "sourceLabel": "习题 6.6(a) · 大题改填空",
          "isHomeworkCore": true,
          "variantTag": "大题改填空",
          "type": "fill",
          "difficulty": 2,
          "stem": "在图 P6.6(a) 所示电路中，若输入直流电压 $u_{I1} = 1\\text{ V}$，$u_{I2} = 0.5\\text{ V}$，$u_{I3} = 2\\text{ V}$（运放未饱和），则输出电压 $u_O =$ ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p6_6a.png"
          ],
          "imageCaption": "图 P6.6(a)",
          "answer": {
              "display": "7 V",
              "unit": "V",
              "numValue": 7,
              "tolerance": 0.05,
              "aliases": [
                  "7",
                  "+7",
                  "7V"
              ]
          },
          "explanation": "由 $u_O = 5u_{I3} - 2u_{I1} - 2u_{I2}$，代入得 $u_O = 5\\times 2 - 2\\times 1 - 2\\times 0.5 = 10 - 2 - 1 = 7\\text{ V}$。",
          "keyFormula": "$u_O = 5u_{I3} - 2u_{I1} - 2u_{I2}$"
      },
      {
          "id": "c6-q24",
          "chapter": 6,
          "sourceId": "c6-p6-6",
          "sourceLabel": "习题 6.6(b) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 2,
          "stem": "图 P6.6(b) 所示加减运算电路中，$R_1 = 10\\text{ k}\\Omega$，$R_2 = 10\\text{ k}\\Omega$，$R_3 = 100\\text{ k}\\Omega$，$R_f = 100\\text{ k}\\Omega$，则输出电压 $u_O$ 的表达式为：",
          "images": [
              "assets/circuits/p6_6b.png"
          ],
          "imageCaption": "图 P6.6(b)",
          "options": [
              "$u_O = 10u_{I2} + u_{I3} - 10u_{I1}$",
              "$u_O = u_{I2} + 10u_{I3} - 10u_{I1}$",
              "$u_O = 11u_{I2} + u_{I3} - 10u_{I1}$",
              "$u_O = 10u_{I2} + 10u_{I3} - 10u_{I1}$"
          ],
          "answer": 0,
          "explanation": "先求同相端电位：$u_+ = \\frac{R_3}{R_2+R_3}u_{I2} + \\frac{R_2}{R_2+R_3}u_{I3} = \\frac{10}{11}u_{I2} + \\frac{1}{11}u_{I3}$。再由 $u_O = \\left(1+\\frac{R_f}{R_1}\\right)u_+ - \\frac{R_f}{R_1}u_{I1} = 11u_+ - 10u_{I1} = 10u_{I2} + u_{I3} - 10u_{I1}$。",
          "keyFormula": "$u_O = 10u_{I2} + u_{I3} - 10u_{I1}$"
      },
      {
          "id": "c6-q25",
          "chapter": 6,
          "sourceId": "c6-p6-6",
          "sourceLabel": "习题 6.6(b) · 大题改填空",
          "isHomeworkCore": true,
          "variantTag": "大题改填空",
          "type": "fill",
          "difficulty": 2,
          "stem": "在图 P6.6(b) 所示电路中，若输入 $u_{I1} = 0.5\\text{ V}$，$u_{I2} = 0.8\\text{ V}$，$u_{I3} = 2\\text{ V}$，则输出电压 $u_O =$ ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p6_6b.png"
          ],
          "imageCaption": "图 P6.6(b)",
          "answer": {
              "display": "5 V",
              "unit": "V",
              "numValue": 5,
              "tolerance": 0.05,
              "aliases": [
                  "5",
                  "+5",
                  "5V"
              ]
          },
          "explanation": "代入运算关系 $u_O = 10u_{I2} + u_{I3} - 10u_{I1} = 10\\times 0.8 + 2 - 10\\times 0.5 = 8 + 2 - 5 = 5\\text{ V}$。",
          "keyFormula": "$u_O = 10u_{I2} + u_{I3} - 10u_{I1}$"
      },
      {
          "id": "c6-q26",
          "chapter": 6,
          "sourceId": "c6-p6-6",
          "sourceLabel": "习题 6.6(c) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 1,
          "stem": "图 P6.6(c) 所示对称减法运算电路中，$R_1 = 25\\text{ k}\\Omega$，$R_f = 200\\text{ k}\\Omega$，则输出电压 $u_O$ 为：",
          "images": [
              "assets/circuits/p6_6c.png"
          ],
          "imageCaption": "图 P6.6(c)",
          "options": [
              "$u_O = 8(u_{I1} - u_{I2})$",
              "$u_O = 8(u_{I2} - u_{I1})$",
              "$u_O = 9u_{I2} - 8u_{I1}$",
              "$u_O = 9(u_{I2} - u_{I1})$"
          ],
          "answer": 1,
          "explanation": "对称减法电路满足 $u_+ = \\frac{R_f}{R_1+R_f}u_{I2} = \\frac{200}{225}u_{I2} = \\frac{8}{9}u_{I2}$，故 $u_O = \\left(1+\\frac{200}{25}\\right)u_+ - \\frac{200}{25}u_{I1} = 9\\times\\frac{8}{9}u_{I2} - 8u_{I1} = 8(u_{I2} - u_{I1})$。",
          "keyFormula": "$u_O = \\frac{R_f}{R_1}(u_{I2} - u_{I1}) = 8(u_{I2} - u_{I1})$"
      },
      {
          "id": "c6-q27",
          "chapter": 6,
          "sourceId": "c6-p6-6",
          "sourceLabel": "习题 6.6(c) · 参数变式",
          "isHomeworkCore": true,
          "variantTag": "参数变式",
          "type": "fill",
          "difficulty": 2,
          "stem": "在图 P6.6(c) 所示减法电路中，当 $u_{I1} = 1.2\\text{ V}$、$u_{I2} = 1.8\\text{ V}$ 时，集成运放的共模输入电压（即同相端电位 $u_+$）为 ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p6_6c.png"
          ],
          "imageCaption": "图 P6.6(c)",
          "answer": {
              "display": "1.6 V",
              "unit": "V",
              "numValue": 1.6,
              "tolerance": 0.02,
              "aliases": [
                  "1.6",
                  "1.6V"
              ]
          },
          "explanation": "运放线性工作时 $u_- \\approx u_+$，故共模输入电压 $u_{Ic} \\approx u_+ = \\frac{R_f}{R_1+R_f}u_{I2} = \\frac{200}{25+200}\\times 1.8 = \\frac{8}{9}\\times 1.8 = 1.6\\text{ V}$（对应习题 6.7 的共模输入考点）。",
          "keyFormula": "$u_{Ic} \\approx u_+ = \\frac{R_f}{R_1+R_f} u_{I2}$"
      },
      {
          "id": "c6-q28",
          "chapter": 6,
          "sourceId": "c6-p6-6",
          "sourceLabel": "习题 6.6(d) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 2,
          "stem": "图 P6.6(d) 所示四输入加减运算电路中，$R_1 = R_2 = 10\\text{ k}\\Omega$，$R_3 = 5\\text{ k}\\Omega$，$R_4 = R_f = 200\\text{ k}\\Omega$，则输出电压 $u_O$ 的表达式为：",
          "images": [
              "assets/circuits/p6_6d.png"
          ],
          "imageCaption": "图 P6.6(d)",
          "options": [
              "$u_O = 40u_{I3} + 2u_{I4} - 20u_{I1} - 20u_{I2}$",
              "$u_O = 20u_{I3} + u_{I4} - 20u_{I1} - 20u_{I2}$",
              "$u_O = 40u_{I3} + u_{I4} - 20u_{I1} - 20u_{I2}$",
              "$u_O = 41u_{I3} + u_{I4} - 20u_{I1} - 20u_{I2}$"
          ],
          "answer": 2,
          "explanation": "同相端电位 $u_+ = \\frac{200}{5+200}u_{I3} + \\frac{5}{5+200}u_{I4} = \\frac{40}{41}u_{I3} + \\frac{1}{41}u_{I4}$。同相增益 $1 + \\frac{R_f}{R_1 \\parallel R_2} = 1 + \\frac{200}{5} = 41$，恰好消去分母 $41$！故 $u_O = 41u_+ - 20u_{I1} - 20u_{I2} = 40u_{I3} + u_{I4} - 20u_{I1} - 20u_{I2}$。",
          "keyFormula": "$u_O = 40u_{I3} + u_{I4} - 20u_{I1} - 20u_{I2}$"
      },
      {
          "id": "c6-q29",
          "chapter": 6,
          "sourceId": "c6-p6-6",
          "sourceLabel": "习题 6.6(d) · 大题改填空",
          "isHomeworkCore": true,
          "variantTag": "大题改填空",
          "type": "fill",
          "difficulty": 2,
          "stem": "在图 P6.6(d) 电路中，若 $u_{I1} = 0.1\\text{ V}$，$u_{I2} = 0.2\\text{ V}$，$u_{I3} = 0.3\\text{ V}$，$u_{I4} = 1\\text{ V}$，则输出电压 $u_O =$ ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p6_6d.png"
          ],
          "imageCaption": "图 P6.6(d)",
          "answer": {
              "display": "7 V",
              "unit": "V",
              "numValue": 7,
              "tolerance": 0.05,
              "aliases": [
                  "7",
                  "+7",
                  "7V"
              ]
          },
          "explanation": "代入 $u_O = 40u_{I3} + u_{I4} - 20u_{I1} - 20u_{I2} = 40\\times 0.3 + 1 - 20\\times 0.1 - 20\\times 0.2 = 12 + 1 - 2 - 4 = 7\\text{ V}$。",
          "keyFormula": "$u_O = 40u_{I3} + u_{I4} - 20u_{I1} - 20u_{I2}$"
      },
      {
          "id": "c6-q30",
          "chapter": 6,
          "sourceId": "c6-p6-6",
          "sourceLabel": "习题 6.6(c) · 故障诊断",
          "isHomeworkCore": true,
          "variantTag": "故障诊断",
          "type": "single",
          "difficulty": 3,
          "stem": "在图 P6.6(c) 减法电路中，若连接在同相输入端与地之间的电阻 $R_f\\ (200\\text{ k}\\Omega)$ 意外开路，则输出电压 $u_O$ 与输入电压的关系将变为：",
          "images": [
              "assets/circuits/p6_6c.png"
          ],
          "imageCaption": "图 P6.6(c)",
          "options": [
              "$u_O = +U_{OM}$ 饱和",
              "$u_O = -8u_{I1}$",
              "$u_O = 8(u_{I2} - u_{I1})$ 不变",
              "$u_O = 9u_{I2} - 8u_{I1}$"
          ],
          "answer": 3,
          "explanation": "同相端接地电阻开路后，因虚断 $u_{I2}$ 经 $25\\text{ k}\\Omega$ 电阻无压降直达同相端，即 $u_+ = u_{I2}$。由此 $u_O = \\left(1+\\frac{200}{25}\\right)u_{I2} - \\frac{200}{25}u_{I1} = 9u_{I2} - 8u_{I1}$，失去对称减法与抑制共模信号的能力。",
          "keyFormula": "$u_+ = u_{I2} \\Rightarrow u_O = 9u_{I2} - 8u_{I1}$"
      },
      {
          "id": "c6-q31",
          "chapter": 6,
          "sourceId": "c6-p6-6",
          "sourceLabel": "习题 6.6 · 多选综合",
          "isHomeworkCore": true,
          "variantTag": "多选综合",
          "type": "multi",
          "difficulty": 3,
          "stem": "综合分析图 P6.6(a)~(d) 四个单运放加减运算电路，下列结论中正确的有：",
          "images": [
              "assets/circuits/p6_6.png"
          ],
          "imageCaption": "图 P6.6",
          "options": [
              "四个电路中集成运放的共模输入电压均恒为零",
              "当反相端各支路并联电阻与同相端各支路并联电阻相等时，同相与反相通道的所有系数计算都极其简洁（分母自动约去）",
              "图(a)、(b)、(d) 中所有输入电压系数的代数和均为 $1$，而图(c) 因同相端接有接地电阻 $R_f$，使 $u_{I1}, u_{I2}$ 系数代数和为 $0$",
              "四个电路均严格满足同相端与反相端等效直流电阻平衡条件（并联阻值相等）"
          ],
          "answer": [
              1,
              2,
              3
          ],
          "explanation": "逐一验证电阻平衡：(a) $50\\parallel 50\\parallel 100 = 20\\text{ k}\\Omega = R_3$；(b) $10\\parallel 100 = 10\\parallel 100$；(c) $25\\parallel 200 = 25\\parallel 200$；(d) $10\\parallel 10\\parallel 200 = 5\\parallel 200$，B、C、D 全部成立！A 错：四个电路同相端均有输入信号接入，$u_+ \\neq 0$，共模输入电压不为零。",
          "keyFormula": "$R_{(-)\\parallel} = R_{(+)\\parallel}$"
      },
      {
          "id": "c6-q32",
          "chapter": 6,
          "sourceId": "c6-p6-10",
          "sourceLabel": "习题 6.10(a) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 2,
          "stem": "图 P6.10(a) 所示为带 T 型反馈网络的反相求和运算电路，则输出电压 $u_O$ 与输入电压 $u_{I1}, u_{I2}$ 的关系为：",
          "images": [
              "assets/circuits/p6_10a.png"
          ],
          "imageCaption": "图 P6.10(a)",
          "options": [
              "$u_O = -\\left(R_3 + R_4 + \\frac{R_3 R_4}{R_5}\\right)\\left(\\frac{u_{I1}}{R_1} + \\frac{u_{I2}}{R_2}\\right)$",
              "$u_O = -\\left(R_3 + R_4 + \\frac{R_5}{R_3 R_4}\\right)\\left(\\frac{u_{I1}}{R_1} + \\frac{u_{I2}}{R_2}\\right)$",
              "$u_O = -\\left(R_3 + R_4\\right)\\left(\\frac{u_{I1}}{R_1} + \\frac{u_{I2}}{R_2}\\right)$",
              "$u_O = +\\left(R_3 + R_4 + \\frac{R_3 R_4}{R_5}\\right)\\left(\\frac{u_{I1}}{R_1} + \\frac{u_{I2}}{R_2}\\right)$"
          ],
          "answer": 0,
          "explanation": "设 $R_3, R_4, R_5$ 公共节点为 $M$。反相端虚地，流过 $R_3$ 的电流 $i_3 = \\frac{u_{I1}}{R_1} + \\frac{u_{I2}}{R_2}$，故 $u_M = -i_3 R_3$；流过 $R_4$ 的电流 $i_4 = i_3 - \\frac{u_M}{R_5} = i_3\\left(1 + \\frac{R_3}{R_5}\\right)$，因此 $u_O = u_M - i_4 R_4 = -\\left(R_3 + R_4 + \\frac{R_3 R_4}{R_5}\\right)\\left(\\frac{u_{I1}}{R_1} + \\frac{u_{I2}}{R_2}\\right)$。",
          "keyFormula": "$u_O = -\\left(R_3 + R_4 + \\frac{R_3 R_4}{R_5}\\right)\\left(\\frac{u_{I1}}{R_1} + \\frac{u_{I2}}{R_2}\\right)$"
      },
      {
          "id": "c6-q33",
          "chapter": 6,
          "sourceId": "c6-p6-10",
          "sourceLabel": "习题 6.10(a) · 参数变式",
          "isHomeworkCore": true,
          "variantTag": "参数变式",
          "type": "fill",
          "difficulty": 2,
          "stem": "在图 P6.10(a) 电路中，设 $R_1 = R_2 = 10\\text{ k}\\Omega$，$R_3 = R_4 = 50\\text{ k}\\Omega$，$R_5 = 25\\text{ k}\\Omega$，当 $u_{I1} = 0.2\\text{ V}$、$u_{I2} = 0.3\\text{ V}$ 时，输出电压 $u_O =$ ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p6_10a.png"
          ],
          "imageCaption": "图 P6.10(a)",
          "answer": {
              "display": "-10 V",
              "unit": "V",
              "numValue": -10,
              "tolerance": 0.1,
              "aliases": [
                  "-10",
                  "-10V"
              ]
          },
          "explanation": "等效反馈电阻 $R_f^{\\text{eq}} = 50 + 50 + \\frac{50\\times 50}{25} = 200\\text{ k}\\Omega$，故 $u_O = -200\\times\\left(\\frac{0.2}{10} + \\frac{0.3}{10}\\right) = -20\\times 0.5 = -10\\text{ V}$。",
          "keyFormula": "$R_f^{\\text{eq}} = R_3 + R_4 + \\frac{R_3 R_4}{R_5},\\quad u_O = -R_f^{\\text{eq}}\\left(\\frac{u_{I1}}{R_1}+\\frac{u_{I2}}{R_2}\\right)$"
      },
      {
          "id": "c6-q34",
          "chapter": 6,
          "sourceId": "c6-p6-10",
          "sourceLabel": "习题 6.10(b) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 3,
          "stem": "图 P6.10(b) 所示双运放高输入电阻差分放大电路，已知电阻满足比例条件 $R_3 : R_1 = R_4 : R_5$，则输出电压 $u_O$ 与输入电压 $u_I$ 的关系为：",
          "images": [
              "assets/circuits/p6_10b.png"
          ],
          "imageCaption": "图 P6.10(b)",
          "options": [
              "$u_O = +\\left(1 + \\frac{R_5}{R_4}\\right) u_I$",
              "$u_O = -\\left(1 + \\frac{R_5}{R_4}\\right) u_I$",
              "$u_O = -\\frac{R_5}{R_4} u_I$",
              "$u_O = -\\left(1 + \\frac{R_3}{R_1}\\right) u_I$"
          ],
          "answer": 1,
          "explanation": "设 $u_I = u_{I+} - u_{I-}$。由 $A_1$ 得 $u_{O1} = \\left(1 + \\frac{R_3}{R_1}\\right)u_{I+}$；由 $A_2$ 得 $u_O = \\left(1 + \\frac{R_5}{R_4}\\right)u_{I-} - \\frac{R_5}{R_4}u_{O1} = \\left(1 + \\frac{R_5}{R_4}\\right)u_{I-} - \\frac{R_5}{R_4}\\left(1 + \\frac{R_3}{R_1}\\right)u_{I+}$。因 $\\frac{R_3}{R_1} = \\frac{R_4}{R_5} \\Rightarrow \\frac{R_5}{R_4}\\frac{R_3}{R_1} = 1$，故 $u_{I+}$ 系数亦化为 $-\\left(1+\\frac{R_5}{R_4}\\right)$，从而 $u_O = -\\left(1 + \\frac{R_5}{R_4}\\right)(u_{I+} - u_{I-}) = -\\left(1 + \\frac{R_5}{R_4}\\right)u_I = -\\left(1 + \\frac{R_1}{R_3}\\right)u_I$！",
          "keyFormula": "$u_O = -\\left(1 + \\frac{R_5}{R_4}\\right)u_I = -\\left(1 + \\frac{R_1}{R_3}\\right)u_I$"
      },
      {
          "id": "c6-q35",
          "chapter": 6,
          "sourceId": "c6-p6-10",
          "sourceLabel": "习题 6.10(b) · 参数变式",
          "isHomeworkCore": true,
          "variantTag": "参数变式",
          "type": "fill",
          "difficulty": 2,
          "stem": "在图 P6.10(b) 电路中，取 $R_1 = 40\\text{ k}\\Omega$，$R_3 = 10\\text{ k}\\Omega$，$R_4 = 10\\text{ k}\\Omega$，$R_5 = 40\\text{ k}\\Omega$（满足 $R_3:R_1 = R_4:R_5$）。当输入 $u_I = +1.2\\text{ V}$ 时，输出电压 $u_O =$ ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p6_10b.png"
          ],
          "imageCaption": "图 P6.10(b)",
          "answer": {
              "display": "-6 V",
              "unit": "V",
              "numValue": -6,
              "tolerance": 0.05,
              "aliases": [
                  "-6",
                  "-6V"
              ]
          },
          "explanation": "满足 $R_3/R_1 = R_4/R_5 = 1/4$，则 $u_O = -\\left(1 + \\frac{R_5}{R_4}\\right)u_I = -\\left(1 + \\frac{40}{10}\\right)\\times 1.2 = -5\\times 1.2 = -6\\text{ V}$。",
          "keyFormula": "$u_O = -\\left(1 + \\frac{R_5}{R_4}\\right) u_I$"
      },
      {
          "id": "c6-q36",
          "chapter": 6,
          "sourceId": "c6-p6-10",
          "sourceLabel": "习题 6.10(b) · 概念辨析",
          "isHomeworkCore": true,
          "variantTag": "概念辨析",
          "type": "judge",
          "difficulty": 2,
          "stem": "图 P6.10(b) 所示电路中，输入信号 $u_I$ 的两端经平衡电阻 $R_2, R_6$ 分别接入 $A_1$、$A_2$ 的同相输入端，因此具有极高的输入电阻，且条件 $R_3:R_1 = R_4:R_5$ 用于保证共模信号被完全抵消。",
          "images": [
              "assets/circuits/p6_10b.png"
          ],
          "imageCaption": "图 P6.10(b)",
          "answer": true,
          "explanation": "正确。两输入端经平衡电阻 $R_2, R_6$ 分别接入同相输入端（电压串联负反馈，因虚断无电流故不产生压降），输入电阻趋近无穷大；当且仅当 $R_3/R_1 = R_4/R_5$ 时，$u_{I+}$ 与 $u_{I-}$ 系数大小相等、符号相反，令 $u_{I+}=u_{I-}=u_{Ic}$ 时 $u_O=0$，实现共模完全抑制。",
          "keyFormula": "$R_3 : R_1 = R_4 : R_5 \\Rightarrow A_c = 0$"
      },
      {
          "id": "c6-q37",
          "chapter": 6,
          "sourceId": "c6-p6-10",
          "sourceLabel": "习题 6.10(c) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 2,
          "stem": "图 P6.10(c) 所示电路中，$R_1 = 33\\text{ k}\\Omega$，$R_2 = 330\\text{ k}\\Omega$，$R_3 = 11\\text{ k}\\Omega$，$R_4 = 330\\text{ k}\\Omega$，则输出电压 $u_O$ 与 $u_{I1}, u_{I2}, u_{I3}$ 的运算关系为：",
          "images": [
              "assets/circuits/p6_10c.png"
          ],
          "imageCaption": "图 P6.10(c)",
          "options": [
              "$u_O = 31(u_{I1} + u_{I2} + u_{I3})$",
              "$u_O = 30(u_{I1} + u_{I2} + u_{I3})$",
              "$u_O = 10(u_{I1} + u_{I2} + u_{I3})$",
              "$u_O = -10(u_{I1} + u_{I2} + u_{I3})$"
          ],
          "answer": 2,
          "explanation": "$A_1, A_2, A_3$ 为电压跟随器，输出分别为 $u_{I1}, u_{I2}, u_{I3}$。对 $A_4$ 同相输入端列 KCL：$\\frac{u_{I1}-u_+}{33} + \\frac{u_{I2}-u_+}{33} + \\frac{u_{I3}-u_+}{33} = \\frac{u_+}{330}$，两边同乘 $330$ 得 $10(u_{I1}+u_{I2}+u_{I3}) = 31u_+$，即 $u_+ = \\frac{10}{31}(u_{I1}+u_{I2}+u_{I3})$。又 $A_4$ 同相增益 $1 + \\frac{330}{11} = 31$，相乘恰好约去 $31$，得 $u_O = 10(u_{I1} + u_{I2} + u_{I3})$！",
          "keyFormula": "$u_O = \\left(1+\\frac{330}{11}\\right)\\cdot\\frac{10}{31}(u_{I1}+u_{I2}+u_{I3}) = 10(u_{I1}+u_{I2}+u_{I3})$"
      },
      {
          "id": "c6-q38",
          "chapter": 6,
          "sourceId": "c6-p6-10",
          "sourceLabel": "习题 6.10(c) · 大题改填空",
          "isHomeworkCore": true,
          "variantTag": "大题改填空",
          "type": "fill",
          "difficulty": 1,
          "stem": "在图 P6.10(c) 电路中，若三路输入分别为 $u_{I1} = 0.1\\text{ V}$、$u_{I2} = 0.2\\text{ V}$、$u_{I3} = 0.3\\text{ V}$，则输出电压 $u_O =$ ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p6_10c.png"
          ],
          "imageCaption": "图 P6.10(c)",
          "answer": {
              "display": "6 V",
              "unit": "V",
              "numValue": 6,
              "tolerance": 0.05,
              "aliases": [
                  "6",
                  "+6",
                  "6V"
              ]
          },
          "explanation": "代入 $u_O = 10(u_{I1} + u_{I2} + u_{I3}) = 10 \\times (0.1 + 0.2 + 0.3) = 6\\text{ V}$。",
          "keyFormula": "$u_O = 10(u_{I1} + u_{I2} + u_{I3})$"
      },
      {
          "id": "c6-q39",
          "chapter": 6,
          "sourceId": "c6-p6-10",
          "sourceLabel": "习题 6.10(c) · 概念辨析",
          "isHomeworkCore": true,
          "variantTag": "概念辨析",
          "type": "single",
          "difficulty": 1,
          "stem": "在图 P6.10(c) 电路中，前级设置三个电压跟随器 $A_1, A_2, A_3$ 的核心作用是什么？",
          "images": [
              "assets/circuits/p6_10c.png"
          ],
          "imageCaption": "图 P6.10(c)",
          "options": [
              "对三路输入信号各进行 $10$ 倍电压放大",
              "对输入信号进行低通滤波以滤除高频干扰",
              "把同相输入信号转换为反相信号",
              "提高各路输入电阻并隔离各路信号源，消除信号源内阻和支路间的相互影响"
          ],
          "answer": 3,
          "explanation": "电压跟随器增益为 $1$，输入电阻极高、输出电阻极低，用作缓冲隔离级可防止同相求和网络在各路信号源之间形成分流串扰，同时消除信号源内阻造成的比例误差。",
          "keyFormula": "$A_{u1} = A_{u2} = A_{u3} = 1,\\quad R_i \\to \\infty,\\ R_o \\to 0$"
      },
      {
          "id": "c6-q40",
          "chapter": 6,
          "sourceId": "c6-p6-10",
          "sourceLabel": "习题 6.10(c) · 故障诊断",
          "isHomeworkCore": true,
          "variantTag": "故障诊断",
          "type": "single",
          "difficulty": 3,
          "stem": "若图 P6.10(c) 中电阻 $R_2\\ (330\\text{ k}\\Omega)$ 意外开路，则电路的输出电压表达式将变为：",
          "images": [
              "assets/circuits/p6_10c.png"
          ],
          "imageCaption": "图 P6.10(c)",
          "options": [
              "$u_O = \\frac{31}{3}(u_{I1} + u_{I2} + u_{I3})$",
              "$u_O = 31(u_{I1} + u_{I2} + u_{I3})$",
              "$u_O = 0$",
              "$u_O = 10(u_{I1} + u_{I2} + u_{I3})$ 不变"
          ],
          "answer": 0,
          "explanation": "$R_2$ 开路后，$A_4$ 同相端为三只相等的 $R_1$ 均压，$u_+ = \\frac{1}{3}(u_{I1} + u_{I2} + u_{I3})$，再乘以 $A_4$ 同相增益 $1 + \\frac{330}{11} = 31$，得 $u_O = \\frac{31}{3}(u_{I1} + u_{I2} + u_{I3}) \\approx 10.33(u_{I1} + u_{I2} + u_{I3})$。可见 $R_2$ 原本的作用正是微调分压并使输入端直流电阻精确平衡！",
          "keyFormula": "$u_O = 31 \\times \\frac{1}{3}(u_{I1}+u_{I2}+u_{I3}) = \\frac{31}{3}(u_{I1}+u_{I2}+u_{I3})$"
      },
      {
          "id": "c6-q41",
          "chapter": 6,
          "sourceId": "c6-p6-11",
          "sourceLabel": "习题 6.11 · 大题改填空",
          "isHomeworkCore": true,
          "variantTag": "大题改填空",
          "type": "fill",
          "difficulty": 1,
          "stem": "图 P6.11(a) 所示反相积分运算电路中，$R = 100\\text{ k}\\Omega$，$C = 0.1\\ \\mu\\text{F}$，则该积分电路的时间常数 $\\tau = RC =$ ______ $\\text{ms}$。",
          "images": [
              "assets/circuits/p6_11.png"
          ],
          "imageCaption": "图 P6.11",
          "answer": {
              "display": "10 ms",
              "unit": "ms",
              "numValue": 10,
              "tolerance": 0.1,
              "aliases": [
                  "10",
                  "10ms"
              ]
          },
          "explanation": "$\\tau = RC = 100\\times 10^3\\ \\Omega \\times 0.1\\times 10^{-6}\\text{ F} = 10^{-2}\\text{ s} = 10\\text{ ms}$。",
          "keyFormula": "$\\tau = RC$"
      },
      {
          "id": "c6-q42",
          "chapter": 6,
          "sourceId": "c6-p6-11",
          "sourceLabel": "习题 6.11 · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 2,
          "stem": "在图 P6.11 所示反相积分电路中，已知 $t = 0$ 时 $u_O(0) = 0$，输入如图 P6.11(b) 所示方波（$0\\sim 5\\text{ ms}$ 内 $u_I = +5\\text{ V}$）。则在 $0\\sim 5\\text{ ms}$ 期间，输出电压 $u_O(t)$ 的变化规律及 $t = 5\\text{ ms}$ 时的值为：",
          "images": [
              "assets/circuits/p6_11.png"
          ],
          "imageCaption": "图 P6.11",
          "options": [
              "从 $0\\text{ V}$ 线性上升，斜率 $+0.5\\text{ V/ms}$，$t = 5\\text{ ms}$ 时达到 $+2.5\\text{ V}$",
              "从 $0\\text{ V}$ 线性下降，斜率 $-0.5\\text{ V/ms}$，$t = 5\\text{ ms}$ 时达到 $-2.5\\text{ V}$",
              "从 $0\\text{ V}$ 线性下降，斜率 $-1\\text{ V/ms}$，$t = 5\\text{ ms}$ 时达到 $-5\\text{ V}$",
              "按指数规律衰减到 $-5\\text{ V}$"
          ],
          "answer": 1,
          "explanation": "反相积分公式 $u_O(t) = u_O(0) - \\frac{1}{RC}\\int_0^t u_I\\,\\mathrm{d}t$。当 $u_I = +5\\text{ V}$、$RC = 10\\text{ ms}$ 时，斜率 $\\frac{\\mathrm{d}u_O}{\\mathrm{d}t} = -\\frac{5\\text{ V}}{10\\text{ ms}} = -0.5\\text{ V/ms}$，故 $t = 5\\text{ ms}$ 时 $u_O(5) = -0.5\\times 5 = -2.5\\text{ V}$。",
          "keyFormula": "$u_O(t) = -\\frac{1}{RC}\\int_0^t u_I\\,\\mathrm{d}t = -0.5t\\text{ (V/ms)}$"
      },
      {
          "id": "c6-q43",
          "chapter": 6,
          "sourceId": "c6-p6-11",
          "sourceLabel": "习题 6.11 · 大题改填空",
          "isHomeworkCore": true,
          "variantTag": "大题改填空",
          "type": "fill",
          "difficulty": 2,
          "stem": "接上题，在图 P6.11 中（$t=0$ 时 $u_O=0$，$5\\sim 15\\text{ ms}$ 内 $u_I = -5\\text{ V}$），在 $t = 15\\text{ ms}$ 时刻输出电压 $u_O =$ ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p6_11.png"
          ],
          "imageCaption": "图 P6.11",
          "answer": {
              "display": "2.5 V",
              "unit": "V",
              "numValue": 2.5,
              "tolerance": 0.05,
              "aliases": [
                  "2.5",
                  "+2.5",
                  "2.5V",
                  "+2.5V"
              ]
          },
          "explanation": "$t = 5\\text{ ms}$ 时 $u_O = -2.5\\text{ V}$。在 $5\\sim 15\\text{ ms}$ 内 $u_I = -5\\text{ V}$，积分斜率变为 $-\\frac{-5}{10} = +0.5\\text{ V/ms}$，历经 $10\\text{ ms}$ 上升 $0.5\\times 10 = +5\\text{ V}$，故 $u_O(15) = -2.5 + 5 = +2.5\\text{ V}$。",
          "keyFormula": "$u_O(t_2) = u_O(t_1) - \\frac{1}{RC}\\int_{t_1}^{t_2} u_I\\,\\mathrm{d}t$"
      },
      {
          "id": "c6-q44",
          "chapter": 6,
          "sourceId": "c6-p6-11",
          "sourceLabel": "习题 6.11 · 波形判别",
          "isHomeworkCore": true,
          "variantTag": "波形判别",
          "type": "single",
          "difficulty": 2,
          "stem": "综合图 P6.11(b) 所示整个时间轴，反相积分电路输出 $u_O(t)$ 的稳态波形特征是：",
          "images": [
              "assets/circuits/p6_11.png"
          ],
          "imageCaption": "图 P6.11",
          "options": [
              "周期 $10\\text{ ms}$、幅值 $\\pm 5\\text{ V}$ 的对称三角波",
              "周期 $20\\text{ ms}$、在 $0\\sim -5\\text{ V}$ 之间变化的负向三角波",
              "周期 $20\\text{ ms}$、幅值 $\\pm 2.5\\text{ V}$（峰峰值 $5\\text{ V}$）的对称三角波，在 $t = 10, 20, 30\\text{ ms}$ 处过零",
              "周期 $20\\text{ ms}$、幅值 $\\pm 5\\text{ V}$ 的方波"
          ],
          "answer": 2,
          "explanation": "由于输入方波首个半周期仅持续 $5\\text{ ms}$（四分之一周期），使 $u_O$ 先降到 $-2.5\\text{ V}$；此后每半周期 $10\\text{ ms}$ 内变化 $\\pm 5\\text{ V}$，恰好在 $-2.5\\text{ V}$ 与 $+2.5\\text{ V}$ 之间对称往复，于 $10, 20, 30\\text{ ms}$ 处过零！",
          "keyFormula": "$T = 20\\text{ ms},\\quad U_{Om} = \\pm 2.5\\text{ V}$"
      },
      {
          "id": "c6-q45",
          "chapter": 6,
          "sourceId": "c6-p6-11",
          "sourceLabel": "习题 6.11 · 参数变式",
          "isHomeworkCore": true,
          "variantTag": "参数变式",
          "type": "fill",
          "difficulty": 2,
          "stem": "若将图 P6.11(a) 中的积分电容改为 $C = 0.05\\ \\mu\\text{F}$（$R = 100\\text{ k}\\Omega$ 及输入方波不变，假设运放不饱和且 $u_O(0)=0$），则稳态输出三角波的峰值（幅值）变为 ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p6_11.png"
          ],
          "imageCaption": "图 P6.11",
          "answer": {
              "display": "5 V",
              "unit": "V",
              "numValue": 5,
              "tolerance": 0.05,
              "aliases": [
                  "5",
                  "5V",
                  "±5V"
              ]
          },
          "explanation": "电容减半后时间常数 $\\tau = RC = 5\\text{ ms}$，积分斜率加倍为 $\\pm 1\\text{ V/ms}$。$0\\sim 5\\text{ ms}$ 降到 $-5\\text{ V}$，$5\\sim 15\\text{ ms}$ 上升 $10\\text{ V}$ 到 $+5\\text{ V}$，稳态三角波幅值变为 $5\\text{ V}$。",
          "keyFormula": "$U_{Om} = \\frac{U_{Im}}{RC}\\cdot\\frac{T}{4}$"
      },
      {
          "id": "c6-q46",
          "chapter": 6,
          "sourceId": "c6-p6-11",
          "sourceLabel": "习题 6.11 · 概念辨析",
          "isHomeworkCore": true,
          "variantTag": "概念辨析",
          "type": "single",
          "difficulty": 2,
          "stem": "实际工程中，常在图 P6.11(a) 反相积分电路的电容 $C$ 两端并联一个大阻值电阻 $R_f$，其主要目的是：",
          "images": [
              "assets/circuits/p6_11.png"
          ],
          "imageCaption": "图 P6.11",
          "options": [
              "增大积分速度，使三角波幅值更大",
              "把反相积分改为同相积分",
              "消除高频自激振荡",
              "提供直流负反馈通路，抑制运放失调电压与偏置电流引起的低频漂移和积分饱和"
          ],
          "answer": 3,
          "explanation": "理想积分电路对直流信号而言电容相当于开路，运放处于直流开环状态，任何微小的失调电压/偏置电流都会不断被积分直至输出饱和。并联大电阻 $R_f$ 可限定低频/直流增益 $-R_f/R$，防止积分漂移饱和。",
          "keyFormula": "$A_{u(0)} = -\\frac{R_f}{R}$"
      },
      {
          "id": "c6-q47",
          "chapter": 6,
          "sourceId": "c6-p6-11",
          "sourceLabel": "习题 6.11 · 故障诊断",
          "isHomeworkCore": true,
          "variantTag": "故障诊断",
          "type": "judge",
          "difficulty": 2,
          "stem": "若在图 P6.11(b) 的对称方波上叠加一个 $+0.1\\text{ V}$ 的微小直流偏置电压，则理想反相积分电路经过足够长时间后，输出三角波的中心值会不断向下漂移直至触及负向饱和限幅 $-U_{OM}$。",
          "images": [
              "assets/circuits/p6_11.png"
          ],
          "imageCaption": "图 P6.11",
          "answer": true,
          "explanation": "正确。反相积分电路对恒定正值直流分量 $+0.1\\text{ V}$ 持续积分，每周期额外产生 $-\\frac{0.1}{10\\text{ ms}}\\times 20\\text{ ms} = -0.2\\text{ V}$ 的负向漂移，经过若干周期后必然负向饱和。",
          "keyFormula": "$\\Delta u_{O(\\text{dc})} = -\\frac{U_{\\text{dc}}}{RC}\\,t$"
      },
      {
          "id": "c6-q48",
          "chapter": 6,
          "sourceId": "c6-p6-18",
          "sourceLabel": "习题 6.18(a) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 2,
          "stem": "图 P6.18(a) 中模拟乘法器满足 $u'_O = 0.1 u_X u_Y$ 且 $u_{I3} > 0$，则该电路输出电压 $u_O$ 的表达式为：",
          "images": [
              "assets/circuits/p6_18a.png"
          ],
          "imageCaption": "图 P6.18(a)",
          "options": [
              "$u_O = -\\frac{10 R_3}{u_{I3}}\\left(\\frac{u_{I1}}{R_1} + \\frac{u_{I2}}{R_2}\\right)$",
              "$u_O = -\\frac{0.1 R_3}{u_{I3}}\\left(\\frac{u_{I1}}{R_1} + \\frac{u_{I2}}{R_2}\\right)$",
              "$u_O = -0.1 R_3 u_{I3}\\left(\\frac{u_{I1}}{R_1} + \\frac{u_{I2}}{R_2}\\right)$",
              "$u_O = +\\frac{10 R_3}{u_{I3}}\\left(\\frac{u_{I1}}{R_1} + \\frac{u_{I2}}{R_2}\\right)$"
          ],
          "answer": 0,
          "explanation": "乘法器输出 $u'_O = 0.1 u_{I3} u_O$。运放反相端虚地，节点电流方程为 $\\frac{u_{I1}}{R_1} + \\frac{u_{I2}}{R_2} + \\frac{u'_O}{R_3} = 0$，代入 $u'_O = 0.1 u_{I3} u_O$ 并解出 $u_O$，即得 $u_O = -\\frac{10 R_3}{u_{I3}}\\left(\\frac{u_{I1}}{R_1} + \\frac{u_{I2}}{R_2}\\right)$。",
          "keyFormula": "$u_O = -\\frac{10 R_3}{u_{I3}}\\left(\\frac{u_{I1}}{R_1} + \\frac{u_{I2}}{R_2}\\right)$"
      },
      {
          "id": "c6-q49",
          "chapter": 6,
          "sourceId": "c6-p6-18",
          "sourceLabel": "习题 6.18(a) · 概念辨析",
          "isHomeworkCore": true,
          "variantTag": "概念辨析",
          "type": "single",
          "difficulty": 2,
          "stem": "在图 P6.18(a) 所示模拟乘法器运算电路中，题目特意标明条件 $u_{I3} > 0$，其根本物理原因是：",
          "images": [
              "assets/circuits/p6_18a.png"
          ],
          "imageCaption": "图 P6.18(a)",
          "options": [
              "因为模拟乘法器的 $X$ 输入端不能承受负电压",
              "确保乘法器反馈支路引入的是深度负反馈（若 $u_{I3} < 0$ 则变为正反馈导致运放饱和）",
              "避免输出电压 $u_O$ 出现负值",
              "保证同相端平衡电阻 $R_4$ 上有正向电流"
          ],
          "answer": 1,
          "explanation": "设运放输出 $u_O$ 瞬时升高 $(+)$：当 $u_{I3} > 0$ 时，$u'_O = 0.1 u_{I3} u_O$ 也升高 $(+)$，经 $R_3$ 反馈回反相输入端使 $u_-$ 升高 $(+)$，削弱净输入，构成负反馈；若 $u_{I3} < 0$ 则 $u'_O$ 反向变化成为正反馈，若 $u_{I3} = 0$ 则反馈断开，运放均会饱和。",
          "keyFormula": "$u_{I3} > 0 \\iff \\text{环路为负反馈}$"
      },
      {
          "id": "c6-q50",
          "chapter": 6,
          "sourceId": "c6-p6-18",
          "sourceLabel": "习题 6.18(a) · 参数变式",
          "isHomeworkCore": true,
          "variantTag": "参数变式",
          "type": "fill",
          "difficulty": 2,
          "stem": "在图 P6.18(a) 电路中，设 $R_1 = R_2 = R_3 = 10\\text{ k}\\Omega$，输入直流电压 $u_{I1} = 1\\text{ V}$、$u_{I2} = 2\\text{ V}$、$u_{I3} = 5\\text{ V}$，则输出电压 $u_O =$ ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p6_18a.png"
          ],
          "imageCaption": "图 P6.18(a)",
          "answer": {
              "display": "-6 V",
              "unit": "V",
              "numValue": -6,
              "tolerance": 0.05,
              "aliases": [
                  "-6",
                  "-6V"
              ]
          },
          "explanation": "代入 $u_O = -\\frac{10 R_3}{u_{I3}}\\left(\\frac{u_{I1}}{R_1} + \\frac{u_{I2}}{R_2}\\right) = -\\frac{10\\times 10}{5}\\left(\\frac{1}{10} + \\frac{2}{10}\\right) = -20 \\times 0.3 = -6\\text{ V}$。",
          "keyFormula": "$u_O = -\\frac{10R_3}{u_{I3}}\\left(\\frac{u_{I1}}{R_1} + \\frac{u_{I2}}{R_2}\\right)$"
      },
      {
          "id": "c6-q51",
          "chapter": 6,
          "sourceId": "c6-p6-18",
          "sourceLabel": "习题 6.18(b) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 2,
          "stem": "图 P6.18(b) 中两只模拟乘法器乘积系数均为 $k$（输出 $k u_X u_Y$），则输出电压 $u_O$ 与输入电压 $u_I$ 的运算关系为：",
          "images": [
              "assets/circuits/p6_18b.png"
          ],
          "imageCaption": "图 P6.18(b)",
          "options": [
              "$u_O = -R_4\\left(\\frac{k u_I}{R_1} + \\frac{k^2 u_I^2}{R_2} + \\frac{k^3 u_I^3}{R_3}\\right)$",
              "$u_O = -R_4\\left(\\frac{u_I}{R_1} + \\frac{k u_I^2}{R_2} + \\frac{k u_I^3}{R_3}\\right)$",
              "$u_O = -R_4\\left(\\frac{u_I}{R_1} + \\frac{k u_I^2}{R_2} + \\frac{k^2 u_I^3}{R_3}\\right)$",
              "$u_O = +R_4\\left(\\frac{u_I}{R_1} + \\frac{k u_I^2}{R_2} + \\frac{k^2 u_I^3}{R_3}\\right)$"
          ],
          "answer": 2,
          "explanation": "第一级乘法器两输入端均接 $u_I$，输出 $u_{M1} = k u_I^2$；第二级乘法器两输入端分别接 $u_{M1}$ 和 $u_I$，输出 $u_{M2} = k(k u_I^2)u_I = k^2 u_I^3$。三路分别经 $R_1, R_2, R_3$ 接入反相求和电路（反馈电阻 $R_4$），故 $u_O = -R_4\\left(\\frac{u_I}{R_1} + \\frac{k u_I^2}{R_2} + \\frac{k^2 u_I^3}{R_3}\\right)$。注意第三项系数是 $k^2$ 而非 $k$！",
          "keyFormula": "$u_O = -R_4\\left(\\frac{u_I}{R_1} + \\frac{k u_I^2}{R_2} + \\frac{k^2 u_I^3}{R_3}\\right)$"
      },
      {
          "id": "c6-q52",
          "chapter": 6,
          "sourceId": "c6-p6-18",
          "sourceLabel": "习题 6.18(b) · 大题改填空",
          "isHomeworkCore": true,
          "variantTag": "大题改填空",
          "type": "fill",
          "difficulty": 2,
          "stem": "在图 P6.18(b) 电路中，设 $k = 0.1\\text{ V}^{-1}$，$R_1 = R_2 = R_3 = R_4 = 10\\text{ k}\\Omega$，当输入直流电压 $u_I = 5\\text{ V}$ 时，输出电压 $u_O =$ ______ $\\text{V}$。",
          "images": [
              "assets/circuits/p6_18b.png"
          ],
          "imageCaption": "图 P6.18(b)",
          "answer": {
              "display": "-8.75 V",
              "unit": "V",
              "numValue": -8.75,
              "tolerance": 0.05,
              "aliases": [
                  "-8.75",
                  "-8.75V"
              ]
          },
          "explanation": "各支路项分别为：$u_I = 5\\text{ V}$，$k u_I^2 = 0.1\\times 25 = 2.5\\text{ V}$，$k^2 u_I^3 = 0.01\\times 125 = 1.25\\text{ V}$。因 $R_1=R_2=R_3=R_4$，故 $u_O = -(5 + 2.5 + 1.25) = -8.75\\text{ V}$。",
          "keyFormula": "$u_O = -R_4\\left(\\frac{u_I}{R_1} + \\frac{ku_I^2}{R_2} + \\frac{k^2 u_I^3}{R_3}\\right)$"
      },
      {
          "id": "c6-q53",
          "chapter": 6,
          "sourceId": "c6-p6-18",
          "sourceLabel": "习题 6.18 · 概念辨析",
          "isHomeworkCore": true,
          "variantTag": "概念辨析",
          "type": "judge",
          "difficulty": 1,
          "stem": "利用“将某种运算电路置于集成运放负反馈通路中可实现其逆运算”的思想，把模拟乘法器置于运放负反馈回路中可以实现除法运算或开平方运算。",
          "images": [
              "assets/circuits/p6_18a.png"
          ],
          "imageCaption": "图 P6.18(a)",
          "answer": true,
          "explanation": "正确。图 P6.18(a) 即为乘法器放于负反馈环实现除法（除以 $u_{I3}$）；若把乘法器两输入端都接 $u_O$（构成平方反馈），则可实现开平方运算 $u_O \\propto \\sqrt{-u_I}$。",
          "keyFormula": "$\\text{反馈环乘法} \\Rightarrow \\text{除法/开方逆运算}$"
      },
      {
          "id": "c6-q54",
          "chapter": 6,
          "sourceId": "c6-p6-18",
          "sourceLabel": "习题 6.18 · 多选综合",
          "isHomeworkCore": true,
          "variantTag": "多选综合",
          "type": "multi",
          "difficulty": 2,
          "stem": "对比图 P6.18(a) 与 (b) 两个模拟乘法器应用电路，下列说法正确的有：",
          "images": [
              "assets/circuits/p6_18.png"
          ],
          "imageCaption": "图 P6.18",
          "options": [
              "图(a) 实现的是先加权求和、再除以 $u_{I3}$ 的混合运算",
              "图(b) 必须限定 $u_I > 0$ 才能保持运放处于负反馈线性区",
              "图(a) 中若 $u_{I3} = 0$，由于反馈环断路，只要输入不为零，运放便会进入饱和状态",
              "图(b) 实现的是关于输入电压 $u_I$ 的三次多项式函数运算"
          ],
          "answer": [
              0,
              2,
              3
          ],
          "explanation": "A、C、D 正确。B 错误：图(b) 的模拟乘法器位于前向输入通路，运放的负反馈仅由电阻 $R_4$ 构成，无论 $u_I$ 正负，运放始终为深度负反馈线性工作。",
          "keyFormula": "$\\text{前向非线性不影响反馈极性}$"
      },
      {
          "id": "c6-q55",
          "chapter": 6,
          "sourceId": "c6-p6-20",
          "sourceLabel": "习题 6.20(a) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 1,
          "stem": "图 P6.20(a) 所示有源滤波电路属于哪种类型及阶数？",
          "images": [
              "assets/circuits/p6_20a.png"
          ],
          "imageCaption": "图 P6.20(a)",
          "options": [
              "一阶有源低通滤波电路（一阶 LPF）",
              "一阶有源带通滤波电路（一阶 BPF）",
              "二阶有源高通滤波电路（二阶 HPF）",
              "一阶有源高通滤波电路（一阶 HPF）"
          ],
          "answer": 3,
          "explanation": "电路含 $1$ 个储能电容 $C$，构成一阶滤波器。用极限频率法判断：$f \\to 0$ 时电容 $C$ 开路，$\\dot{U}_+ = 0 \\Rightarrow \\dot{U}_o = 0$；$f \\to \\infty$ 时电容 $C$ 短路，$\\dot{U}_+ = \\dot{U}_i \\Rightarrow \\dot{U}_o = \\left(1+\\frac{R_f}{R_1}\\right)\\dot{U}_i$，故为一阶有源高通滤波电路（HPF）。",
          "keyFormula": "$\\dot{A}_u(\\mathrm{j}f) = \\left(1+\\frac{R_f}{R_1}\\right)\\frac{\\mathrm{j}f/f_p}{1 + \\mathrm{j}f/f_p}$"
      },
      {
          "id": "c6-q56",
          "chapter": 6,
          "sourceId": "c6-p6-20",
          "sourceLabel": "习题 6.20(b) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 3,
          "stem": "图 P6.20(b) 所示有源滤波电路（无限增益多路反馈结构）属于哪种滤波类型及阶数？",
          "images": [
              "assets/circuits/p6_20b.png"
          ],
          "imageCaption": "图 P6.20(b)",
          "options": [
              "二阶有源高通滤波电路（二阶 HPF）",
              "二阶有源低通滤波电路（二阶 LPF）",
              "二阶有源带通滤波电路（二阶 BPF）",
              "三阶有源带阻滤波电路（三阶 BEF）"
          ],
          "answer": 0,
          "explanation": "本题是全章最容易凭直觉误判为带通的经典难题！严格列节点方程（设 $C_1, C_2, C_3, R$ 交点为 $M$）：由虚地 $s C_2 U_M + U_o / R_f = 0 \\Rightarrow U_M = -\\frac{U_o}{s C_2 R_f}$；节点 $M$ KCL 得 $H(s) = \\frac{-s^2 C_1 C_2 R_f}{s^2 C_2 C_3 R_f + s(C_1+C_2+C_3) + 1/R}$。分母为 $s$ 的二次式，且 $s\\to 0$ 时 $H(s)\\to 0$，$s\\to\\infty$ 时 $H(s)\\to -\\frac{C_1}{C_3}$（常数通带！），因此是**二阶有源高通滤波电路（二阶 HPF）**！",
          "keyFormula": "$H(s) = \\frac{-s^2 C_1 C_2 R_f}{s^2 C_2 C_3 R_f + s(C_1+C_2+C_3) + 1/R}$"
      },
      {
          "id": "c6-q57",
          "chapter": 6,
          "sourceId": "c6-p6-20",
          "sourceLabel": "习题 6.20(b) · 大题改单选",
          "isHomeworkCore": true,
          "variantTag": "大题改单选",
          "type": "single",
          "difficulty": 3,
          "stem": "对于图 P6.20(b) 所示二阶有源高通滤波电路，当信号频率 $f \\to \\infty$（高频通带内）时，其电压放大倍数 $\\dot{A}_{up}$ 趋近于：",
          "images": [
              "assets/circuits/p6_20b.png"
          ],
          "imageCaption": "图 P6.20(b)",
          "options": [
              "$0$",
              "$-\\frac{C_1}{C_3}$",
              "$-\\frac{C_1}{C_2}$",
              "$-\\frac{R_f}{R}$"
          ],
          "answer": 1,
          "explanation": "由传递函数 $H(s) = \\frac{-s^2 C_1 C_2 R_f}{s^2 C_2 C_3 R_f + s(C_1+C_2+C_3) + 1/R}$，令 $s = \\mathrm{j}\\omega \\to \\infty$，分子分母同除以 $s^2 C_2 R_f$ 得 $H(\\infty) = -\\frac{C_1}{C_3}$。直观物理解释：高频时电容导纳远大于电阻导纳，流过 $C_1$ 的电流主要经 $C_3$ 流向输出端（$U_M \\to 0$），电荷守恒 $C_1 \\dot{U}_i + C_3 \\dot{U}_o = 0 \\Rightarrow \\dot{U}_o/\\dot{U}_i = -C_1/C_3$！",
          "keyFormula": "$\\lim_{\\omega \\to \\infty} H(\\mathrm{j}\\omega) = -\\frac{C_1}{C_3}$"
      },
      {
          "id": "c6-q58",
          "chapter": 6,
          "sourceId": "c6-p6-20",
          "sourceLabel": "习题 6.20(c) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 2,
          "stem": "图 P6.20(c) 所示有源滤波电路中，已知时间常数满足 $R_1 C_1 > R_2 C_2$，则该电路属于：",
          "images": [
              "assets/circuits/p6_20c.png"
          ],
          "imageCaption": "图 P6.20(c)",
          "options": [
              "二阶有源低通滤波电路（二阶 LPF）",
              "二阶有源带阻滤波电路（二阶 BEF）",
              "二阶有源带通滤波电路（二阶 BPF）",
              "二阶有源高通滤波电路（二阶 HPF）"
          ],
          "answer": 2,
          "explanation": "前级为 $R_1 C_1$ 一阶高通 + 电压跟随器 $A_1$，截止频率 $f_{p1} = \\frac{1}{2\\pi R_1 C_1}$；后级为 $R_2 C_2$ 一阶低通 + 电压跟随器 $A_2$，截止频率 $f_{p2} = \\frac{1}{2\\pi R_2 C_2}$。因 $R_1 C_1 > R_2 C_2 \\Rightarrow f_{p1} < f_{p2}$，低通（上限）截止频率 $f_{p2}$ 大于高通（下限）截止频率 $f_{p1}$，两级级联形成通带在 $f_{p1} \\sim f_{p2}$ 之间的二阶有源带通滤波电路（BPF）。",
          "keyFormula": "$f_{p1} = \\frac{1}{2\\pi R_1 C_1} < f_{p2} = \\frac{1}{2\\pi R_2 C_2}$"
      },
      {
          "id": "c6-q59",
          "chapter": 6,
          "sourceId": "c6-p6-20",
          "sourceLabel": "习题 6.20(d) · 原题重现",
          "isHomeworkCore": true,
          "variantTag": "原题重现",
          "type": "single",
          "difficulty": 2,
          "stem": "图 P6.20(d) 所示采用双 T 选频网络与电压跟随器 $A_2$ 构成的有源滤波电路属于：",
          "images": [
              "assets/circuits/p6_20d.png"
          ],
          "imageCaption": "图 P6.20(d)",
          "options": [
              "二阶有源低通滤波电路（二阶 LPF）",
              "二阶有源高通滤波电路（二阶 HPF）",
              "二阶有源带通滤波电路（二阶 BPF）",
              "二阶有源带阻滤波电路（二阶 BEF / 陷波器）"
          ],
          "answer": 3,
          "explanation": "用极限频率法判断：$f \\to 0$ 时电容全开路，信号经上方两只 $R_1$ 直通 $A_2$ 同相端，输出 $\\dot{U}_o = \\dot{U}_i$；$f \\to \\infty$ 时电容全短路，信号经下方两只 $C_2$ 直通 $A_2$ 同相端，输出 $\\dot{U}_o = \\dot{U}_i$；而在双 T 网络中心频率 $f_0$ 处上下两条 T 型支路输出反相抵消，输出为零。故为二阶有源带阻滤波电路（BEF / 陷波器）。",
          "keyFormula": "$f\\to 0,\\ f\\to\\infty \\Rightarrow |\\dot{A}_u|=1;\\quad f=f_0 \\Rightarrow |\\dot{A}_u|=0$"
      },
      {
          "id": "c6-q60",
          "chapter": 6,
          "sourceId": "c6-p6-20",
          "sourceLabel": "习题 6.20(a) · 参数变式",
          "isHomeworkCore": true,
          "variantTag": "参数变式",
          "type": "fill",
          "difficulty": 1,
          "stem": "在图 P6.20(a) 所示一阶有源高通滤波电路中，已知 $R_1 = 10\\text{ k}\\Omega$，$R_f = 20\\text{ k}\\Omega$，$R = 10\\text{ k}\\Omega$，$C = 0.01\\ \\mu\\text{F}$，则该滤波器通带内的电压放大倍数 $A_{up} =$ ______ 。",
          "images": [
              "assets/circuits/p6_20a.png"
          ],
          "imageCaption": "图 P6.20(a)",
          "answer": {
              "display": "3",
              "unit": "",
              "numValue": 3,
              "tolerance": 0.05,
              "aliases": [
                  "3",
                  "+3"
              ]
          },
          "explanation": "在高频通带（$f \\gg f_p = \\frac{1}{2\\pi RC} \\approx 1.59\\text{ kHz}$）内，电容 $C$ 近似短路，电路等效为同相比例放大电路，通带增益 $A_{up} = 1 + \\frac{R_f}{R_1} = 1 + \\frac{20}{10} = 3$。",
          "keyFormula": "$A_{up} = 1 + \\frac{R_f}{R_1}$"
      },
      {
          "id": "c6-q61",
          "chapter": 6,
          "sourceId": "c6-p6-20",
          "sourceLabel": "习题 6.20(c) · 概念辨析",
          "isHomeworkCore": true,
          "variantTag": "概念辨析",
          "type": "judge",
          "difficulty": 2,
          "stem": "若将图 P6.20(c) 中的参数条件改为 $R_1 C_1 < R_2 C_2$，则高通截止频率 $f_{p1}$ 高于低通截止频率 $f_{p2}$，两个通带不再重叠，电路无法构成有效的带通滤波器。",
          "images": [
              "assets/circuits/p6_20c.png"
          ],
          "imageCaption": "图 P6.20(c)",
          "answer": true,
          "explanation": "正确。级联高通与低通构成带通滤波器的前提条件是 $f_{p(\\text{HPF})} < f_{p(\\text{LPF})}$，即 $\\frac{1}{2\\pi R_1 C_1} < \\frac{1}{2\\pi R_2 C_2} \\iff R_1 C_1 > R_2 C_2$。若条件相反，全频段信号都会被至少一级大幅衰减。",
          "keyFormula": "$\\text{带通条件：} f_{p1} < f_{p2} \\iff R_1 C_1 > R_2 C_2$"
      },
      {
          "id": "c6-q62",
          "chapter": 6,
          "sourceId": "c6-p6-20",
          "sourceLabel": "习题 6.20 · 多选综合",
          "isHomeworkCore": true,
          "variantTag": "多选综合",
          "type": "multi",
          "difficulty": 3,
          "stem": "针对图 P6.20(a)~(d) 四个有源滤波电路的拓扑与分析方法，下列说法正确的有：",
          "images": [
              "assets/circuits/p6_20.png"
          ],
          "imageCaption": "图 P6.20",
          "options": [
              "图(c) 中电压跟随器 $A_1$ 起到缓冲隔离作用，使前级高通与后级低通互不产生负载效应，总传递函数直接等于两级之积",
              "图(b) 虽然在高频时把电容简单当成“理想导线短路”会误判输出为零，但按容抗比或传递函数推导可知其高频通带增益为 $-C_1/C_3$，属于二阶高通滤波器",
              "图(b) 中含三个电容 $C_1, C_2, C_3$，因此必然是三阶有源滤波电路",
              "图(d) 双 T 网络中的低通 T 支路允许直流通过、高通 T 支路允许高频通过，二者在特定中心频率处相消形成带阻"
          ],
          "answer": [
              0,
              1,
              3
          ],
          "explanation": "A、B、D 均准确深刻。C 错误：电路的阶数取决于独立储能元件的个数（即传递函数分母 $s$ 的最高次数），图(b) 中 $C_1, C_2, C_3$ 节点与虚地及低阻输出端受运放约束，传递函数分母为 $s$ 的二次多项式，故为二阶滤波器而非三阶。",
          "keyFormula": "$\\text{阶数} = \\text{分母 } s \\text{ 的最高次幂}$"
      }
  ]);
})();
