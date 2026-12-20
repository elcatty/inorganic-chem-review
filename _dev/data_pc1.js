/* 普通化学（第4版）第1—6章：知识笔记 + 自编练习题（依据教材章节） */
var BOOK_NAMES = {
  pc: '普通化学（第4版）· 王红梅、赵士铎',
  dl: '定量分析简明教程（第3版）· 张莉、赵士铎'
};
var CHAPTERS = [
{
  id: 'pc1', book: 'pc', no: '第1章', title: '第1章 分散系', short: '分散系', weak: false,
  tags: ['分散系','依数性','胶体','溶液'],
  intro: '从分散系的分类出发，掌握气体定律、溶液组成标度、稀溶液的依数性以及胶体的基本性质。',
  links: ['pc7','pc8','dl2'],
  notes: [
    { id:'pc1-n1', h:'一、分散系及其分类', html:
      '<p><b>分散系</b>：一种或多种物质分散在另一种物质中所形成的体系。被分散的物质叫<span class="wikilink" data-link="pc1">分散质</span>，容纳分散质的物质叫分散剂。</p>' +
      '<p>按分散质粒子直径大小分类：</p>' +
      '<table><tr><th>类型</th><th>粒子直径</th><th>主要特征</th><th>实例</th></tr>' +
      '<tr><td>溶液（分子分散系）</td><td>&lt; 1 nm</td><td>均相、稳定、能透过滤纸和半透膜</td><td>NaCl 溶液、蔗糖溶液</td></tr>' +
      '<tr><td>胶体（胶体分散系）</td><td>1 ~ 100 nm</td><td>多相、较稳定、能透过滤纸但不能透过半透膜</td><td>Fe(OH)<sub>3</sub> 溶胶、AgI 溶胶</td></tr>' +
      '<tr><td>粗分散系</td><td>&gt; 100 nm</td><td>多相、不稳定、不能透过滤纸</td><td>悬浊液、乳浊液</td></tr></table>' +
      '<div class="callout tip"><span class="co-t">要点</span>判断分散系类型看<b>分散质粒子直径</b>，不是看颜色或是否透明。胶体的本质特征是粒径在 1~100 nm。</div>' },
    { id:'pc1-n2', h:'二、气体：理想气体状态方程与分压定律', html:
      '<p><b>理想气体状态方程</b>：<span class="formula-line">pV = nRT</span>其中 R = 8.314 J·mol<sup>-1</sup>·K<sup>-1</sup>，T 为热力学温度（K），p 用 Pa、V 用 m<sup>3</sup>。</p>' +
      '<p><b>道尔顿分压定律</b>：混合气体的总压等于各组分分压之和，<span class="formula-line">p<sub>总</sub> = Σp<sub>B</sub>，p<sub>B</sub> = p<sub>总</sub>·x<sub>B</sub></span>其中 x<sub>B</sub> = n<sub>B</sub>/n<sub>总</sub> 为摩尔分数。</p>' +
      '<p><b>阿马格分体积定律</b>：V<sub>总</sub> = ΣV<sub>B</sub>，V<sub>B</sub> = V<sub>总</sub>·x<sub>B</sub>。</p>' +
      '<div class="callout formula"><span class="co-t">常用换算</span>标准状况（0 ℃、101.325 kPa）下 1 mol 理想气体体积约 22.4 L；25 ℃、100 kPa 下约 24.5 L。计算时先统一单位：1 L = 10<sup>-3</sup> m<sup>3</sup>，1 kPa = 10<sup>3</sup> Pa。</div>' },
    { id:'pc1-n3', h:'三、溶液及混合物的组成标度', html:
      '<p>常用组成标度：</p><ul>' +
      '<li><b>质量分数</b> w<sub>B</sub> = m<sub>B</sub>/m<sub>总</sub>（无量纲）；</li>' +
      '<li><b>物质的量浓度</b> c<sub>B</sub> = n<sub>B</sub>/V（mol·L<sup>-1</sup>）；</li>' +
      '<li><b>质量摩尔浓度</b> b<sub>B</sub> = n<sub>B</sub>/m<sub>溶剂</sub>（mol·kg<sup>-1</sup>），与温度无关；</li>' +
      '<li><b>摩尔分数</b> x<sub>B</sub> = n<sub>B</sub>/n<sub>总</sub>。</li></ul>' +
      '<p>换算关系：由质量分数 w 和密度 ρ（g·mL<sup>-1</sup>）求浓度：<span class="formula-line">c = 1000·ρ·w / M</span>由 w 求质量摩尔浓度（稀溶液）：<span class="formula-line">b ≈ 1000·w / [M·(1 − w)]</span></p>' +
      '<div class="callout warn"><span class="co-t">易错</span>质量摩尔浓度 b 的分母是<b>溶剂质量</b>（kg），不是溶液体积；c 的分母是<b>溶液体积</b>（L）。</div>' },
    { id:'pc1-n4', h:'四、稀溶液的依数性', html:
      '<p>稀溶液的依数性只取决于<b>溶质粒子的数目</b>，与溶质本性无关，包括：</p>' +
      '<p><b>1. 蒸气压下降</b>：p = p<sup>*</sup>·x<sub>溶剂</sub>，Δp = p<sup>*</sup>·x<sub>溶质</sub>（拉乌尔定律）。</p>' +
      '<p><b>2. 沸点升高</b>：<span class="formula-line">ΔT<sub>b</sub> = K<sub>b</sub>·b</span><b>3. 凝固点降低</b>：<span class="formula-line">ΔT<sub>f</sub> = K<sub>f</sub>·b</span>水的 K<sub>f</sub> = 1.86 ℃·kg·mol<sup>-1</sup>，K<sub>b</sub> = 0.512 ℃·kg·mol<sup>-1</sup>。</p>' +
      '<p><b>4. 渗透压</b>：<span class="formula-line">Π = cRT ≈ bRT</span>渗透压的方向是溶剂分子通过半透膜进入溶液。</p>' +
      '<p>对于电解质溶液，需考虑解离：ΔT<sub>f</sub> = i·K<sub>f</sub>·b，i 为解离出的粒子数（如 NaCl 的 i≈2，CaCl<sub>2</sub> 的 i≈3）。</p>' +
      '<div class="callout example"><span class="co-t">应用</span>测分子摩尔质量（ΔT<sub>f</sub> = K<sub>f</sub>·m<sub>溶质</sub>/(M·m<sub>溶剂</sub>)）；冬天往路面撒盐防冻；医院输液用等渗溶液（0.9% NaCl 或 5% 葡萄糖）。</div>' },
    { id:'pc1-n5', h:'五、胶体溶液', html:
      '<p><b>溶胶的制备</b>：分散法、凝聚法。溶胶是高度分散的多相体系，比表面大，有自发聚结的趋势，但因胶粒带电和水化膜而相对稳定。</p>' +
      '<p><b>丁达尔效应</b>：光通过溶胶时出现光路，是胶体区别于真溶液的重要光学性质（本质是胶粒对光的散射）。</p>' +
      '<p><b>胶团结构</b>：以 AgNO<sub>3</sub> 与 KI 反应制 AgI 溶胶为例，若 KI 过量，则 AgI 吸附 I<sup>-</sup> 而带负电：<span class="formula-line">[(AgI)<sub>m</sub>·nI<sup>-</sup>·(n−x)K<sup>+</sup>]<sup>x-</sup>·xK<sup>+</sup></span>其中胶核带电位离子 I<sup>-</sup>，反离子为 K<sup>+</sup>。</p>' +
      '<p><b>聚沉</b>：加入电解质、加热、加带相反电荷的溶胶等可使溶胶聚沉。电解质使溶胶聚沉的能力主要看与胶粒带相反电荷的离子，价数越高，聚沉能力越强（叔尔策-哈迪规则）。</p>' +
      '<div class="callout tip"><span class="co-t">记忆</span>带正电的溶胶（如 AgI 吸附 Ag<sup>+</sup>）用阴离子聚沉，阴离子价数越高越有效；带负电的溶胶用阳离子聚沉。</div>' },
    { id:'pc1-n6', h:'六、表面活性剂与乳浊液', html:
      '<p><b>表面活性剂</b>：分子具有“亲水基 + 疏水基”的两亲结构，能显著降低水的表面张力，起润湿、乳化、增溶、去污等作用。</p>' +
      '<p><b>乳浊液</b>：两种互不相溶的液体形成的粗分散系，分为水包油型（O/W）和油包水型（W/O）。加入乳化剂可提高稳定性。</p>' +
      '<div class="callout tip"><span class="co-t">联系</span>胶体与表面活性剂在分析化学中的分离、显色、萃取等操作中经常出现，属于“分散系”知识的应用延伸。</div>' }
  ],
  questions: [
    { id:'pc1-q1', type:'choice', src:'自编 · 依据教材第1章', stem:'<p>下列分散系中，分散质粒子直径最小的是：</p>', options:['NaCl 水溶液','Fe(OH)<sub>3</sub> 溶胶','泥水悬浊液','牛奶（乳浊液）'], answer:0,
      explain:'<p class="lead"><b>思路：</b>分散系的分类依据是分散质粒子直径。</p><ul><li>溶液：粒子直径 &lt; 1 nm（分子或离子分散）；</li><li>胶体：1 ~ 100 nm；</li><li>悬浊液、乳浊液：&gt; 100 nm。</li></ul><p class="ans"><b>答案：</b>A。NaCl 水溶液是溶液，粒子为 Na<sup>+</sup>、Cl<sup>-</sup> 及水合离子，直径最小。</p><p><span class="warn">易错：</span>不要因为“胶体澄清透明”就把它当成溶液；本质区别是粒子大小，不是透明度。</p>' },
    { id:'pc1-q2', type:'choice', src:'自编 · 依据教材第1章', stem:'<p>标准状况（0 ℃、101.325 kPa）下，0.50 mol O<sub>2</sub> 的体积约为：</p>', options:['5.6 L','11.2 L','22.4 L','44.8 L'], answer:1,
      explain:'<p class="lead"><b>思路：</b>用理想气体状态方程 pV = nRT。</p><ol><li>标准状况下 1 mol 理想气体体积约 22.4 L；</li><li>0.50 mol 体积 = 0.50 × 22.4 L = 11.2 L。</li></ol><p class="ans"><b>答案：</b>B。</p><p><span class="k">也可直接代入：</span>V = nRT/p = 0.50×8.314×273.15/101325 = 0.0112 m<sup>3</sup> = 11.2 L。</p>' },
    { id:'pc1-q3', type:'calc', src:'自编 · 依据教材第1章', stem:'<p>将 0.90 g 葡萄糖（M = 180 g·mol<sup>-1</sup>）溶于 100 g 水中，求该溶液的凝固点降低值。（水的 K<sub>f</sub> = 1.86 ℃·kg·mol<sup>-1</sup>）</p>',
      answerText: 'b = n/m<sub>水</sub> = (0.90/180)/0.100 = 0.050 mol·kg<sup>-1</sup>；<br>ΔT<sub>f</sub> = K<sub>f</sub>·b = 1.86×0.050 = <b>0.093 ℃</b>。',
      explain:'<p class="lead"><b>思路：</b>稀溶液凝固点降低公式 ΔT<sub>f</sub> = K<sub>f</sub>·b，其中 b 是质量摩尔浓度（mol·kg<sup>-1</sup>），分母必须是<b>溶剂质量</b>。</p><ol><li>n(葡萄糖) = 0.90/180 = 0.0050 mol；</li><li>m(水) = 100 g = 0.100 kg；</li><li>b = 0.0050/0.100 = 0.050 mol·kg<sup>-1</sup>；</li><li>ΔT<sub>f</sub> = 1.86×0.050 = 0.093 ℃。</li></ol><p class="ans"><b>答案：</b>凝固点降低 0.093 ℃（水的凝固点从 0 ℃ 降到 −0.093 ℃）。</p><p><span class="warn">易错：</span>把 100 g 水当成 0.1 L 溶液去算 c 也能碰巧得到相同数字，但物理意义不同；本题应用 b。</p>' },
    { id:'pc1-q4', type:'choice', src:'自编 · 依据教材第1章', stem:'<p>下列质量摩尔浓度均为 0.10 mol·kg<sup>-1</sup> 的溶液中，凝固点最低的是（忽略电离程度差异）：</p>', options:['葡萄糖溶液','蔗糖溶液','NaCl 溶液','HAc 溶液'], answer:2,
      explain:'<p class="lead"><b>思路：</b>依数性取决于溶液中溶质粒子的总数目。ΔT<sub>f</sub> = i·K<sub>f</sub>·b，i 越大，凝固点降低越多，凝固点越低。</p><ul><li>葡萄糖、蔗糖是非电解质，i≈1；</li><li>HAc 是弱电解质，只有少量电离，1 &lt; i &lt; 2；</li><li>NaCl 是强电解质，完全电离为 Na<sup>+</sup> 和 Cl<sup>-</sup>，i≈2。</li></ul><p class="ans"><b>答案：</b>C。NaCl 溶液粒子数最多，凝固点降低最多，凝固点最低。</p><p><span class="k">延伸：</span>若改为 0.10 mol·kg<sup>-1</sup> CaCl<sub>2</sub>，i≈3，凝固点会更低。</p>' },
    { id:'pc1-q5', type:'choice', src:'自编 · 依据教材第1章', stem:'<p>用 AgNO<sub>3</sub> 与过量 KI 溶液反应制备 AgI 溶胶，下列电解质中聚沉能力最强的是：</p>', options:['NaCl','MgCl<sub>2</sub>','AlCl<sub>3</sub>','KNO<sub>3</sub>'], answer:2,
      explain:'<p class="lead"><b>思路：</b>先判断胶粒带电符号，再看反离子的价数。</p><ol><li>KI 过量时，AgI 胶核优先吸附 I<sup>-</sup>，胶粒带负电；</li><li>使带负电胶粒聚沉的是阳离子；</li><li>阳离子价数越高，聚沉能力越强：Al<sup>3+</sup> &gt; Mg<sup>2+</sup> &gt; Na<sup>+</sup> ≈ K<sup>+</sup>。</li></ol><p class="ans"><b>答案：</b>C。AlCl<sub>3</sub> 提供 Al<sup>3+</sup>，聚沉能力最强。</p><p><span class="warn">易错：</span>不要看阴离子 Cl<sup>-</sup> 的数目；决定聚沉能力的是与胶粒电荷相反的离子。</p>' },
    { id:'pc1-q6', type:'choice', src:'自编 · 依据教材第1章', stem:'<p>关于胶体溶液，下列说法正确的是：</p>', options:['胶体是均相体系','胶体粒子能透过半透膜','丁达尔效应是胶体的光学性质','胶体带正电，所以稳定'], answer:2,
      explain:'<p class="lead"><b>思路：</b>逐项判断胶体的基本性质。</p><ul><li>A：胶体是多相体系（分散质与分散剂之间有界面），错误；</li><li>B：胶体粒子能透过滤纸，但不能透过半透膜，错误；</li><li>C：丁达尔效应是胶粒对光的散射形成的，是胶体的特征光学性质，正确；</li><li>D：不同溶胶胶粒可带正电也可带负电（如 Fe(OH)<sub>3</sub> 溶胶带正电，AgI 溶胶在 KI 过量时带负电），错误。</li></ul><p class="ans"><b>答案：</b>C。</p>' }
  ]
},
{
  id: 'pc2', book: 'pc', no: '第2章', title: '第2章 化学热力学基础', short: '化学热力学', weak: false,
  tags: ['焓','熵','吉布斯自由能','盖斯定律'],
  intro: '用 ΔH、ΔS、ΔG 判断化学反应的方向和限度，掌握盖斯定律与标准生成焓的计算。',
  links: ['pc3','pc9'],
  notes: [
    { id:'pc2-n1', h:'一、热力学基本概念', html:
      '<p><b>系统与环境</b>：敞开系统、封闭系统、隔离系统。<b>状态函数</b>：只与系统当前状态有关、与变化途径无关的物理量，如 U、H、S、G、T、p、V。具有全微分性质，变化值只取决于始态和终态。</p>' +
      '<p><b>热 Q 与功 W</b>：都是途径函数，不是状态函数。规定：系统吸热 Q &gt; 0，放热 Q &lt; 0；环境对系统做功 W &gt; 0。</p>' +
      '<p><b>热力学第一定律</b>：<span class="formula-line">ΔU = Q + W</span>其中体积功 W = −pΔV（恒外压）。</p>' +
      '<div class="callout warn"><span class="co-t">易错</span>Q、W 与途径有关，不能说“系统含有多少热”；状态函数的变化量 ΔU 才与途径无关。</div>' },
    { id:'pc2-n2', h:'二、反应热与焓', html:
      '<p><b>焓</b>：H = U + pV，是状态函数。等压、只做体积功时：<span class="formula-line">Q<sub>p</sub> = ΔH</span>等容、不做体积功时：Q<sub>V</sub> = ΔU。</p>' +
      '<p>二者关系：<span class="formula-line">ΔH = ΔU + Δn<sub>g</sub>RT</span>Δn<sub>g</sub> 为反应前后气体物质的量之差（产物 − 反应物）。</p>' +
      '<p><b>盖斯定律</b>：化学反应的热效应只与始态和终态有关，与途径无关。因此可以把热化学方程式像代数式一样加减、乘系数。</p>' +
      '<p><b>标准摩尔生成焓</b> Δ<sub>f</sub>H<sub>m</sub><sup>°</sup>：在标准状态下，由最稳定单质生成 1 mol 该物质的焓变。最稳定单质的 Δ<sub>f</sub>H<sub>m</sub><sup>°</sup> = 0。</p>' +
      '<p>反应焓变计算：<span class="formula-line">Δ<sub>r</sub>H<sub>m</sub><sup>°</sup> = Σν<sub>B</sub>Δ<sub>f</sub>H<sub>m</sub><sup>°</sup>(产物) − Σν<sub>B</sub>Δ<sub>f</sub>H<sub>m</sub><sup>°</sup>(反应物)</span></p>' },
    { id:'pc2-n3', h:'三、熵与化学反应的自发性', html:
      '<p><b>熵 S</b>：体系混乱度的量度，是状态函数。物质由固态→液态→气态，熵增大；气体分子数增加的反应，ΔS &gt; 0。</p>' +
      '<p>标准摩尔熵 S<sub>m</sub><sup>°</sup>：在标准状态下 1 mol 纯物质的熵（绝对熵），单位为 J·mol<sup>-1</sup>·K<sup>-1</sup>。注意：稳定单质的 S<sub>m</sub><sup>°</sup> 不为 0。</p>' +
      '<p>反应熵变：<span class="formula-line">Δ<sub>r</sub>S<sub>m</sub><sup>°</sup> = Σν<sub>B</sub>S<sub>m</sub><sup>°</sup>(产物) − Σν<sub>B</sub>S<sub>m</sub><sup>°</sup>(反应物)</span></p>' +
      '<p><b>吉布斯自由能</b> G = H − TS；等温等压下：<span class="formula-line">ΔG = ΔH − TΔS</span></p>' +
      '<p><b>自发性判据</b>：ΔG &lt; 0 正向自发；ΔG = 0 平衡；ΔG &gt; 0 正向非自发（逆向自发）。</p>' +
      '<div class="callout tip"><span class="co-t">四种情况</span>ΔH&lt;0、ΔS&gt;0：任何温度都自发；ΔH&gt;0、ΔS&lt;0：任何温度都非自发；ΔH&lt;0、ΔS&lt;0：低温自发；ΔH&gt;0、ΔS&gt;0：高温自发。</div>' },
    { id:'pc2-n4', h:'四、ΔG 与平衡常数', html:
      '<p>标准吉布斯自由能变与标准平衡常数：<span class="formula-line">Δ<sub>r</sub>G<sub>m</sub><sup>°</sup> = −RT ln K<sup>°</sup></span>非标准状态下：<span class="formula-line">Δ<sub>r</sub>G<sub>m</sub> = Δ<sub>r</sub>G<sub>m</sub><sup>°</sup> + RT ln Q</span>其中 Q 为反应商。平衡时 Q = K<sup>°</sup>，ΔG = 0。</p>' +
      '<div class="callout example"><span class="co-t">例题思路</span>已知 Δ<sub>f</sub>H<sub>m</sub><sup>°</sup> 和 S<sub>m</sub><sup>°</sup>，求反应在 298 K 的 Δ<sub>r</sub>G<sub>m</sub><sup>°</sup>：先算 Δ<sub>r</sub>H<sup>°</sup>、Δ<sub>r</sub>S<sup>°</sup>，再用 ΔG<sup>°</sup> = ΔH<sup>°</sup> − TΔS<sup>°</sup>；判断自发性看 ΔG<sup>°</sup> 的符号。</div>' }
  ],
  questions: [
    { id:'pc2-q1', type:'choice', src:'自编 · 依据教材第2章', stem:'<p>下列物理量中，属于状态函数的是：</p>', options:['热 Q','功 W','内能 U','Q + W'], answer:2,
      explain:'<p class="lead"><b>思路：</b>状态函数只取决于系统所处的状态，与变化途径无关。</p><ul><li>Q、W 是途径函数（过程量），与具体路径有关；</li><li>U（内能）是状态函数，其变化量 ΔU 只取决于始、终态；</li><li>Q + W = ΔU，虽然数值等于状态函数变化量，但 Q、W 本身不是状态函数。</li></ul><p class="ans"><b>答案：</b>C。</p>' },
    { id:'pc2-q2', type:'calc', src:'自编 · 依据教材第2章', stem:'<p>已知反应 C(s) + O<sub>2</sub>(g) = CO<sub>2</sub>(g) 的 Δ<sub>r</sub>H<sub>m</sub><sup>°</sup>(298 K) = −393.5 kJ·mol<sup>-1</sup>，求该反应的 Δ<sub>r</sub>U<sub>m</sub><sup>°</sup>(298 K)。</p>',
      answerText: 'Δn<sub>g</sub> = 1 − 1 = 0；<br>Δ<sub>r</sub>U<sub>m</sub><sup>°</sup> = Δ<sub>r</sub>H<sub>m</sub><sup>°</sup> − Δn<sub>g</sub>RT = −393.5 − 0 = <b>−393.5 kJ·mol<sup>-1</sup></b>。',
      explain:'<p class="lead"><b>思路：</b>ΔH = ΔU + Δn<sub>g</sub>RT，所以 ΔU = ΔH − Δn<sub>g</sub>RT。</p><ol><li>反应前后气体物质的量：反应物 O<sub>2</sub> 为 1 mol，产物 CO<sub>2</sub> 为 1 mol，Δn<sub>g</sub> = 1 − 1 = 0；</li><li>Δn<sub>g</sub>RT = 0；</li><li>ΔU = −393.5 kJ·mol<sup>-1</sup>。</li></ol><p class="ans"><b>答案：</b>−393.5 kJ·mol<sup>-1</sup>。</p><p><span class="warn">易错：</span>固体 C 不计入 Δn<sub>g</sub>；只有气体物质的量变化才影响 ΔH 与 ΔU 的差值。</p>' },
    { id:'pc2-q3', type:'calc', src:'自编 · 依据教材第2章', stem:'<p>已知 Δ<sub>f</sub>H<sub>m</sub><sup>°</sup>(NH<sub>3</sub>, g) = −46.1 kJ·mol<sup>-1</sup>，求反应 N<sub>2</sub>(g) + 3H<sub>2</sub>(g) = 2NH<sub>3</sub>(g) 的 Δ<sub>r</sub>H<sub>m</sub><sup>°</sup>。</p>',
      answerText: 'Δ<sub>r</sub>H<sub>m</sub><sup>°</sup> = 2×Δ<sub>f</sub>H<sub>m</sub><sup>°</sup>(NH<sub>3</sub>) − [Δ<sub>f</sub>H<sub>m</sub><sup>°</sup>(N<sub>2</sub>) + 3Δ<sub>f</sub>H<sub>m</sub><sup>°</sup>(H<sub>2</sub>)]<br>= 2×(−46.1) − 0 = <b>−92.2 kJ·mol<sup>-1</sup></b>。',
      explain:'<p class="lead"><b>思路：</b>用标准生成焓计算反应焓变：Δ<sub>r</sub>H<sup>°</sup> = Σ(产物生成焓) − Σ(反应物生成焓)，注意乘化学计量数。</p><ol><li>N<sub>2</sub>、H<sub>2</sub> 为最稳定单质，Δ<sub>f</sub>H<sub>m</sub><sup>°</sup> = 0；</li><li>产物 2 mol NH<sub>3</sub>：2×(−46.1) = −92.2 kJ；</li><li>Δ<sub>r</sub>H<sub>m</sub><sup>°</sup> = −92.2 − 0 = −92.2 kJ·mol<sup>-1</sup>。</li></ol><p class="ans"><b>答案：</b>−92.2 kJ·mol<sup>-1</sup>（放热反应）。</p>' },
    { id:'pc2-q4', type:'choice', src:'自编 · 依据教材第2章', stem:'<p>下列反应中，Δ<sub>r</sub>S<sub>m</sub><sup>°</sup> &gt; 0 的是：</p>', options:['2H<sub>2</sub>(g) + O<sub>2</sub>(g) = 2H<sub>2</sub>O(l)','CaCO<sub>3</sub>(s) = CaO(s) + CO<sub>2</sub>(g)','N<sub>2</sub>(g) + 3H<sub>2</sub>(g) = 2NH<sub>3</sub>(g)','2NO<sub>2</sub>(g) = N<sub>2</sub>O<sub>4</sub>(g)'], answer:1,
      explain:'<p class="lead"><b>思路：</b>熵是混乱度的量度。气体物质的量增加、固体分解产生气体，通常 ΔS &gt; 0；气体物质的量减少，通常 ΔS &lt; 0。</p><ul><li>A：3 mol 气体 → 液体，ΔS &lt; 0；</li><li>B：固体 → 固体 + 气体，气体分子数由 0 增至 1，ΔS &gt; 0；</li><li>C：4 mol 气体 → 2 mol 气体，ΔS &lt; 0；</li><li>D：2 mol 气体 → 1 mol 气体，ΔS &lt; 0。</li></ul><p class="ans"><b>答案：</b>B。</p>' },
    { id:'pc2-q5', type:'choice', src:'自编 · 依据教材第2章', stem:'<p>某反应 ΔH &gt; 0、ΔS &gt; 0，下列说法正确的是：</p>', options:['任何温度下都自发','任何温度下都非自发','高温下自发','低温下自发'], answer:2,
      explain:'<p class="lead"><b>思路：</b>用 ΔG = ΔH − TΔS 判断。ΔH &gt; 0 不利于自发，ΔS &gt; 0 有利于自发，温度升高使 TΔS 项增大，有利于 ΔG 变为负值。</p><ol><li>低温时：|ΔH| 占优，ΔG &gt; 0，非自发；</li><li>高温时：TΔS 项增大，当 T &gt; ΔH/ΔS 时 ΔG &lt; 0，反应自发；</li><li>转折温度 T ≈ ΔH/ΔS。</li></ol><p class="ans"><b>答案：</b>C（高温下自发）。</p><p><span class="k">口诀：</span>“焓负熵正，处处自发；焓正熵负，处处非自发；同号看温度——焓负熵负低温自发，焓正熵正高温自发。”</p>' },
    { id:'pc2-q6', type:'choice', src:'自编 · 依据教材第2章', stem:'<p>下列物质中，标准摩尔生成焓 Δ<sub>f</sub>H<sub>m</sub><sup>°</sup> 规定为零的是：</p>', options:['O<sub>2</sub>(g)','O<sub>3</sub>(g)','CO(g)','H<sub>2</sub>O(l)'], answer:0,
      explain:'<p class="lead"><b>思路：</b>标准摩尔生成焓指由<b>最稳定单质</b>生成 1 mol 物质的焓变，最稳定单质的生成焓规定为 0。</p><ul><li>O<sub>2</sub>(g) 是氧的最稳定单质，Δ<sub>f</sub>H<sub>m</sub><sup>°</sup> = 0；</li><li>O<sub>3</sub>(g) 不是最稳定单质（O<sub>2</sub> 更稳定），生成焓不为 0；</li><li>CO(g)、H<sub>2</sub>O(l) 是化合物，生成焓不为 0。</li></ul><p class="ans"><b>答案：</b>A。</p><p><span class="warn">易错：</span>注意单质的“最稳定”状态：碳的最稳定单质是石墨，不是金刚石；溴是 Br<sub>2</sub>(l)，碘是 I<sub>2</sub>(s)。</p>' }
  ]
},
{
  id: 'pc3', book: 'pc', no: '第3章', title: '第3章 化学平衡原理', short: '化学平衡', weak: false,
  tags: ['平衡常数','反应商','平衡移动','van\'t Hoff'],
  intro: '掌握标准平衡常数的书写与计算，会用反应商判断方向，理解浓度、压力、温度对平衡的影响。',
  links: ['pc2','pc7','pc8','pc9'],
  notes: [
    { id:'pc3-n1', h:'一、可逆反应与标准平衡常数', html:
      '<p>可逆反应达到平衡时，正、逆反应速率相等，各组分浓度不再随时间变化（动态平衡）。</p>' +
      '<p>对于一般反应 aA + bB ⇌ cC + dD，标准平衡常数：<span class="formula-line">K<sup>°</sup> = [c(C)/c<sup>°</sup>]<sup>c</sup>·[c(D)/c<sup>°</sup>]<sup>d</sup> / ([c(A)/c<sup>°</sup>]<sup>a</sup>·[c(B)/c<sup>°</sup>]<sup>b</sup>)</span>K<sup>°</sup> 无量纲。气相反应也可用分压表示：K<sup>°</sup> = (p<sub>C</sub>/p<sup>°</sup>)<sup>c</sup>…/(p<sub>A</sub>/p<sup>°</sup>)<sup>a</sup>…，其中 p<sup>°</sup> = 100 kPa。</p>' +
      '<div class="callout warn"><span class="co-t">书写规则</span>纯固体、纯液体不写入平衡常数表达式；稀溶液中水的浓度视为常数不写；气体用分压，溶液用浓度。</div>' },
    { id:'pc3-n2', h:'二、多重平衡规则', html:
      '<p>若一个反应可以由几个反应相加得到，则总反应的 K 等于各反应 K 的乘积；若反应系数乘以 n，则 K 变为 K<sup>n</sup>；逆反应的 K 为原反应的倒数。</p>' +
      '<div class="callout example"><span class="co-t">示例</span>已知 (1) N<sub>2</sub> + O<sub>2</sub> ⇌ 2NO 的 K<sub>1</sub>；(2) 2NO + O<sub>2</sub> ⇌ 2NO<sub>2</sub> 的 K<sub>2</sub>。则 N<sub>2</sub> + 2O<sub>2</sub> ⇌ 2NO<sub>2</sub> 的 K = K<sub>1</sub>·K<sub>2</sub>。</div>' },
    { id:'pc3-n3', h:'三、反应商与平衡移动', html:
      '<p><b>反应商 Q</b>：形式与 K 相同，但代入的是任意时刻的浓度/分压。</p><ul>' +
      '<li>Q &lt; K：反应正向进行（向产物方向移动）；</li>' +
      '<li>Q = K：处于平衡；</li>' +
      '<li>Q &gt; K：反应逆向进行（向反应物方向移动）。</li></ul>' +
      '<p><b>浓度</b>：增大反应物浓度或减小产物浓度，平衡正向移动。<b>压力</b>：增大总压（缩小体积），平衡向气体分子数减少的方向移动；若反应前后气体分子数相等，改变压力不影响平衡。<b>催化剂</b>：同等程度加快正、逆反应速率，不改变平衡位置和 K。</p>' +
      '<div class="callout tip"><span class="co-t">惰性气体</span>恒温恒容充入惰性气体：各组分分压不变，平衡不移动；恒温恒压充入惰性气体：体积增大，各组分分压减小，相当于减压，平衡向气体分子数增多的方向移动。</div>' },
    { id:'pc3-n4', h:'四、温度对平衡常数的影响', html:
      '<p>平衡常数只与温度有关（对给定反应）。范特霍夫方程：<span class="formula-line">ln(K<sub>2</sub>/K<sub>1</sub>) = −Δ<sub>r</sub>H<sub>m</sub><sup>°</sup>/R · (1/T<sub>2</sub> − 1/T<sub>1</sub>)</span>或写成：<span class="formula-line">lg(K<sub>2</sub>/K<sub>1</sub>) = −Δ<sub>r</sub>H<sub>m</sub><sup>°</sup>/(2.303R) · (1/T<sub>2</sub> − 1/T<sub>1</sub>)</span>放热反应（ΔH &lt; 0）：升温 K 减小；吸热反应（ΔH &gt; 0）：升温 K 增大。</p>' },
    { id:'pc3-n5', h:'五、平衡计算：三段式', html:
      '<p>平衡计算常用“起始—变化—平衡”三段式：</p>' +
      '<table><tr><th>物质</th><th>A</th><th>B</th><th>C</th></tr><tr><td>起始浓度</td><td>a</td><td>b</td><td>0</td></tr><tr><td>变化浓度</td><td>−x</td><td>−x</td><td>+x</td></tr><tr><td>平衡浓度</td><td>a−x</td><td>b−x</td><td>x</td></tr></table>' +
      '<p>代入 K 表达式解方程；注意转化率 α = 变化量/起始量 × 100%。</p>' +
      '<div class="callout warn"><span class="co-t">易错</span>K 只随温度变化；改变浓度、压力使平衡移动，但 K 不变（温度不变时）。</div>' }
  ],
  questions: [
    { id:'pc3-q1', type:'choice', src:'自编 · 依据教材第3章', stem:'<p>对于反应 N<sub>2</sub>(g) + 3H<sub>2</sub>(g) ⇌ 2NH<sub>3</sub>(g)，在恒温下增大总压力，平衡：</p>', options:['正向移动','逆向移动','不移动','无法判断'], answer:0,
      explain:'<p class="lead"><b>思路：</b>增大压力（缩小体积）时，平衡向气体分子数减少的方向移动。</p><ol><li>反应物气体总计量数：1 + 3 = 4；</li><li>产物气体计量数：2；</li><li>4 → 2，气体分子数减少，所以加压平衡正向（向右）移动。</li></ol><p class="ans"><b>答案：</b>A。</p><p><span class="k">注意：</span>若反应前后气体分子数相等（如 H<sub>2</sub> + I<sub>2</sub> ⇌ 2HI），加压平衡不移动。</p>' },
    { id:'pc3-q2', type:'choice', src:'自编 · 依据教材第3章', stem:'<p>某可逆反应达到平衡后，加入正催化剂，下列说法正确的是：</p>', options:['平衡正向移动','平衡常数增大','平衡不移动，但反应速率加快','平衡逆向移动'], answer:2,
      explain:'<p class="lead"><b>思路：</b>催化剂的作用是降低反应的活化能，同等程度地加快正、逆反应速率。</p><ul><li>正、逆速率同时加快相同倍数，V<sub>正</sub> = V<sub>逆</sub> 仍成立；</li><li>平衡位置不移动，各组分浓度不变；</li><li>平衡常数 K 只与温度有关，加入催化剂不改变 K。</li></ul><p class="ans"><b>答案：</b>C。</p>' },
    { id:'pc3-q3', type:'choice', src:'自编 · 依据教材第3章', stem:'<p>某反应 Δ<sub>r</sub>H<sub>m</sub><sup>°</sup> &lt; 0（放热），升高温度，其标准平衡常数 K<sup>°</sup>：</p>', options:['增大','减小','不变','先增大后减小'], answer:1,
      explain:'<p class="lead"><b>思路：</b>由范特霍夫方程，升温对 K 的影响取决于 ΔH 的符号。</p><ol><li>放热反应 ΔH &lt; 0；</li><li>升温使平衡向吸热方向（逆向）移动；</li><li>所以 K 减小。</li></ol><p class="ans"><b>答案：</b>B。</p><p><span class="k">记忆：</span>升温→平衡向吸热方向移动→吸热反应的 K 增大，放热反应的 K 减小。</p>' },
    { id:'pc3-q4', type:'calc', src:'自编 · 依据教材第3章', stem:'<p>反应 H<sub>2</sub>(g) + I<sub>2</sub>(g) ⇌ 2HI(g) 在某温度下达到平衡，测得平衡浓度 c(H<sub>2</sub>) = 0.20 mol·L<sup>-1</sup>，c(I<sub>2</sub>) = 0.20 mol·L<sup>-1</sup>，c(HI) = 1.60 mol·L<sup>-1</sup>。求该温度下的平衡常数 K<sub>c</sub>。</p>',
      answerText: 'K<sub>c</sub> = c<sup>2</sup>(HI)/[c(H<sub>2</sub>)·c(I<sub>2</sub>)] = 1.60<sup>2</sup>/(0.20×0.20) = <b>64</b>。',
      explain:'<p class="lead"><b>思路：</b>平衡常数表达式 = 生成物浓度幂之积 / 反应物浓度幂之积，幂指数等于化学计量数。</p><ol><li>HI 的系数为 2，所以分子是 c<sup>2</sup>(HI)；</li><li>H<sub>2</sub>、I<sub>2</sub> 系数均为 1，分母是 c(H<sub>2</sub>)·c(I<sub>2</sub>)；</li><li>代入：1.60<sup>2</sup>/(0.20×0.20) = 2.56/0.04 = 64。</li></ol><p class="ans"><b>答案：</b>K<sub>c</sub> = 64。</p>' },
    { id:'pc3-q5', type:'choice', src:'自编 · 依据教材第3章', stem:'<p>对于反应 CaCO<sub>3</sub>(s) ⇌ CaO(s) + CO<sub>2</sub>(g)，其标准平衡常数 K<sup>°</sup> 的表达式为：</p>', options:['K<sup>°</sup> = c(CaO)·p(CO<sub>2</sub>)/c(CaCO<sub>3</sub>)','K<sup>°</sup> = p(CO<sub>2</sub>)/p<sup>°</sup>','K<sup>°</sup> = 1/p(CO<sub>2</sub>)','K<sup>°</sup> = c(CaO)/c(CaCO<sub>3</sub>)'], answer:1,
      explain:'<p class="lead"><b>思路：</b>平衡常数表达式中，纯固体和纯液体不写入，只写气体（用 p/p<sup>°</sup>）和溶液中的溶质（用 c/c<sup>°</sup>）。</p><ol><li>CaCO<sub>3</sub>(s)、CaO(s) 都是纯固体，不写；</li><li>唯一的气体是 CO<sub>2</sub>，其相对分压为 p(CO<sub>2</sub>)/p<sup>°</sup>；</li><li>所以 K<sup>°</sup> = p(CO<sub>2</sub>)/p<sup>°</sup>。</li></ol><p class="ans"><b>答案：</b>B。</p><p><span class="warn">易错：</span>不要把固体浓度写进表达式；K<sup>°</sup> 无量纲，因为用的是相对分压。</p>' },
    { id:'pc3-q6', type:'calc', src:'自编 · 依据教材第3章', stem:'<p>某反应 Δ<sub>r</sub>H<sub>m</sub><sup>°</sup> = −100 kJ·mol<sup>-1</sup>，298 K 时 K<sup>°</sup> = 1.0×10<sup>10</sup>。求 398 K 时的 K<sup>°</sup>（近似认为 ΔH 不随温度变化）。</p>',
      answerText: 'ln(K<sub>2</sub>/K<sub>1</sub>) = −ΔH/R·(1/T<sub>2</sub> − 1/T<sub>1</sub>)<br>= −(−1.00×10<sup>5</sup>)/8.314 × (1/398 − 1/298) = −10.14；<br>K<sub>2</sub> = 1.0×10<sup>10</sup> × e<sup>−10.14</sup> ≈ <b>3.9×10<sup>5</sup></b>。',
      explain:'<p class="lead"><b>思路：</b>用范特霍夫方程联系两个温度下的 K。</p><ol><li>ΔH = −100 kJ·mol<sup>-1</sup> = −1.00×10<sup>5</sup> J·mol<sup>-1</sup>；</li><li>1/T<sub>2</sub> − 1/T<sub>1</sub> = 1/398 − 1/298 = 0.002513 − 0.003356 = −8.43×10<sup>-4</sup> K<sup>-1</sup>；</li><li>ln(K<sub>2</sub>/K<sub>1</sub>) = −(−1.00×10<sup>5</sup>)/8.314 × (−8.43×10<sup>-4</sup>) = −10.14；</li><li>K<sub>2</sub> = 1.0×10<sup>10</sup>×e<sup>−10.14</sup> = 1.0×10<sup>10</sup>×3.9×10<sup>-5</sup> = 3.9×10<sup>5</sup>。</li></ol><p class="ans"><b>答案：</b>约 3.9×10<sup>5</sup>。</p><p><span class="k">定性核对：</span>该反应放热（ΔH &lt; 0），升温平衡逆向移动，K 应减小；结果从 1.0×10<sup>10</sup> 降到 3.9×10<sup>5</sup>，与定性判断一致。若算出的 K 增大，说明符号代错了。</p>'
    }
  ]
},
{
  id: 'pc4', book: 'pc', no: '第4章', title: '第4章 化学反应速率', short: '化学反应速率', weak: false,
  tags: ['速率方程','活化能','阿伦尼乌斯','催化剂'],
  intro: '理解浓度、温度、催化剂对反应速率的影响，掌握速率方程和 Arrhenius 公式的简单计算。',
  links: ['pc2','pc3'],
  notes: [
    { id:'pc4-n1', h:'一、反应速率与速率方程', html:
      '<p><b>反应速率</b>：单位时间内反应物或生成物浓度的变化。对于 aA + bB → cC + dD，常用 v = −(1/a)d[A]/dt = (1/c)d[C]/dt 表示（瞬时速率）。</p>' +
      '<p><b>速率方程</b>（经验式）：<span class="formula-line">v = k·c<sub>A</sub><sup>m</sup>·c<sub>B</sub><sup>n</sup></span>m、n 为反应级数（由实验确定，不一定等于化学计量数），总反应级数 = m + n。k 为速率常数，与温度、催化剂有关，与浓度无关。</p>' +
      '<p><b>k 的单位</b>：零级 mol·L<sup>-1</sup>·s<sup>-1</sup>；一级 s<sup>-1</sup>；二级 L·mol<sup>-1</sup>·s<sup>-1</sup>。</p>' +
      '<div class="callout warn"><span class="co-t">易错</span>速率方程中的指数是实验测得的反应级数，不能直接从方程式系数读出（除非是基元反应）。</div>' },
    { id:'pc4-n2', h:'二、温度对速率的影响：Arrhenius 方程', html:
      '<p>温度升高，反应速率显著增大。阿伦尼乌斯方程：<span class="formula-line">k = A·e<sup>−E<sub>a</sub>/RT</sup></span>取对数：<span class="formula-line">ln k = ln A − E<sub>a</sub>/RT</span>两个温度下：<span class="formula-line">ln(k<sub>2</sub>/k<sub>1</sub>) = E<sub>a</sub>/R · (1/T<sub>1</sub> − 1/T<sub>2</sub>)</span>E<sub>a</sub> 为活化能（J·mol<sup>-1</sup>），A 为指前因子。E<sub>a</sub> 越大，速率对温度越敏感。</p>' },
    { id:'pc4-n3', h:'三、碰撞理论与过渡态理论', html:
      '<p><b>碰撞理论</b>：反应物分子必须相互碰撞才可能反应；只有能量足够高、取向合适的碰撞（有效碰撞）才能发生反应。活化分子：能量达到或超过活化能的分子。</p>' +
      '<p><b>过渡态理论</b>：反应物转化为产物要经过一个能量较高的过渡态（活化络合物），过渡态与反应物之间的能量差即活化能 E<sub>a</sub>。</p>' +
      '<p>升高温度：活化分子百分数增大 → 有效碰撞频率增大 → 速率加快。</p>' +
      '<div class="callout tip"><span class="co-t">结论</span>浓度增大 → 单位体积活化分子数增多；升温 → 活化分子百分数增大；催化剂 → 降低活化能，活化分子百分数增大。</div>' },
    { id:'pc4-n4', h:'四、催化剂', html:
      '<p>催化剂参与反应，改变反应途径，降低反应的活化能，从而加快反应速率。催化剂在反应前后质量和化学性质不变。</p>' +
      '<p>催化剂同等程度加快正、逆反应，不改变反应的 ΔH、ΔG 和平衡常数，不改变平衡位置。</p>' +
      '<p>催化剂具有选择性：不同反应需要不同催化剂；催化剂可能被杂质毒化（中毒）。</p>' }
  ],
  questions: [
    { id:'pc4-q1', type:'choice', src:'自编 · 依据教材第4章', stem:'<p>升高温度使化学反应速率加快，其主要原因是：</p>', options:['活化能降低','活化分子百分数增大','反应物浓度增大','平衡常数增大'], answer:1,
      explain:'<p class="lead"><b>思路：</b>温度升高给分子提供更多能量，使更多分子达到活化能。</p><ul><li>A：温度不改变活化能（活化能由反应本性决定）；</li><li>B：活化分子百分数增大，有效碰撞频率增加，速率加快，正确；</li><li>C：温度升高并不一定改变浓度（恒容条件下浓度不变）；</li><li>D：平衡常数只对特定反应随温度变化，且不一定增大。</li></ul><p class="ans"><b>答案：</b>B。</p>' },
    { id:'pc4-q2', type:'calc', src:'自编 · 依据教材第4章', stem:'<p>某反应活化能 E<sub>a</sub> = 80 kJ·mol<sup>-1</sup>，温度从 300 K 升高到 310 K，反应速率大约增大到原来的多少倍？</p>',
      answerText: 'ln(k<sub>2</sub>/k<sub>1</sub>) = E<sub>a</sub>/R·(1/T<sub>1</sub> − 1/T<sub>2</sub>)<br>= 80000/8.314 × (1/300 − 1/310) = 1.034；<br>k<sub>2</sub>/k<sub>1</sub> = e<sup>1.034</sup> ≈ <b>2.8 倍</b>。',
      explain:'<p class="lead"><b>思路：</b>用阿伦尼乌斯方程的两温度形式。</p><ol><li>E<sub>a</sub> = 80 kJ·mol<sup>-1</sup> = 8.00×10<sup>4</sup> J·mol<sup>-1</sup>；</li><li>1/300 − 1/310 = 0.003333 − 0.003226 = 1.075×10<sup>-4</sup> K<sup>-1</sup>；</li><li>ln(k<sub>2</sub>/k<sub>1</sub>) = (8.00×10<sup>4</sup>/8.314)×1.075×10<sup>-4</sup> = 1.034；</li><li>k<sub>2</sub>/k<sub>1</sub> = e<sup>1.034</sup> = 2.81。</li></ol><p class="ans"><b>答案：</b>约 2.8 倍。</p><p><span class="warn">易错：</span>公式中的 T 必须是热力学温度（K），且温度差对应的写法是 (1/T<sub>1</sub> − 1/T<sub>2</sub>)，符号不要写反。</p>' },
    { id:'pc4-q3', type:'choice', src:'自编 · 依据教材第4章', stem:'<p>关于催化剂，下列说法正确的是：</p>', options:['改变反应的焓变','降低反应的活化能','改变平衡常数','使平衡向正反应方向移动'], answer:1,
      explain:'<p class="lead"><b>思路：</b>催化剂改变反应途径，降低活化能，但不改变反应的热力学量。</p><ul><li>A：催化剂不改变始、终态，ΔH 不变；</li><li>B：降低活化能，正确；</li><li>C：平衡常数只与温度有关，催化剂不改变 K；</li><li>D：催化剂同等加快正、逆反应，平衡不移动。</li></ul><p class="ans"><b>答案：</b>B。</p>' },
    { id:'pc4-q4', type:'choice', src:'自编 · 依据教材第4章', stem:'<p>某反应速率方程为 v = k·c<sup>2</sup>(A)·c(B)，则该反应的总反应级数为：</p>', options:['1','2','3','4'], answer:2,
      explain:'<p class="lead"><b>思路：</b>总反应级数等于速率方程中各浓度项指数之和。</p><ol><li>A 的指数为 2；</li><li>B 的指数为 1；</li><li>总级数 = 2 + 1 = 3。</li></ol><p class="ans"><b>答案：</b>C。</p><p><span class="k">补充：</span>反应对 A 为二级、对 B 为一级，总级数为三级；速率常数 k 的单位为 L<sup>2</sup>·mol<sup>-2</sup>·s<sup>-1</sup>。</p>' },
    { id:'pc4-q5', type:'choice', src:'自编 · 依据教材第4章', stem:'<p>二级反应（v = k·c<sup>2</sup>）的速率常数 k 的单位是：</p>', options:['s<sup>-1</sup>','mol·L<sup>-1</sup>·s<sup>-1</sup>','L·mol<sup>-1</sup>·s<sup>-1</sup>','L<sup>2</sup>·mol<sup>-2</sup>·s<sup>-1</sup>'], answer:2,
      explain:'<p class="lead"><b>思路：</b>由 v = k·c<sup>2</sup> 反推 k 的单位。</p><ol><li>v 的单位：mol·L<sup>-1</sup>·s<sup>-1</sup>；</li><li>c<sup>2</sup> 的单位：mol<sup>2</sup>·L<sup>-2</sup>；</li><li>k = v/c<sup>2</sup>：单位 = (mol·L<sup>-1</sup>·s<sup>-1</sup>)/(mol<sup>2</sup>·L<sup>-2</sup>) = L·mol<sup>-1</sup>·s<sup>-1</sup>。</li></ol><p class="ans"><b>答案：</b>C。</p><p><span class="k">一般规律：</span>n 级反应的 k 单位为 (mol·L<sup>-1</sup>)<sup>1−n</sup>·s<sup>-1</sup>。</p>' },
    { id:'pc4-q6', type:'choice', src:'自编 · 依据教材第4章', stem:'<p>下列关于基元反应的说法正确的是：</p>', options:['基元反应就是一步完成的反应','基元反应的速率方程可直接由化学计量数写出','基元反应的分子数可以是任意值','所有反应都是基元反应'], answer:0,
      explain:'<p class="lead"><b>思路：</b>基元反应是指反应物分子一次碰撞（一步）直接转化为产物的反应，没有中间产物。</p><ul><li>A：正确；</li><li>B：基元反应的速率方程可由质量作用定律直接写出，但这里表述不完整（还要求无中间步骤），A 更准确；</li><li>C：基元反应的分子数通常为 1、2，三分子反应极少，不能是任意值；</li><li>D：大多数反应是分步进行的复杂反应，并非基元反应。</li></ul><p class="ans"><b>答案：</b>A。</p>' }
  ]
},
{
  id: 'pc5', book: 'pc', no: '第5章', title: '第5章 原子结构', short: '原子结构', weak: false,
  tags: ['量子数','电子排布','周期律','能级交错'],
  intro: '从量子数出发理解原子轨道，掌握多电子原子电子排布规则与元素周期律。',
  links: ['pc6'],
  notes: [
    { id:'pc5-n1', h:'一、微观粒子的运动特征', html:
      '<p><b>量子化</b>：微观粒子的能量、角动量等只能取分立的数值。氢原子光谱是线状光谱，说明原子能量量子化。</p>' +
      '<p><b>波粒二象性</b>：光既具有波动性又具有粒子性；电子等微观粒子也具有波粒二象性。德布罗意关系：<span class="formula-line">λ = h/(mv)</span>h 为普朗克常数（6.626×10<sup>-34</sup> J·s）。</p>' +
      '<p><b>测不准原理</b>：微观粒子的位置和动量不能同时准确测定：Δx·Δp ≥ h/(4π)。因此不能用经典轨道描述电子运动，只能用<b>概率</b>描述。</p>' },
    { id:'pc5-n2', h:'二、波函数与量子数', html:
      '<p>波函数 ψ 是描述电子运动状态的数学函数，|ψ|<sup>2</sup> 表示电子在某处出现的概率密度。波函数由三个量子数决定：</p>' +
      '<table><tr><th>量子数</th><th>符号</th><th>取值</th><th>意义</th></tr>' +
      '<tr><td>主量子数</td><td>n</td><td>1, 2, 3…</td><td>电子层，决定轨道能量（单电子原子）和大小</td></tr>' +
      '<tr><td>角量子数</td><td>l</td><td>0, 1, …, n−1</td><td>亚层（s、p、d、f），决定轨道形状</td></tr>' +
      '<tr><td>磁量子数</td><td>m</td><td>0, ±1, …, ±l</td><td>轨道在空间的取向，共 2l+1 个</td></tr>' +
      '<tr><td>自旋量子数</td><td>m<sub>s</sub></td><td>±1/2</td><td>电子自旋方向</td></tr></table>' +
      '<p>n 给定，轨道总数 = n<sup>2</sup>；最多容纳电子数 = 2n<sup>2</sup>。</p>' +
      '<div class="callout tip"><span class="co-t">示例</span>n = 3、l = 2 对应 3d 亚层，m 可取 −2、−1、0、+1、+2，共 5 个轨道；n=3 时共有 3s、3p、3d 三个亚层，轨道数 1+3+5=9。</div>' },
    { id:'pc5-n3', h:'三、多电子原子结构与电子排布', html:
      '<p>多电子原子中，电子之间相互排斥，存在<b>屏蔽效应</b>：内层电子削弱外层电子受到的核吸引力；用有效核电荷 Z<sub>eff</sub> 表示。同一能级组中，能级顺序为 ns &lt; np &lt; nd &lt; nf；同时存在<b>能级交错</b>，如 E(4s) &lt; E(3d)。</p>' +
      '<p><b>电子排布三原则</b>：</p><ul>' +
      '<li><b>能量最低原理</b>：电子优先占据能量最低的轨道；</li>' +
      '<li><b>泡利不相容原理</b>：同一轨道最多容纳 2 个自旋相反的电子；</li>' +
      '<li><b>洪特规则</b>：电子排布到简并轨道时，优先单独占据且自旋平行；半充满、全充满状态较稳定。</li></ul>' +
      '<p><b>构造原理</b>（近似能级顺序）：1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p…</p>' +
      '<div class="callout example"><span class="co-t">例题</span>Fe（Z=26）的基态电子排布：1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>6</sup> 3d<sup>6</sup> 4s<sup>2</sup>（注意 4s 写在 3d 前，但失电子时先失 4s）。</div>' },
    { id:'pc5-n4', h:'四、元素周期律', html:
      '<p><b>周期</b>：电子层数相同的元素组成一个周期（共 7 个周期）。<b>族</b>：价电子构型相似的元素组成一列（主族、副族、Ⅷ族、0族）。</p>' +
      '<p><b>原子半径</b>：同周期从左到右减小（核电荷增加，吸引力增强）；同主族从上到下增大（电子层数增加）。</p>' +
      '<p><b>第一电离能 I<sub>1</sub></b>：气态原子失去一个电子所需的最小能量。同周期总体增大，但ⅡA、ⅤA 出现反常（全充满、半充满稳定）。同主族从上到下减小。</p>' +
      '<p><b>电负性</b>：元素原子在分子中吸引电子的能力。同周期从左到右增大，同主族从上到下减小；F 最大（4.0）。</p>' },
    { id:'pc5-n5', h:'五、分区与价电子构型', html:
      '<p>根据价电子构型，元素周期表分为 s 区（ⅠA、ⅡA）、p 区（ⅢA~ⅦA、0族）、d 区（ⅢB~Ⅷ）、ds 区（ⅠB、ⅡB）、f 区（镧系、锕系）。</p>' +
      '<table><tr><th>区</th><th>价电子构型</th><th>典型元素</th></tr>' +
      '<tr><td>s</td><td>ns<sup>1~2</sup></td><td>Na、Mg</td></tr>' +
      '<tr><td>p</td><td>ns<sup>2</sup>np<sup>1~6</sup></td><td>Al、Cl</td></tr>' +
      '<tr><td>d</td><td>(n−1)d<sup>1~10</sup>ns<sup>1~2</sup></td><td>Fe、Cu、Zn</td></tr>' +
      '<tr><td>ds</td><td>(n−1)d<sup>10</sup>ns<sup>1~2</sup></td><td>Ag、Hg</td></tr>' +
      '<tr><td>f</td><td>(n−2)f<sup>0~14</sup>…</td><td>镧系、锕系</td></tr></table>' }
  ],
  questions: [
    { id:'pc5-q1', type:'choice', src:'自编 · 依据教材第5章', stem:'<p>主量子数 n = 3、角量子数 l = 2 的原子轨道是：</p>', options:['3s','3p','3d','3f'], answer:2,
      explain:'<p class="lead"><b>思路：</b>l = 0, 1, 2, 3 分别对应 s、p、d、f 轨道。</p><ol><li>l = 2 → d 轨道；</li><li>n = 3 → 第 3 电子层；</li><li>所以是 3d 轨道。</li></ol><p class="ans"><b>答案：</b>C。</p><p><span class="k">补充：</span>3d 亚层有 2l+1 = 5 个轨道，最多容纳 10 个电子。</p>' },
    { id:'pc5-q2', type:'choice', src:'自编 · 依据教材第5章', stem:'<p>下列基态原子电子排布中，违反洪特规则的是：</p>', options:['N：2p<sup>3</sup> 的三个电子分占三个 p 轨道且自旋平行','O：2p<sup>4</sup> 中有两个 p 轨道各占一个电子，另一个 p 轨道占两个自旋相反电子','C：2p<sup>2</sup> 的两个电子挤在同一个 p 轨道','Ne：2p<sup>6</sup> 全部充满'], answer:2,
      explain:'<p class="lead"><b>思路：</b>洪特规则要求电子在简并轨道上优先单独占据、自旋平行。</p><ul><li>A：符合洪特规则；</li><li>B：O 的 2p<sup>4</sup> 排布为 ↑↓ ↑ ↑，符合；</li><li>C：C 的 2p<sup>2</sup> 应为 ↑ ↑ 分占两个轨道，挤在一个轨道违反洪特规则（同时违反能量最低）；</li><li>D：2p<sup>6</sup> 全充满，符合。</li></ul><p class="ans"><b>答案：</b>C。</p>' },
    { id:'pc5-q3', type:'choice', src:'自编 · 依据教材第5章', stem:'<p>某元素的基态原子价电子构型为 3d<sup>5</sup>4s<sup>1</sup>，该元素是：</p>', options:['Mn','Cr','Fe','Cu'], answer:1,
      explain:'<p class="lead"><b>思路：</b>先看周期和族：3d 表示第四周期，价电子 3d<sup>5</sup>4s<sup>1</sup> 共 6 个价电子，属于ⅥB族。</p><ol><li>Mn 的价电子构型为 3d<sup>5</sup>4s<sup>2</sup>；</li><li>Cr 为 3d<sup>5</sup>4s<sup>1</sup>（半充满较稳定）；</li><li>Fe 为 3d<sup>6</sup>4s<sup>2</sup>；</li><li>Cu 为 3d<sup>10</sup>4s<sup>1</sup>（全充满较稳定）。</li></ol><p class="ans"><b>答案：</b>B（Cr）。</p><p><span class="warn">易错：</span>Cr、Cu 的“反常”排布正是半充满、全充满更稳定的体现，考试常考。</p>' },
    { id:'pc5-q4', type:'choice', src:'自编 · 依据教材第5章', stem:'<p>下列元素中，第一电离能最大的是：</p>', options:['B','C','N','O'], answer:2,
      explain:'<p class="lead"><b>思路：</b>同周期从左到右第一电离能总体增大，但ⅡA 和 ⅤA 因全充满、半充满而出现反常。</p><ol><li>第二周期顺序：B &lt; C &lt; O &lt; N；</li><li>N 的 2p 轨道为半充满（2p<sup>3</sup>），较稳定，第一电离能大于 O；</li><li>所以最大的是 N。</li></ol><p class="ans"><b>答案：</b>C。</p><p><span class="k">记忆：</span>同周期第一电离能“锯齿状”变化：Li&lt;B&lt;Be&lt;C&lt;O&lt;N&lt;F&lt;Ne。</p>' },
    { id:'pc5-q5', type:'fill', src:'自编 · 依据教材第5章', stem:'<p>写出 Fe（Z = 26）基态原子的电子排布式（用 [Ar] 表示也可）。</p>',
      answerText: '1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>6</sup> 3d<sup>6</sup> 4s<sup>2</sup>（或 [Ar] 3d<sup>6</sup> 4s<sup>2</sup>）。',
      explain:'<p class="lead"><b>思路：</b>按构造原理顺序填充电子，注意 4s 先于 3d 填充。</p><ol><li>Ar 为 18 号，电子排布 [Ar]；</li><li>剩余 26 − 18 = 8 个电子：先填 4s<sup>2</sup>，再填 3d<sup>6</sup>；</li><li>Fe：[Ar] 3d<sup>6</sup> 4s<sup>2</sup>。</li></ol><p class="ans"><b>答案：</b>1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>6</sup> 3d<sup>6</sup> 4s<sup>2</sup>。</p><p><span class="warn">易错：</span>书写时按电子层顺序写 3d 在前、4s 在后；但 Fe 失电子生成 Fe<sup>2+</sup> 时先失 4s 电子，得 3d<sup>6</sup>。</p>' },
    { id:'pc5-q6', type:'choice', src:'自编 · 依据教材第5章', stem:'<p>下列元素中，原子半径最大的是：</p>', options:['Na','Mg','K','Ca'], answer:2,
      explain:'<p class="lead"><b>思路：</b>比较原子半径：先看电子层数（层数越多半径越大），再看核电荷。</p><ol><li>Na、Mg 在第 3 周期；K、Ca 在第 4 周期，电子层数多，半径更大；</li><li>同周期从左到右半径减小：K &gt; Ca；</li><li>所以最大的是 K。</li></ol><p class="ans"><b>答案：</b>C。</p>' }
  ]
},
{
  id: 'pc6', book: 'pc', no: '第6章', title: '第6章 化学键与分子结构', short: '化学键与分子结构', weak: false,
  tags: ['杂化轨道','价键理论','分子轨道','氢键','分子极性'],
  intro: '掌握离子键、共价键、杂化轨道理论、分子轨道理论简介及分子间作用力与氢键。',
  links: ['pc5','pc10'],
  notes: [
    { id:'pc6-n1', h:'一、离子键与离子晶体', html:
      '<p><b>离子键</b>：阴、阳离子之间通过静电作用形成的化学键。没有方向性、没有饱和性。</p>' +
      '<p><b>离子晶体</b>：由离子键构成的晶体，熔点、沸点较高，硬而脆，熔融或溶于水能导电。晶格能越大，离子晶体越稳定（熔点越高）。</p>' +
      '<p><b>离子极化</b>：阳离子极化能力强（半径小、电荷高）、阴离子变形性大（半径大），会使离子键向共价键过渡，如 AgCl、AgBr、AgI 溶解度依次减小。</p>' },
    { id:'pc6-n2', h:'二、共价键与价键理论', html:
      '<p><b>价键理论要点</b>：</p><ul><li>两原子各有一个自旋相反的未成对电子，可配对形成共价键；</li><li>共价键有<b>饱和性</b>（未成对电子数决定成键数）和<b>方向性</b>（原子轨道最大重叠方向）；</li><li>按重叠方式分为 σ 键（头碰头，轴对称）和 π 键（肩并肩，镜面对称）。</li></ul>' +
      '<p><b>键参数</b>：键长、键能、键角、键的极性。键能越大，键越牢固。</p>' },
    { id:'pc6-n3', h:'三、杂化轨道理论', html:
      '<p>成键时中心原子的若干能量相近的原子轨道重新组合，形成能量、形状、方向不同的一组新轨道，即杂化轨道。杂化轨道的数目等于参与杂化的原子轨道数。</p>' +
      '<table><tr><th>杂化类型</th><th>杂化轨道数</th><th>空间构型</th><th>键角</th><th>实例</th></tr>' +
      '<tr><td>sp</td><td>2</td><td>直线形</td><td>180°</td><td>BeCl<sub>2</sub>、CO<sub>2</sub></td></tr>' +
      '<tr><td>sp<sup>2</sup></td><td>3</td><td>平面三角形</td><td>120°</td><td>BF<sub>3</sub>、C<sub>2</sub>H<sub>4</sub></td></tr>' +
      '<tr><td>sp<sup>3</sup></td><td>4</td><td>正四面体</td><td>109.5°</td><td>CH<sub>4</sub>、NH<sub>4</sub><sup>+</sup></td></tr>' +
      '<tr><td>sp<sup>3</sup>（不等性）</td><td>4</td><td>三角锥 / V形</td><td>107° / 104.5°</td><td>NH<sub>3</sub> / H<sub>2</sub>O</td></tr></table>' +
      '<div class="callout tip"><span class="co-t">判断方法</span>价层电子对数 = (中心原子价电子数 + 配体提供电子数 ± 离子电荷)/2；据此判断杂化类型和空间构型。孤对电子会压缩键角（如 CH<sub>4</sub> 109.5° &gt; NH<sub>3</sub> 107° &gt; H<sub>2</sub>O 104.5°）。</div>' },
    { id:'pc6-n4', h:'四、分子轨道理论简介', html:
      '<p>分子轨道由原子轨道线性组合而成，包括成键轨道（能量较低）和反键轨道（能量较高）。电子按能量最低、泡利原理、洪特规则填入分子轨道。</p>' +
      '<p><b>键级</b> = (成键电子数 − 反键电子数)/2。键级越大，键越强。O<sub>2</sub> 的分子轨道中有 2 个未成对电子，表现为顺磁性（这是价键理论无法解释的）。</p>' +
      '<p>第二周期同核双原子分子轨道能级顺序（O<sub>2</sub>、F<sub>2</sub>）：σ2s &lt; σ*2s &lt; σ2p &lt; π2p &lt; π*2p &lt; σ*2p。</p>' },
    { id:'pc6-n5', h:'五、分子极性、分子间力与氢键', html:
      '<p><b>分子极性</b>：由键的极性和分子构型共同决定。CO<sub>2</sub>、BF<sub>3</sub>、CH<sub>4</sub> 键有极性但分子无极性（对称）；H<sub>2</sub>O、NH<sub>3</sub> 为极性分子。</p>' +
      '<p><b>分子间作用力</b>（范德华力）：取向力（极性分子间）、诱导力（极性—非极性）、色散力（所有分子间）。分子间力比化学键弱得多，但影响熔点、沸点、溶解度。</p>' +
      '<p><b>氢键</b>：与电负性大的原子（N、O、F）相连的 H 与另一分子中电负性大的原子之间的作用，表示为 X—H···Y。氢键使沸点反常升高（如 H<sub>2</sub>O、NH<sub>3</sub>、HF），冰的密度比水小也与氢键有关。</p>' +
      '<div class="callout example"><span class="co-t">比较沸点</span>H<sub>2</sub>O &gt; H<sub>2</sub>S（氢键）；HF &gt; HCl（氢键）；NH<sub>3</sub> &gt; PH<sub>3</sub>（氢键）。</div>' }
  ],
  questions: [
    { id:'pc6-q1', type:'choice', src:'自编 · 依据教材第6章', stem:'<p>NH<sub>3</sub> 分子中 N 原子的杂化类型和分子的空间构型分别是：</p>', options:['sp<sup>3</sup>，平面三角形','sp<sup>3</sup> 不等性，三角锥形','sp<sup>2</sup>，V形','sp<sup>3</sup>，正四面体'], answer:1,
      explain:'<p class="lead"><b>思路：</b>NH<sub>3</sub> 中心 N 有 3 个 σ 键和 1 对孤对电子，价层电子对数为 4，采取 sp<sup>3</sup> 杂化。</p><ol><li>4 个杂化轨道中有 1 个被孤对电子占据，属于不等性 sp<sup>3</sup> 杂化；</li><li>孤对电子压缩键角（107°），分子构型为三角锥形；</li><li>N 上孤对电子还可作为配体（与 <span class="wikilink" data-link="pc10">配位化合物</span> 联系）。</li></ol><p class="ans"><b>答案：</b>B。</p><p><span class="warn">易错：</span>NH<sub>3</sub> 的电子对构型是四面体，但分子构型（只看原子位置）是三角锥形。</p>' },
    { id:'pc6-q2', type:'choice', src:'自编 · 依据教材第6章', stem:'<p>下列分子中，键角最大的是：</p>', options:['H<sub>2</sub>O','NH<sub>3</sub>','CH<sub>4</sub>','CO<sub>2</sub>'], answer:3,
      explain:'<p class="lead"><b>思路：</b>比较中心原子杂化类型和孤对电子数。</p><ul><li>CO<sub>2</sub>：sp 杂化，直线形，键角 180°；</li><li>CH<sub>4</sub>：sp<sup>3</sup>，正四面体，109.5°；</li><li>NH<sub>3</sub>：sp<sup>3</sup> 不等性，107°；</li><li>H<sub>2</sub>O：sp<sup>3</sup> 不等性，2 对孤对电子，104.5°。</li></ul><p class="ans"><b>答案：</b>D（180°）。</p><p><span class="k">规律：</span>孤对电子越多，对成键电子对排斥越大，键角越小。</p>' },
    { id:'pc6-q3', type:'choice', src:'自编 · 依据教材第6章', stem:'<p>关于 O<sub>2</sub> 分子的分子轨道描述，正确的是：</p>', options:['键级为 2，具有顺磁性','键级为 2，具有反磁性','键级为 1，具有顺磁性','键级为 3，具有反磁性'], answer:0,
      explain:'<p class="lead"><b>思路：</b>O<sub>2</sub> 共有 12 个价电子，按分子轨道能级顺序填入：σ2s<sup>2</sup> σ*2s<sup>2</sup> σ2p<sup>2</sup> π2p<sup>4</sup> π*2p<sup>2</sup>。</p><ol><li>成键电子数 = 2 + 2 + 4 = 8，反键电子数 = 2 + 2 = 4；</li><li>键级 = (8 − 4)/2 = 2；</li><li>π*2p 有 2 个电子，按洪特规则分占两个轨道、自旋平行，所以有 2 个未成对电子，呈顺磁性。</li></ol><p class="ans"><b>答案：</b>A。</p>' },
    { id:'pc6-q4', type:'choice', src:'自编 · 依据教材第6章', stem:'<p>下列物质中，分子间能形成氢键的是：</p>', options:['CH<sub>4</sub>','H<sub>2</sub>S','HF','HCl'], answer:2,
      explain:'<p class="lead"><b>思路：</b>形成氢键的条件：H 与电负性大、半径小的 N、O、F 原子相连。</p><ul><li>CH<sub>4</sub>：C 的电负性不够大，不能形成氢键；</li><li>H<sub>2</sub>S：S 的电负性较小，不能形成氢键；</li><li>HF：F 电负性最大，能形成强氢键；</li><li>HCl：Cl 电负性不够大，不能形成氢键。</li></ul><p class="ans"><b>答案：</b>C。</p>' },
    { id:'pc6-q5', type:'choice', src:'自编 · 依据教材第6章', stem:'<p>下列物质中，熔点最高的是：</p>', options:['NaCl','CO<sub>2</sub>(s)','H<sub>2</sub>O(s)','SiO<sub>2</sub>'], answer:3,
      explain:'<p class="lead"><b>思路：</b>比较晶体类型：原子晶体 &gt; 离子晶体 &gt; 分子晶体（一般）。</p><ul><li>NaCl：离子晶体，熔点约 801 ℃；</li><li>CO<sub>2</sub>(s)、H<sub>2</sub>O(s)：分子晶体，熔点低；</li><li>SiO<sub>2</sub>：原子晶体（共价网络），熔点约 1710 ℃，最高。</li></ul><p class="ans"><b>答案：</b>D。</p>' },
    { id:'pc6-q6', type:'fill', src:'自编 · 依据教材第6章', stem:'<p>BF<sub>3</sub> 分子中 B 原子的杂化类型是 ______，分子空间构型是 ______，键角约为 ______。</p>',
      answerText: 'sp<sup>2</sup> 杂化；平面三角形；120°。',
      explain:'<p class="lead"><b>思路：</b>BF<sub>3</sub> 中 B 为第ⅢA族，价电子数 3，与 3 个 F 形成 3 个 σ 键，无孤对电子。</p><ol><li>价层电子对数 = 3，采取 sp<sup>2</sup> 杂化；</li><li>3 个杂化轨道指向平面三角形的三个顶点；</li><li>键角 120°，分子为平面三角形，是非极性分子。</li></ol><p class="ans"><b>答案：</b>sp<sup>2</sup>；平面三角形；120°。</p>' }
  ]
}
];
