/* 定量分析简明教程（第3版）第5—8章：知识笔记 + 教材习题（含新增选择题与详细解析） */
CHAPTERS.push(
{
  id: 'dl5', book: 'dl', no: '第5章', title: '第5章 配位滴定法', short: '配位滴定', weak: true,
  tags: ['EDTA','条件稳定常数','酸效应','金属指示剂','水的硬度'],
  intro: '以 EDTA 为代表，掌握配位滴定的条件稳定常数、酸效应、金属指示剂和滴定方式，重点是“pH 控制”。',
  links: ['pc8','pc10','dl2','dl3'],
  notes: [
    { id:'dl5-n1', h:'一、EDTA 与配位滴定', html:
      '<p><b>EDTA</b>（乙二胺四乙酸，H<sub>4</sub>Y）是六齿配体，与大多数金属离子按 <b>1:1</b> 形成稳定的螯合物（Y<sup>4-</sup> 与 M<sup>n+</sup> 配位）。</p>' +
      '<p>配位反应：M<sup>n+</sup> + Y<sup>4-</sup> ⇌ MY<sup>n−4</sup>，稳定常数 <span class="formula-line">K<sub>f</sub> = [MY]/([M][Y])</span>常见 lgK<sub>f</sub>：Ca<sup>2+</sup> 10.7、Mg<sup>2+</sup> 8.7、Zn<sup>2+</sup> 16.5、Cu<sup>2+</sup> 18.8、Fe<sup>3+</sup> 25.1、Ni<sup>2+</sup> 18.62、Mn<sup>2+</sup> 13.87。</p>' +
      '<p>EDTA 的特点：配位能力强、形成的螯合物稳定、多数按 1:1 配位、水溶性好、与无色金属离子生成无色配合物（便于指示剂显色）。</p>' },
    { id:'dl5-n2', h:'二、酸效应与条件稳定常数', html:
      '<p><b>酸效应</b>：H<sup>+</sup> 与 Y<sup>4-</sup> 结合成各级质子化形式（HY<sup>3-</sup>、H<sub>2</sub>Y<sup>2-</sup> 等），使游离 Y<sup>4-</sup> 浓度降低。用酸效应系数 α<sub>Y(H)</sub> 表示：<span class="formula-line">α<sub>Y(H)</sub> = c<sub>Y</sub>/[Y<sup>4-</sup>] ≥ 1</span>pH 越低，α<sub>Y(H)</sub> 越大，酸效应越严重。</p>' +
      '<p><b>条件稳定常数</b>：<span class="formula-line">K′<sub>f</sub> = K<sub>f</sub>/α<sub>Y(H)</sub>（只考虑酸效应时）</span>lg K′<sub>f</sub> = lg K<sub>f</sub> − lg α<sub>Y(H)</sub>。</p>' +
      '<p><b>准确滴定判据</b>：一般要求 <b>c·K′<sub>f</sub> ≥ 1.0×10<sup>6</sup></b>（终点误差 0.1%）。由此可求最低 pH（酸效应曲线）。</p>' +
      '<p>同时 pH 不能太高，否则金属离子水解生成氢氧化物沉淀；实际滴定需在“最低 pH ~ 水解 pH”之间选择。</p>' +
      '<div class="callout example"><span class="co-t">例</span>pH 5 时 MgY<sup>2-</sup>：lgK<sub>f</sub> = 8.7，α<sub>Y(H)</sub> ≈ 4.0×10<sup>6</sup>（lg = 6.60），lgK′ = 2.1，K′ ≈ 124；c = 0.02 时 cK′ = 2.5 ≪ 10<sup>6</sup>，不能准确滴定。pH 10 时 α<sub>Y(H)</sub> ≈ 3.2，lgK′ = 8.2，K′ ≈ 1.6×10<sup>8</sup>，cK′ ≈ 3.1×10<sup>6</sup>，可以准确滴定。</div>' },
    { id:'dl5-n3', h:'三、金属指示剂', html:
      '<p><b>原理</b>：金属指示剂（In）本身是一种配位剂，与金属离子形成有色配合物 MIn，颜色与游离 In 不同。滴定前加入 In，溶液呈 MIn 的颜色；达到计量点时，EDTA 夺取 M，释放出 In，颜色改变指示终点。</p>' +
      '<p><b>条件</b>：① MIn 与 In 颜色有明显区别；② MIn 的稳定性要适当（K′<sub>MIn</sub> 小于 K′<sub>MY</sub>，但也不能太小）；③ 指示剂与金属离子反应要快、可逆。</p>' +
      '<p><b>常用指示剂</b>：铬黑 T（EBT，pH 10，测 Ca<sup>2+</sup>、Mg<sup>2+</sup>、Zn<sup>2+</sup>）；二甲酚橙（XO，pH &lt; 6，测 Bi<sup>3+</sup>、Pb<sup>2+</sup>、Zn<sup>2+</sup>）；钙指示剂（pH 12~13 测 Ca<sup>2+</sup>）。</p>' +
      '<p><b>封闭与僵化</b>：某些离子与指示剂形成太稳定的配合物，置换不出来，使指示剂“封闭”；MIn 难溶于水或形成胶体，使终点变色缓慢，称“僵化”。可加掩蔽剂或换指示剂解决。</p>' },
    { id:'dl5-n4', h:'四、滴定方式与 EDTA 标准溶液', html:
      '<p><b>直接滴定</b>：满足 cK′ ≥ 10<sup>6</sup> 且无封闭时，直接用 EDTA 滴定金属离子。</p>' +
      '<p><b>返滴定</b>：加入过量 EDTA，用另一金属离子标准溶液（如 Zn<sup>2+</sup>）回滴剩余 EDTA（如测 Al<sup>3+</sup>）。</p>' +
      '<p><b>置换滴定</b>：利用配位能力差异，如用 [Ni(CN)<sub>4</sub>]<sup>2-</sup> 置换出 Ag<sup>+</sup> 等。</p>' +
      '<p><b>间接滴定</b>：如测 K<sup>+</sup> 时先沉淀为 K<sub>2</sub>Na[Co(ONO)<sub>6</sub>]，再用 EDTA 滴定 Co<sup>2+</sup>。</p>' +
      '<p><b>EDTA 标准溶液</b>：常用 EDTA 二钠盐 Na<sub>2</sub>H<sub>2</sub>Y·2H<sub>2</sub>O 配制（M = 372.24 g·mol<sup>-1</sup>），浓度约 0.01~0.05 mol·L<sup>-1</sup>；用 ZnO、Zn、CaCO<sub>3</sub>、MgSO<sub>4</sub>·7H<sub>2</sub>O 等基准物标定。</p>' },
    { id:'dl5-n5', h:'五、应用：水的总硬度', html:
      '<p><b>总硬度</b>：水中 Ca<sup>2+</sup>、Mg<sup>2+</sup> 的总量。测定：取水样，加 NH<sub>3</sub>–NH<sub>4</sub>Cl 缓冲溶液调 pH ≈ 10，以铬黑 T 为指示剂，用 EDTA 标准溶液滴定至溶液由酒红色变为纯蓝色。</p>' +
      '<p>计量关系：n(Ca<sup>2+</sup> + Mg<sup>2+</sup>) = n(EDTA)（1:1）。</p>' +
      '<p>表示方法：mmol·L<sup>-1</sup>（以 CaCO<sub>3</sub> 计）；mg·L<sup>-1</sup>（CaCO<sub>3</sub>）；德国度 °dH（1 mmol·L<sup>-1</sup> ≈ 5.6 °dH）。</p>' +
      '<div class="callout tip"><span class="co-t">注意</span>测定 Ca<sup>2+</sup> 单独含量时，调 pH ≥ 12（Mg<sup>2+</sup> 生成 Mg(OH)<sub>2</sub> 沉淀），用钙指示剂；测总量则 pH ≈ 10。</div>' }
  ],
  questions: [
    { id:'dl5-1', type:'calc', src:'教材第5章 习题 5-1',
      stem:'<p>计算 pH = 4.50 时，用 c(H<sub>2</sub>Y<sup>2-</sup>) = 0.02000 mol·L<sup>-1</sup> EDTA 溶液滴定 0.02000 mol·L<sup>-1</sup> NiCl<sub>2</sub> 溶液达化学计量点时 pNi 值。（lgK<sub>f</sub>(NiY<sup>2-</sup>) = 18.62；pH 4.50 时 α<sub>Y(H)</sub> ≈ 3.9×10<sup>7</sup>）</p>',
      answerText: 'K′<sub>f</sub> = K<sub>f</sub>/α<sub>Y(H)</sub> = 10<sup>18.62</sup>/(3.9×10<sup>7</sup>) = <b>1.1×10<sup>11</sup></b>；<br>计量点时溶液体积加倍：c(NiY<sup>2-</sup>) ≈ 0.01000 mol·L<sup>-1</sup>；<br>[Ni<sup>2+</sup>] = √(c(NiY<sup>2-</sup>)/K′<sub>f</sub>) = √(0.01000/(1.1×10<sup>11</sup>)) = 3.0×10<sup>-7</sup> mol·L<sup>-1</sup>；<br><b>pNi = −lg(3.0×10<sup>-7</sup>) = 6.52</b>。',
      explain:'<p class="lead"><b>思路：</b>先由酸效应系数求条件稳定常数，再按计量点时 c(NiY) 和 K′ 求游离 Ni<sup>2+</sup>。</p><ol><li>K′<sub>f</sub> = K<sub>f</sub>/α<sub>Y(H)</sub> = 10<sup>18.62</sup>/3.9×10<sup>7</sup> = 4.17×10<sup>18</sup>/3.9×10<sup>7</sup> = 1.07×10<sup>11</sup>。</li><li>等浓度等体积混合，计量点时 NiY<sup>2-</sup> 浓度 = 0.02000/2 = 0.01000 mol·L<sup>-1</sup>。</li><li>计量点时，过量的 EDTA 与游离 Ni<sup>2+</sup> 浓度相等（近似），设 [Ni<sup>2+</sup>] = x，则 K′<sub>f</sub> = [NiY]/(x·x) = 0.01000/x<sup>2</sup>，x = √(0.01000/1.07×10<sup>11</sup>) = 3.06×10<sup>-7</sup> mol·L<sup>-1</sup>。</li><li>pNi = −lg(3.06×10<sup>-7</sup>) = 6.51。</li></ol><p class="ans"><b>答案：</b>pNi ≈ 6.51。</p><p><span class="warn">易错：</span>计量点时体积加倍，浓度减半；[Ni<sup>2+</sup>] 与游离 EDTA 浓度近似相等（因为二者按 1:1 生成配合物）。</p>' },
    { id:'dl5-2', type:'calc', src:'教材第5章 习题 5-2',
      stem:'<p>计算 pH = 5.00 时，Mg<sup>2+</sup> 与 EDTA 形成的配合物的条件稳定常数是多少？此时 Mg<sup>2+</sup> 能否用 EDTA 准确滴定？当 pH = 10.00 时，情况如何？（lgK<sub>f</sub>(MgY<sup>2-</sup>) = 8.7；pH 5.00 时 α<sub>Y(H)</sub> ≈ 4.0×10<sup>6</sup>，pH 10.00 时 α<sub>Y(H)</sub> ≈ 3.2；c = 0.02 mol·L<sup>-1</sup>）</p>',
      answerText: 'pH = 5.00：K′<sub>f</sub> = K<sub>f</sub>/α<sub>Y(H)</sub> = 10<sup>8.7</sup>/(4.0×10<sup>6</sup>) = <b>1.2×10<sup>2</sup></b>；<br>c·K′<sub>f</sub> = 0.02×1.2×10<sup>2</sup> = 2.5 < 1.0×10<sup>6</sup>，<b>不能准确滴定</b>；<br>pH = 10.00：K′<sub>f</sub> = 10<sup>8.7</sup>/3.2 = <b>1.6×10<sup>8</sup></b>；<br>c·K′<sub>f</sub> = 0.02×1.6×10<sup>8</sup> = 3.1×10<sup>6</sup> > 1.0×10<sup>6</sup>，<b>可以准确滴定</b>。',
      explain:'<p class="lead"><b>思路：</b>酸效应使 EDTA 与金属离子的实际配位能力下降，用条件稳定常数 K′<sub>f</sub> = K<sub>f</sub>/α<sub>Y(H)</sub> 衡量，再用 c·K′<sub>f</sub> ≥ 1.0×10<sup>6</sup> 判断能否准确滴定。</p><ol><li>pH 5.00：K′<sub>f</sub> = 10<sup>8.7</sup>/4.0×10<sup>6</sup> = 5.01×10<sup>8</sup>/4.0×10<sup>6</sup> = 1.25×10<sup>2</sup>；c·K′ = 0.02×125 = 2.5 ≪ 10<sup>6</sup>，不能准确滴定（突跃太小）。</li><li>pH 10.00：K′<sub>f</sub> = 10<sup>8.7</sup>/3.2 = 1.57×10<sup>8</sup>；c·K′ = 0.02×1.57×10<sup>8</sup> = 3.14×10<sup>6</sup> &gt; 10<sup>6</sup>，可以准确滴定。</li></ol><p class="ans"><b>答案：</b>pH 5.00 时 K′ ≈ 1.2×10<sup>2</sup>，不能准确滴定；pH 10.00 时 K′ ≈ 1.6×10<sup>8</sup>，可以准确滴定。</p><p><span class="k">结论：</span>这就是测定水的总硬度时要把 pH 调到 10 的原因。pH 也不能无限升高，否则 Mg<sup>2+</sup> 会生成 Mg(OH)<sub>2</sub> 沉淀。</p>' },
    { id:'dl5-3', type:'calc', src:'教材第5章 习题 5-5',
      stem:'<p>取水样 100.0 mL，控制溶液 pH 为 10.00，以铬黑 T 为指示剂，用 21.56 mL c(H<sub>2</sub>Y<sup>2-</sup>) = 0.01000 mol·L<sup>-1</sup> 的 EDTA 滴定至终点。求水的总硬度。</p>',
      answerText: 'n(EDTA) = 0.01000×0.02156 = 2.156×10<sup>-4</sup> mol = 0.2156 mmol；<br>总硬度 = 0.2156 mmol/0.1000 L = <b>2.156 mmol·L<sup>-1</sup></b>；<br>以 CaCO<sub>3</sub> 计：2.156 mmol·L<sup>-1</sup>×100.09 mg·mmol<sup>-1</sup> = <b>215.8 mg·L<sup>-1</sup></b>。',
      explain:'<p class="lead"><b>思路：</b>EDTA 与 Ca<sup>2+</sup>、Mg<sup>2+</sup> 均按 1:1 配位，所以 n(Ca<sup>2+</sup> + Mg<sup>2+</sup>) = n(EDTA)。</p><ol><li>n(EDTA) = 0.01000×0.02156 = 2.156×10<sup>-4</sup> mol。</li><li>水样体积 100.0 mL = 0.1000 L，总硬度 = 2.156×10<sup>-4</sup>/0.1000 = 2.156×10<sup>-3</sup> mol·L<sup>-1</sup> = 2.156 mmol·L<sup>-1</sup>。</li><li>换算成 CaCO<sub>3</sub> 质量浓度：2.156 mmol·L<sup>-1</sup>×100.09 mg·mmol<sup>-1</sup> = 215.8 mg·L<sup>-1</sup>。</li></ol><p class="ans"><b>答案：</b>2.156 mmol·L<sup>-1</sup>，即 215.8 mg·L<sup>-1</sup>（以 CaCO<sub>3</sub> 计，约 12.1 °dH）。</p><p><span class="warn">易错：</span>体积单位要统一；总硬度用 CaCO<sub>3</sub> 计时，摩尔质量取 100.09 g·mol<sup>-1</sup>。</p>' },
    { id:'dl5-4', type:'calc', src:'教材第5章 习题 5-6',
      stem:'<p>称取 0.5000 g 煤试样，灼烧并使硫完全氧化为 SO<sub>4</sub><sup>2-</sup>，处理成溶液并除去重金属离子后，加入 c(BaCl<sub>2</sub>) = 0.05000 mol·L<sup>-1</sup> 氯化钡溶液 20.00 mL，使之生成 BaSO<sub>4</sub> 沉淀。过滤后，滤液中的 Ba<sup>2+</sup> 用 c(H<sub>2</sub>Y<sup>2-</sup>) = 0.02500 mol·L<sup>-1</sup> EDTA 滴定，用去 20.00 mL。计算煤试样中硫的质量分数。</p>',
      answerText: 'n(Ba<sup>2+</sup>)<sub>总</sub> = 0.05000×0.02000 = 1.000×10<sup>-3</sup> mol；<br>n(Ba<sup>2+</sup>)<sub>过量</sub> = n(EDTA) = 0.02500×0.02000 = 5.000×10<sup>-4</sup> mol；<br>n(SO<sub>4</sub><sup>2-</sup>) = n(Ba<sup>2+</sup>)<sub>总</sub> − n(Ba<sup>2+</sup>)<sub>过量</sub> = 5.000×10<sup>-4</sup> mol；<br>n(S) = n(SO<sub>4</sub><sup>2-</sup>) = 5.000×10<sup>-4</sup> mol；<br><b>w(S) = 5.000×10<sup>-4</sup>×32.06/0.5000 = 3.21%</b>。',
      explain:'<p class="lead"><b>思路：</b>Ba<sup>2+</sup> 与 SO<sub>4</sub><sup>2-</sup> 按 1:1 沉淀，剩余 Ba<sup>2+</sup> 与 EDTA 按 1:1 配位。</p><ol><li>n(Ba<sup>2+</sup>)<sub>总</sub> = 0.05000×0.02000 = 1.000×10<sup>-3</sup> mol。</li><li>n(EDTA) = 0.02500×0.02000 = 5.000×10<sup>-4</sup> mol = n(Ba<sup>2+</sup>)<sub>过量</sub>。</li><li>n(SO<sub>4</sub><sup>2-</sup>) = 1.000×10<sup>-3</sup> − 5.000×10<sup>-4</sup> = 5.000×10<sup>-4</sup> mol。</li><li>n(S) = n(SO<sub>4</sub><sup>2-</sup>)，m(S) = 5.000×10<sup>-4</sup>×32.06 = 0.01603 g；w(S) = 0.01603/0.5000 = 3.21%。</li></ol><p class="ans"><b>答案：</b>w(S) = 3.21%。</p><p><span class="warn">易错：</span>被沉淀的 Ba<sup>2+</sup> 才是与 SO<sub>4</sub><sup>2-</sup> 等量的部分，要用总量减去剩余量。</p>' },
    { id:'dl5-5', type:'choice', src:'自编 · 依据教材第5章', stem:'<p>EDTA 与金属离子形成配合物时，EDTA 与金属离子的配位比一般为：</p>', options:['1:1','1:2','2:1','1:4'], answer:0,
      explain:'<p class="lead"><b>思路：</b>EDTA（Y<sup>4-</sup>）是六齿配体，虽然一个 EDTA 分子有 6 个配位原子，但通常与一个金属离子形成 1:1 的螯合物。</p><ol><li>无论金属离子价态如何，EDTA 与金属离子绝大多数按 1:1 配位；</li><li>这使滴定计算简单：n(M) = n(EDTA)。</li></ol><p class="ans"><b>答案：</b>A。</p>' },
    { id:'dl5-6', type:'choice', src:'自编 · 依据教材第5章', stem:'<p>用 EDTA 滴定法测定水的总硬度时，应控制溶液 pH 约为：</p>', options:['2','5','10','13'], answer:2,
      explain:'<p class="lead"><b>思路：</b>总硬度测定的是 Ca<sup>2+</sup>、Mg<sup>2+</sup> 总量，需使两种离子都能与 EDTA 定量配位，同时不生成氢氧化物沉淀。</p><ol><li>pH 10 时，Mg<sup>2+</sup> 的条件稳定常数足够大（cK′ &gt; 10<sup>6</sup>），可以准确滴定；</li><li>用 NH<sub>3</sub>–NH<sub>4</sub>Cl 缓冲溶液控制 pH ≈ 10，铬黑 T 作指示剂；</li><li>pH 太低 Mg<sup>2+</sup> 配位不完全；pH 太高 Mg(OH)<sub>2</sub> 沉淀。</li></ol><p class="ans"><b>答案：</b>C（pH ≈ 10）。</p>' },
    { id:'dl5-7', type:'choice', src:'自编 · 依据教材第5章', stem:'<p>关于 EDTA 的酸效应系数 α<sub>Y(H)</sub>，下列说法正确的是：</p>', options:['pH 越低，α<sub>Y(H)</sub> 越小','pH 越高，α<sub>Y(H)</sub> 越大','pH 越高，α<sub>Y(H)</sub> 越小，K′<sub>f</sub> 越大','α<sub>Y(H)</sub> 与 pH 无关'], answer:2,
      explain:'<p class="lead"><b>思路：</b>α<sub>Y(H)</sub> = c<sub>Y</sub>/[Y<sup>4-</sup>]，H<sup>+</sup> 越少（pH 越高），Y<sup>4-</sup> 所占比例越大，α 越小。</p><ol><li>pH 升高 → H<sup>+</sup> 浓度降低 → 质子化程度降低 → α<sub>Y(H)</sub> 减小；</li><li>K′<sub>f</sub> = K<sub>f</sub>/α<sub>Y(H)</sub> → K′<sub>f</sub> 增大，配位反应更完全。</li></ol><p class="ans"><b>答案：</b>C。</p>' }
  ]
},
{
  id: 'dl6', book: 'dl', no: '第6章', title: '第6章 氧化还原滴定法', short: '氧化还原滴定', weak: true,
  tags: ['条件电极电势','滴定突跃','高锰酸钾法','重铬酸钾法','碘量法'],
  intro: '掌握条件电极电势、氧化还原滴定曲线与指示剂，重点掌握 KMnO₄ 法、K₂Cr₂O₇ 法和碘量法的计量关系。',
  links: ['pc9','dl2','dl3'],
  notes: [
    { id:'dl6-n1', h:'一、条件电极电势与反应完全程度', html:
      '<p><b>条件电极电势</b> φ<sup>°′</sup>：在特定条件下（离子强度、酸度、配位、沉淀等副反应固定），氧化型和还原型分析浓度均为 1 mol·L<sup>-1</sup> 时的电极电势。用它代替 φ<sup>°</sup> 更符合实际。</p>' +
      '<p>条件平衡常数：<span class="formula-line">lg K′ = n·Δφ<sup>°′</sup>/0.0592（25 ℃）</span>n 为反应转移电子总数，Δφ<sup>°′</sup> = φ<sup>°′</sup><sub>氧化剂</sub> − φ<sup>°′</sup><sub>还原剂</sub>。</p>' +
      '<p>反应完全判据：一般要求 lg K′ ≥ 3(n<sub>1</sub> + n<sub>2</sub>)? 教材常以 Δφ<sup>°′</sup> ≥ 0.4 V 作为定量滴定条件（不同教材表述略有差异，以课堂为准）。</p>' +
      '<div class="callout warn"><span class="co-t">注意</span>有 H<sup>+</sup> 参与的反应，酸度会改变 φ<sup>°′</sup>；配位剂、沉淀剂也会改变条件电势（如 I<sub>2</sub>/I<sup>-</sup> 在有 I<sup>-</sup> 时形成 I<sub>3</sub><sup>-</sup>）。</div>' },
    { id:'dl6-n2', h:'二、滴定曲线、突跃与指示剂', html:
      '<p>氧化还原滴定曲线：以电极电势 φ 对加入滴定剂的体积 V 作图。化学计量点附近出现电势突跃。</p>' +
      '<p>计量点电势（两电对均可逆对称时）：<span class="formula-line">φ<sub>sp</sub> = (n<sub>1</sub>φ<sup>°′</sup><sub>1</sub> + n<sub>2</sub>φ<sup>°′</sup><sub>2</sub>)/(n<sub>1</sub> + n<sub>2</sub>)</span></p>' +
      '<p><b>指示剂类型</b>：① 自身指示剂（KMnO<sub>4</sub> 本身呈紫红色）；② 专属指示剂（淀粉与 I<sub>2</sub> 生成蓝色）；③ 氧化还原指示剂（二苯胺磺酸钠、邻二氮菲亚铁等，变色范围 φ<sup>°′</sup> ± 0.0592/n）。</p>' },
    { id:'dl6-n3', h:'三、高锰酸钾法', html:
      '<p>KMnO<sub>4</sub> 是强氧化剂，酸性介质中还原为 Mn<sup>2+</sup>（φ<sup>°</sup> = 1.507 V）：<span class="formula-line">MnO<sub>4</sub><sup>-</sup> + 8H<sup>+</sup> + 5e<sup>-</sup> = Mn<sup>2+</sup> + 4H<sub>2</sub>O</span>只能用稀 H<sub>2</sub>SO<sub>4</sub> 酸化（不能用 HCl，Cl<sup>-</sup> 会被氧化；不能用 HNO<sub>3</sub>，本身有氧化性）。</p>' +
      '<p>自身指示剂：终点时过量半滴 KMnO<sub>4</sub> 使溶液呈微红色且半分钟内不褪色。</p>' +
      '<p>特点：氧化能力强、无需另加指示剂；但 KMnO<sub>4</sub> 溶液不稳定，需标定（基准物 Na<sub>2</sub>C<sub>2</sub>O<sub>4</sub>）。</p>' +
      '<p>滴定草酸盐：开始时慢滴（无 Mn<sup>2+</sup> 催化），随 Mn<sup>2+</sup> 生成反应加快，近终点又需缓慢；温度约 75~85 ℃。</p>' },
    { id:'dl6-n4', h:'四、重铬酸钾法', html:
      '<p>K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> 在酸性介质中：<span class="formula-line">Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> + 14H<sup>+</sup> + 6e<sup>-</sup> = 2Cr<sup>3+</sup> + 7H<sub>2</sub>O，φ<sup>°</sup> = 1.232 V</span></p>' +
      '<p>优点：K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> 易提纯、稳定，可直接配制标准溶液（基准物）；可在 HCl 介质中滴定 Fe<sup>2+</sup>（室温下不氧化 Cl<sup>-</sup>，需加 H<sub>3</sub>PO<sub>4</sub> 降低 Fe<sup>3+</sup>/Fe<sup>2+</sup> 电势、消除黄色干扰）。</p>' +
      '<p>指示剂：二苯胺磺酸钠（φ<sup>°′</sup> ≈ 0.84 V），终点由无色变紫红色。</p>' },
    { id:'dl6-n5', h:'五、碘量法', html:
      '<p>I<sub>2</sub> + 2e<sup>-</sup> ⇌ 2I<sup>-</sup>，φ<sup>°</sup> = 0.535 V。I<sub>2</sub> 溶解度小，加入过量 KI 形成 I<sub>3</sub><sup>-</sup> 增大溶解度。</p>' +
      '<p><b>直接碘量法</b>：用 I<sub>2</sub> 标准溶液滴定还原性物质（如维生素 C、SO<sub>3</sub><sup>2-</sup>、S<sub>2</sub>O<sub>3</sub><sup>2-</sup>）。</p>' +
      '<p><b>间接碘量法</b>：先让氧化剂与过量 KI 反应析出 I<sub>2</sub>，再用 Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> 标准溶液滴定：<span class="formula-line">I<sub>2</sub> + 2S<sub>2</sub>O<sub>3</sub><sup>2-</sup> = 2I<sup>-</sup> + S<sub>4</sub>O<sub>6</sub><sup>2-</sup></span></p>' +
      '<p>要点：淀粉指示剂在接近终点时加入（过早加入会包裹 I<sub>2</sub>）；KI 过量；避光、防止 I<sub>2</sub> 挥发；滴定前溶液呈浅黄色时加淀粉，终点蓝色恰好消失。</p>' +
      '<p>常用基准物 K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> 标定 Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>：Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> ~ 3I<sub>2</sub> ~ 6S<sub>2</sub>O<sub>3</sub><sup>2-</sup>。</p>' },
    { id:'dl6-n6', h:'六、常见计量关系汇总', html:
      '<table><tr><th>反应</th><th>计量关系</th></tr>' +
      '<tr><td>KMnO<sub>4</sub> 滴定 Fe<sup>2+</sup></td><td>MnO<sub>4</sub><sup>-</sup> ~ 5Fe<sup>2+</sup></td></tr>' +
      '<tr><td>KMnO<sub>4</sub> 滴定 C<sub>2</sub>O<sub>4</sub><sup>2-</sup></td><td>2MnO<sub>4</sub><sup>-</sup> ~ 5C<sub>2</sub>O<sub>4</sub><sup>2-</sup></td></tr>' +
      '<tr><td>K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> 滴定 Fe<sup>2+</sup></td><td>Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> ~ 6Fe<sup>2+</sup></td></tr>' +
      '<tr><td>K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> 间接碘量法</td><td>Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> ~ 3I<sub>2</sub> ~ 6S<sub>2</sub>O<sub>3</sub><sup>2-</sup></td></tr>' +
      '<tr><td>PbCrO<sub>4</sub> 间接碘量法</td><td>2Pb<sup>2+</sup> ~ Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> ~ 3I<sub>2</sub> ~ 6S<sub>2</sub>O<sub>3</sub><sup>2-</sup></td></tr></table>' +
      '<div class="callout tip"><span class="co-t">方法</span>所有氧化还原滴定计算先写“半反应”，再找电子数最小公倍数，得到计量关系。</div>' }
  ],
  questions: [
    { id:'dl6-1-1', type:'choice', src:'教材第6章 习题 6-1(1)',
      stem:'<p>在硫酸-磷酸介质中，用 c(1/6 K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>) = 0.1 mol·L<sup>-1</sup> 的 K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> 溶液滴定 c(Fe<sup>2+</sup>) = 0.1 mol·L<sup>-1</sup> 的 FeSO<sub>4</sub> 溶液，其计量点电势为 0.86 V。最适宜的指示剂为：</p>',
      options:['邻二氮菲亚铁（φ<sup>°′</sup> = 1.06 V）','二苯胺（φ<sup>°′</sup> = 0.76 V）','二苯胺磺酸钠（φ<sup>°′</sup> = 0.84 V）','亚甲基蓝（φ<sup>°′</sup> = 0.36 V）'],
      answer:2,
      explain:'<p class="lead"><b>思路：</b>选择氧化还原指示剂的原则：指示剂的 φ<sup>°′</sup> 应尽量接近计量点电势，并落在滴定突跃范围内。</p><ol><li>计量点电势 0.86 V；</li><li>各指示剂 φ<sup>°′</sup>：邻二氮菲亚铁 1.06 V（太高）、二苯胺 0.76 V（偏低）、二苯胺磺酸钠 0.84 V（最接近）、亚甲基蓝 0.36 V（太低）；</li><li>二苯胺磺酸钠变色点 0.84 V 与 0.86 V 最接近，选 C。</li></ol><p class="ans"><b>答案：</b>C。</p>' },
    { id:'dl6-1-2', type:'choice', src:'教材第6章 习题 6-1(2)',
      stem:'<p>KMnO<sub>4</sub> 法在酸性溶液中进行时，调节酸度应用：</p>',
      options:['H<sub>2</sub>SO<sub>4</sub>','HCl','HNO<sub>3</sub>','HAc'],
      answer:0,
      explain:'<p class="lead"><b>思路：</b>KMnO<sub>4</sub> 在酸性介质中氧化能力强，但酸的选择要避免干扰。</p><ul><li>H<sub>2</sub>SO<sub>4</sub>：稀硫酸不干扰，最常用；</li><li>HCl：Cl<sup>-</sup> 会被 KMnO<sub>4</sub> 氧化，消耗标准溶液，不能用；</li><li>HNO<sub>3</sub>：本身有氧化性，可能氧化被测物，不用；</li><li>HAc：酸性太弱，KMnO<sub>4</sub> 氧化能力不足。</li></ul><p class="ans"><b>答案：</b>A。</p>' },
    { id:'dl6-1-3', type:'choice', src:'教材第6章 习题 6-1(3)',
      stem:'<p>间接碘量法加入淀粉指示剂的时间是：</p>',
      options:['滴定开始前','滴定到中途','接近终点时','碘的颜色完全褪去后'],
      answer:2,
      explain:'<p class="lead"><b>思路：</b>间接碘量法中，滴定开始时溶液中有大量 I<sub>2</sub>。</p><ol><li>若过早加入淀粉，会形成大量蓝色络合物并包裹 I<sub>2</sub>，不易褪色，终点难以判断；</li><li>应在接近终点、溶液呈浅黄色时加入淀粉；</li><li>继续滴定至蓝色恰好消失。</li></ol><p class="ans"><b>答案：</b>C。</p>' },
    { id:'dl6-1-4', type:'choice', src:'教材第6章 习题 6-1(4)',
      stem:'<p>在 c(H<sup>+</sup>) = 1 mol·L<sup>-1</sup> 的 HCl 介质中，用 FeCl<sub>3</sub>（φ<sup>°</sup>(Fe<sup>3+</sup>/Fe<sup>2+</sup>) = 0.77 V）滴定 SnCl<sub>2</sub>（φ<sup>°</sup>(Sn<sup>4+</sup>/Sn<sup>2+</sup>) = 0.14 V），终点时溶液电极电势为：</p>',
      options:['0.56 V','0.54 V','0.46 V','0.35 V'],
      answer:3,
      explain:'<p class="lead"><b>思路：</b>计量点电势 φ<sub>sp</sub> = (n<sub>1</sub>φ<sup>°</sup><sub>1</sub> + n<sub>2</sub>φ<sup>°</sup><sub>2</sub>)/(n<sub>1</sub> + n<sub>2</sub>)。</p><ol><li>Fe<sup>3+</sup> + e<sup>-</sup> = Fe<sup>2+</sup>，n<sub>1</sub> = 1；</li><li>Sn<sup>4+</sup> + 2e<sup>-</sup> = Sn<sup>2+</sup>，n<sub>2</sub> = 2；</li><li>φ<sub>sp</sub> = (1×0.77 + 2×0.14)/3 = 1.05/3 = 0.35 V。</li></ol><p class="ans"><b>答案：</b>D。</p>' },
    { id:'dl6-1-5', type:'choice', src:'教材第6章 习题 6-1(5)',
      stem:'<p>酸性介质中，用草酸钠标定高锰酸钾溶液，滴入高锰酸钾的速度为：</p>',
      options:['快速进行','开始几滴要慢，以后逐渐加快，最后缓慢','始终缓慢','开始快，然后慢，最后逐渐加快'],
      answer:1,
      explain:'<p class="lead"><b>思路：</b>KMnO<sub>4</sub> 与 C<sub>2</sub>O<sub>4</sub><sup>2-</sup> 的反应在室温下较慢，生成的 Mn<sup>2+</sup> 有自催化作用。</p><ol><li>开始第一滴 KMnO<sub>4</sub> 没有 Mn<sup>2+</sup> 催化，要慢滴并摇匀；</li><li>随着 Mn<sup>2+</sup> 生成，反应加快，可适当加快；</li><li>接近终点时 C<sub>2</sub>O<sub>4</sub><sup>2-</sup> 浓度很低，又要缓慢滴入并充分摇匀，直到微红色半分钟不褪。</li></ol><p class="ans"><b>答案：</b>B。</p>' },
    { id:'dl6-2', type:'fill', src:'教材第6章 习题 6-2',
      stem:'<p>(1) 一氧化还原指示剂，φ<sup>°′</sup> = 0.86 V，电极反应为 Ox + 2e<sup>-</sup> ⇌ Red，则其理论变色范围为 ______。<br>(2) 在 1.0 mol·L<sup>-1</sup> H<sub>2</sub>SO<sub>4</sub> 介质中，φ<sup>°′</sup>(Fe<sup>3+</sup>/Fe<sup>2+</sup>) = 0.68 V，φ<sup>°′</sup>(I<sub>2</sub>/I<sup>-</sup>) = 0.54 V，则反应 2Fe<sup>3+</sup> + 2I<sup>-</sup> = 2Fe<sup>2+</sup> + I<sub>2</sub> 的条件平衡常数为 ______。<br>(3) 已知在 c(H<sub>2</sub>SO<sub>4</sub>) = 4 mol·L<sup>-1</sup> 溶液中，φ<sup>°′</sup>(VO<sub>2</sub><sup>+</sup>/VO<sup>2+</sup>) = 1.30 V。该电极反应为 ______；若 c(VO<sub>2</sub><sup>+</sup>) = 0.01 mol·L<sup>-1</sup>，c(VO<sup>2+</sup>) = 0.02 mol·L<sup>-1</sup>，则 φ(VO<sub>2</sub><sup>+</sup>/VO<sup>2+</sup>) = ______ V。<br>(4) 实验中标定 Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> 溶液常用的基准物质是 ______，采用的滴定方式是 ______，加入过量 KI 的作用是 ______，使用的指示剂是 ______。</p>',
      answerText: '(1) <b>0.83 ~ 0.89 V</b>（φ<sup>°′</sup> ± 0.0592/2）；<br>(2) lg K′ = nΔφ<sup>°′</sup>/0.0592 = 2×(0.68 − 0.54)/0.0592 = 4.73，<b>K′ = 5.4×10<sup>4</sup></b>；<br>(3) VO<sub>2</sub><sup>+</sup> + 2H<sup>+</sup> + e<sup>-</sup> = VO<sup>2+</sup> + H<sub>2</sub>O；φ = 1.30 + 0.0592 lg([VO<sub>2</sub><sup>+</sup>][H<sup>+</sup>]<sup>2</sup>/[VO<sup>2+</sup>]) = 1.30 + 0.0592 lg(0.01×4<sup>2</sup>/0.02) = <b>1.35 V</b>；<br>(4) <b>K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub></b>；<b>间接碘量法</b>；过量 KI 将 Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> 还原生成 I<sub>2</sub>，且过量 I<sup>-</sup> 与 I<sub>2</sub> 形成 I<sub>3</sub><sup>-</sup> 增大 I<sub>2</sub> 溶解度、防止挥发；<b>淀粉指示剂</b>。',
      explain:'<p class="lead"><b>思路：</b>逐项用对应公式和原理。</p><ol><li><b>(1)</b> 氧化还原指示剂变色范围：φ = φ<sup>°′</sup> ± 0.0592/n（当 [Ox]/[Red] 从 10 变到 1/10 时），n = 2，故 0.86 ± 0.0296 → 0.83~0.89 V。</li><li><b>(2)</b> lg K′ = n(φ<sup>°′</sup><sub>氧化剂</sub> − φ<sup>°′</sup><sub>还原剂</sub>)/0.0592 = 2×0.14/0.0592 = 4.73，K′ = 5.4×10<sup>4</sup>。</li><li><b>(3)</b> 电对 VO<sub>2</sub><sup>+</sup>/VO<sup>2+</sup> 中 V 分别为 +5、+4，电极反应为 VO<sub>2</sub><sup>+</sup> + 2H<sup>+</sup> + e<sup>-</sup> = VO<sup>2+</sup> + H<sub>2</sub>O。能斯特方程：φ = φ<sup>°′</sup> + 0.0592 lg([VO<sub>2</sub><sup>+</sup>][H<sup>+</sup>]<sup>2</sup>/[VO<sup>2+</sup>])，代入 [H<sup>+</sup>] = 4，得 φ = 1.30 + 0.0592×lg8 = 1.35 V。</li><li><b>(4)</b> Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> 不稳定，常用 K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> 基准物间接标定：K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> 与过量 KI 反应生成 I<sub>2</sub>，再用 Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> 滴定，属间接碘量法；淀粉指示剂在接近终点时加入。</li></ol><p class="ans"><b>答案：</b>见参考答案。</p><p><span class="warn">易错：</span>(3) 中 H<sup>+</sup> 的指数是 2，不能漏；φ<sup>°′</sup> 已包含 4 mol·L<sup>-1</sup> H<sub>2</sub>SO<sub>4</sub> 的介质条件，但能斯特方程中仍要代入实际 [H<sup>+</sup>]（本题 4 mol·L<sup>-1</sup>）。</p>' },
    { id:'dl6-3', type:'calc', src:'教材第6章 习题 6-3',
      stem:'<p>不纯的碘化钾试样 0.518 g，用 0.194 g K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>（过量的）处理后，将溶液煮沸，除去析出的碘，然后再加入过量的 KI 处理，这时析出的碘用 c(Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>) = 0.1000 mol·L<sup>-1</sup> 的 Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> 标准溶液 10.00 mL 滴定至终点。计算试样中 KI 的质量分数。</p>',
      answerText: 'n(K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>)<sub>总</sub> = 0.194/294.18 = 6.595×10<sup>-4</sup> mol；<br>剩余 Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup>：Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> ~ 3I<sub>2</sub> ~ 6S<sub>2</sub>O<sub>3</sub><sup>2-</sup>，<br>n(Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup>)<sub>剩</sub> = n(S<sub>2</sub>O<sub>3</sub><sup>2-</sup>)/6 = (0.1000×0.01000)/6 = 1.667×10<sup>-4</sup> mol；<br>与试样中 KI 反应的 Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> = 6.595×10<sup>-4</sup> − 1.667×10<sup>-4</sup> = 4.928×10<sup>-4</sup> mol；<br>Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> ~ 6I<sup>-</sup>，n(KI) = 6×4.928×10<sup>-4</sup> = 2.957×10<sup>-3</sup> mol；<br><b>w(KI) = 2.957×10<sup>-3</sup>×166.0/0.518 = 94.75%</b>。',
      explain:'<p class="lead"><b>思路：</b>分两步看：第一步试样中的 KI 被过量 K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> 氧化，生成的 I<sub>2</sub> 被煮沸赶走；第二步剩余的 K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> 与后来加入的过量 KI 反应，析出的 I<sub>2</sub> 用 Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> 滴定。</p><ol><li>计量关系：Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> + 6I<sup>-</sup> + 14H<sup>+</sup> = 2Cr<sup>3+</sup> + 3I<sub>2</sub> + 7H<sub>2</sub>O；I<sub>2</sub> + 2S<sub>2</sub>O<sub>3</sub><sup>2-</sup> = 2I<sup>-</sup> + S<sub>4</sub>O<sub>6</sub><sup>2-</sup>。所以 1 mol Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> ~ 3 mol I<sub>2</sub> ~ 6 mol S<sub>2</sub>O<sub>3</sub><sup>2-</sup>。</li><li>n(Cr<sub>2</sub>O<sub>7</sub>)<sub>总</sub> = 0.194/294.18 = 6.595×10<sup>-4</sup> mol。</li><li>n(Cr<sub>2</sub>O<sub>7</sub>)<sub>剩</sub> = n(S<sub>2</sub>O<sub>3</sub>)/6 = 0.001000/6 = 1.667×10<sup>-4</sup> mol。</li><li>与试样反应的 Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> = 6.595×10<sup>-4</sup> − 1.667×10<sup>-4</sup> = 4.928×10<sup>-4</sup> mol。</li><li>n(KI) = 6×4.928×10<sup>-4</sup> = 2.957×10<sup>-3</sup> mol；w(KI) = 2.957×10<sup>-3</sup>×166.0/0.518 = 94.75%。</li></ol><p class="ans"><b>答案：</b>w(KI) = 94.75%。</p><p><span class="warn">易错：</span>剩余 K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> 与 S<sub>2</sub>O<sub>3</sub><sup>2-</sup> 的比是 1:6（不是 1:3）；与 KI 的比是 1:6。</p>' },
    { id:'dl6-4', type:'calc', src:'教材第6章 习题 6-4',
      stem:'<p>土壤试样 1.000 g，用重量法获得 Al<sub>2</sub>O<sub>3</sub> 及 Fe<sub>2</sub>O<sub>3</sub> 共 0.1100 g，将此混合物用酸溶解并使铁还原后，用 c(KMnO<sub>4</sub>) = 0.01000 mol·L<sup>-1</sup> 的高锰酸钾标准溶液进行滴定，用去 8.00 mL。计算土壤样品中 Fe<sub>2</sub>O<sub>3</sub> 和 Al<sub>2</sub>O<sub>3</sub> 的质量分数。</p>',
      answerText: 'n(KMnO<sub>4</sub>) = 0.01000×0.00800 = 8.00×10<sup>-5</sup> mol；<br>MnO<sub>4</sub><sup>-</sup> ~ 5Fe<sup>2+</sup>：n(Fe) = 5×8.00×10<sup>-5</sup> = 4.00×10<sup>-4</sup> mol；<br>n(Fe<sub>2</sub>O<sub>3</sub>) = ½n(Fe) = 2.00×10<sup>-4</sup> mol；<br>m(Fe<sub>2</sub>O<sub>3</sub>) = 2.00×10<sup>-4</sup>×159.69 = 0.03194 g，<b>w(Fe<sub>2</sub>O<sub>3</sub>) = 3.19%</b>；<br>m(Al<sub>2</sub>O<sub>3</sub>) = 0.1100 − 0.03194 = 0.07806 g，<b>w(Al<sub>2</sub>O<sub>3</sub>) = 7.81%</b>。',
      explain:'<p class="lead"><b>思路：</b>KMnO<sub>4</sub> 滴定的是还原后的 Fe<sup>2+</sup>，先求 Fe 的量，再换算为 Fe<sub>2</sub>O<sub>3</sub>，最后用总量差求 Al<sub>2</sub>O<sub>3</sub>。</p><ol><li>反应：MnO<sub>4</sub><sup>-</sup> + 5Fe<sup>2+</sup> + 8H<sup>+</sup> = Mn<sup>2+</sup> + 5Fe<sup>3+</sup> + 4H<sub>2</sub>O，所以 n(Fe<sup>2+</sup>) = 5n(MnO<sub>4</sub><sup>-</sup>) = 4.00×10<sup>-4</sup> mol。</li><li>1 mol Fe<sub>2</sub>O<sub>3</sub> 含 2 mol Fe，故 n(Fe<sub>2</sub>O<sub>3</sub>) = 2.00×10<sup>-4</sup> mol，m = 2.00×10<sup>-4</sup>×159.69 = 0.03194 g。</li><li>w(Fe<sub>2</sub>O<sub>3</sub>) = 0.03194/1.000 = 3.19%。</li><li>总氧化物 0.1100 g，Al<sub>2</sub>O<sub>3</sub> = 0.1100 − 0.03194 = 0.07806 g，w(Al<sub>2</sub>O<sub>3</sub>) = 7.81%。</li></ol><p class="ans"><b>答案：</b>w(Fe<sub>2</sub>O<sub>3</sub>) = 3.19%，w(Al<sub>2</sub>O<sub>3</sub>) = 7.81%。</p><p><span class="warn">易错：</span>n(Fe<sub>2</sub>O<sub>3</sub>) 是 n(Fe) 的一半；Al<sub>2</sub>O<sub>3</sub> 用差减法。</p>' },
    { id:'dl6-5', type:'calc', src:'教材第6章 习题 6-7',
      stem:'<p>称取低品位焊锡样品 0.7589 g，溶于酸后得到含 Pb<sup>2+</sup> 的溶液。加入过量 K<sub>2</sub>CrO<sub>4</sub> 使 Pb<sup>2+</sup> 沉淀为 PbCrO<sub>4</sub>（无其他铬酸盐沉淀）。过滤后将沉淀溶于酸，加入过量 KI，析出的碘用 c(Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>) = 0.05090 mol·L<sup>-1</sup> 的 Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> 溶液滴定，用去 11.22 mL。求焊锡中 Pb 的质量分数。</p>',
      answerText: 'n(S<sub>2</sub>O<sub>3</sub><sup>2-</sup>) = 0.05090×0.01122 = 5.711×10<sup>-4</sup> mol；<br>2Pb<sup>2+</sup> ~ 2PbCrO<sub>4</sub> ~ Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> ~ 3I<sub>2</sub> ~ 6S<sub>2</sub>O<sub>3</sub><sup>2-</sup>，即 Pb ~ 3S<sub>2</sub>O<sub>3</sub><sup>2-</sup>；<br>n(Pb) = n(S<sub>2</sub>O<sub>3</sub><sup>2-</sup>)/3 = 1.904×10<sup>-4</sup> mol；<br><b>w(Pb) = 1.904×10<sup>-4</sup>×207.2/0.7589 = 5.20%</b>。',
      explain:'<p class="lead"><b>思路：</b>沉淀溶解后，2 个 PbCrO<sub>4</sub> 提供 2 个 CrO<sub>4</sub><sup>2-</sup>，在酸性溶液中转化为 1 个 Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup>；再用碘量法测 Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup>。</p><ol><li>2CrO<sub>4</sub><sup>2-</sup> + 2H<sup>+</sup> ⇌ Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> + H<sub>2</sub>O。</li><li>Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> + 6I<sup>-</sup> + 14H<sup>+</sup> = 2Cr<sup>3+</sup> + 3I<sub>2</sub> + 7H<sub>2</sub>O；I<sub>2</sub> + 2S<sub>2</sub>O<sub>3</sub><sup>2-</sup> = 2I<sup>-</sup> + S<sub>4</sub>O<sub>6</sub><sup>2-</sup>。</li><li>所以 2Pb ~ 1Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> ~ 3I<sub>2</sub> ~ 6S<sub>2</sub>O<sub>3</sub><sup>2-</sup>，即 Pb ~ 3S<sub>2</sub>O<sub>3</sub><sup>2-</sup>。</li><li>n(Pb) = 5.711×10<sup>-4</sup>/3 = 1.904×10<sup>-4</sup> mol；w(Pb) = 1.904×10<sup>-4</sup>×207.2/0.7589 = 5.20%。</li></ol><p class="ans"><b>答案：</b>w(Pb) = 5.20%。</p><p><span class="warn">易错：</span>计量关系容易写成 1:1 或 1:2；正确是 Pb ~ 3S<sub>2</sub>O<sub>3</sub><sup>2-</sup>（因为 2Pb ~ 6S<sub>2</sub>O<sub>3</sub><sup>2-</sup>）。</p>' },
    { id:'dl6-6', type:'choice', src:'自编 · 依据教材第6章', stem:'<p>标定 Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> 标准溶液时，常用的基准物质是：</p>', options:['KMnO<sub>4</sub>','K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>','Na<sub>2</sub>CO<sub>3</sub>','NaCl'], answer:1,
      explain:'<p class="lead"><b>思路：</b>Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> 不稳定，需用基准物间接标定。</p><ol><li>K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> 稳定、易提纯，是常用基准物；</li><li>在酸性溶液中 K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> 与过量 KI 反应析出 I<sub>2</sub>：Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> ~ 3I<sub>2</sub>；</li><li>再用 Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> 滴定 I<sub>2</sub>，属于间接碘量法。</li></ol><p class="ans"><b>答案：</b>B。</p>' },
    { id:'dl6-7', type:'choice', src:'自编 · 依据教材第6章', stem:'<p>KMnO<sub>4</sub> 法测定 Fe<sup>2+</sup> 时，若用盐酸酸化，会导致：</p>', options:['测定结果偏低','测定结果偏高','无影响','终点提前'], answer:1,
      explain:'<p class="lead"><b>思路：</b>KMnO<sub>4</sub> 在酸性介质中氧化性强，能氧化 Cl<sup>-</sup>。</p><ol><li>Cl<sup>-</sup> 被 KMnO<sub>4</sub> 氧化生成 Cl<sub>2</sub>，额外消耗 KMnO<sub>4</sub>；</li><li>消耗的 KMnO<sub>4</sub> 体积偏大，按 Fe<sup>2+</sup> 计算的结果偏高。</li><li>应改用稀 H<sub>2</sub>SO<sub>4</sub> 酸化。</li></ol><p class="ans"><b>答案：</b>B。</p>' }
  ]
},
{
  id: 'dl7', book: 'dl', no: '第7章', title: '第7章 吸光光度分析法', short: '吸光光度法', weak: false,
  tags: ['朗伯-比耳定律','摩尔吸光系数','透光率','标准曲线','显色反应'],
  intro: '掌握朗伯-比耳定律 A = εbc、透光率与吸光度的换算，理解 ε 的意义、测量条件选择和标准曲线法。',
  links: ['pc6','dl8'],
  notes: [
    { id:'dl7-n1', h:'一、光吸收与朗伯-比耳定律', html:
      '<p>物质对光有选择性吸收，不同波长的光吸收程度不同。吸光度 A 与透光率 T 的关系：<span class="formula-line">A = lg(I<sub>0</sub>/I<sub>t</sub>) = −lg T</span>T = I<sub>t</sub>/I<sub>0</sub>（透光率，常以百分数表示）。</p>' +
      '<p><b>朗伯-比耳定律</b>：<span class="formula-line">A = ε·b·c</span>ε 为摩尔吸光系数（L·mol<sup>-1</sup>·cm<sup>-1</sup>），b 为液层厚度（cm），c 为吸光物质浓度（mol·L<sup>-1</sup>）。</p>' +
      '<p>适用条件：单色光；稀溶液（c 不太大）；吸光物质组成稳定；无其他吸光物质干扰。</p>' +
      '<div class="callout warn"><span class="co-t">易错</span>A 与 T 不是线性关系：A = −lg T；稀释一倍，A 减半，T 开平方（T<sub>2</sub> = √T<sub>1</sub>）。</div>' },
    { id:'dl7-n2', h:'二、摩尔吸光系数 ε', html:
      '<p>ε 是物质在特定波长下的特征常数，反映有色物质对光的吸收能力，也衡量显色反应的灵敏度。ε 越大，灵敏度越高。</p>' +
      '<p>ε 与入射光波长、物质本性、温度、溶剂等有关；在最大吸收波长 λ<sub>max</sub> 处 ε 最大。</p>' +
      '<div class="callout example"><span class="co-t">计算</span>已知 A、b、c，ε = A/(bc)；已知 ε、b、A，c = A/(εb)；已知 m、V、M，先求 c = m/(MV)。</div>' },
    { id:'dl7-n3', h:'三、显色反应与测量条件', html:
      '<p><b>显色反应</b>：使被测组分转化为有色化合物的反应。要求：选择性好、灵敏度高（ε 大）、有色化合物组成稳定、颜色与试剂对比明显。</p>' +
      '<p><b>显色条件</b>：显色剂用量、溶液酸度、显色温度、显色时间、干扰离子的消除（掩蔽剂、分离）。</p>' +
      '<p><b>测量条件</b>：</p><ul>' +
      '<li>入射光波长：选 λ<sub>max</sub>（最大吸收波长），灵敏度高、干扰小；</li>' +
      '<li>吸光度读数范围：A 在 0.2~0.8 之间，仪器测量误差较小；</li>' +
      '<li>参比溶液：空白溶液调零，消除溶剂、试剂、比色皿等的吸收。</li></ul>' },
    { id:'dl7-n4', h:'四、定量分析方法', html:
      '<p><b>标准曲线法</b>：配制一系列标准溶液，测 A，作 A–c 图（理论上应为过原点的直线）；测未知液 A，由曲线查 c。</p>' +
      '<p><b>标准加入法</b>：在试样中加入不同量标准物质，外推求含量，适用于基体干扰较大或组成复杂的试样。</p>' +
      '<p><b>示差分光光度法</b>：用较浓的标准溶液作参比，测高浓度试样，提高准确度。</p>' +
      '<div class="callout tip"><span class="co-t">联系</span>吸光光度法与 <span class="wikilink" data-link="dl8">电势分析法</span> 都是仪器分析法；配合物显色与 <span class="wikilink" data-link="pc10">配位化合物</span> 知识相关。</div>' }
  ],
  questions: [
    { id:'dl7-1', type:'calc', src:'教材第7章 习题 7-1',
      stem:'<p>用双硫腙光度法测定 Pb<sup>2+</sup>，已知 50 mL 溶液中含 Pb<sup>2+</sup> 0.080 mg，用 2.0 cm 吸收池于波长 520 nm 测得 T = 53%，求双硫腙-铅配合物的摩尔吸光系数 ε<sub>520</sub>。</p>',
      answerText: 'c(Pb<sup>2+</sup>) = 0.080×10<sup>-3</sup> g/(50×10<sup>-3</sup> L×207.2 g·mol<sup>-1</sup>) = 7.72×10<sup>-6</sup> mol·L<sup>-1</sup>；<br>A = −lg T = −lg 0.53 = 0.2757；<br><b>ε = A/(bc) = 0.2757/(2.0×7.72×10<sup>-6</sup>) = 1.79×10<sup>4</sup> L·mol<sup>-1</sup>·cm<sup>-1</sup></b>。',
      explain:'<p class="lead"><b>思路：</b>先把质量浓度换算为物质的量浓度，再由 T 求 A，最后用 A = εbc 求 ε。</p><ol><li>m = 0.080 mg = 8.0×10<sup>-5</sup> g，V = 50 mL = 0.050 L，M(Pb) = 207.2 g·mol<sup>-1</sup>，c = 8.0×10<sup>-5</sup>/(0.050×207.2) = 7.72×10<sup>-6</sup> mol·L<sup>-1</sup>。</li><li>T = 53% = 0.53，A = −lg0.53 = 0.2757。</li><li>ε = A/(bc) = 0.2757/(2.0×7.72×10<sup>-6</sup>) = 1.79×10<sup>4</sup> L·mol<sup>-1</sup>·cm<sup>-1</sup>。</li></ol><p class="ans"><b>答案：</b>ε<sub>520</sub> ≈ 1.8×10<sup>4</sup> L·mol<sup>-1</sup>·cm<sup>-1</sup>。</p><p><span class="warn">易错：</span>T 要先换成 A（取负对数），不能直接把 0.53 代入 A = εbc。</p>' },
    { id:'dl7-2', type:'calc', src:'教材第7章 习题 7-3',
      stem:'<p>一种有色物质溶液，在一定波长下的摩尔吸光系数为 1239 L·mol<sup>-1</sup>·cm<sup>-1</sup>。液层厚度为 1.0 cm 时，测得该物质溶液透光率为 75%，求该溶液的浓度。</p>',
      answerText: 'A = −lg 0.75 = 0.1249；<br>由 A = εbc：<b>c = A/(εb) = 0.1249/(1239×1.0) = 1.01×10<sup>-4</sup> mol·L<sup>-1</sup></b>。',
      explain:'<p class="lead"><b>思路：</b>T = 75% → A = −lgT → c = A/(εb)。</p><ol><li>T = 0.75，A = −lg0.75 = 0.1249。</li><li>c = A/(εb) = 0.1249/(1239×1.0) = 1.008×10<sup>-4</sup> mol·L<sup>-1</sup>。</li></ol><p class="ans"><b>答案：</b>1.01×10<sup>-4</sup> mol·L<sup>-1</sup>。</p>' },
    { id:'dl7-3', type:'calc', src:'教材第7章 习题 7-4',
      stem:'<p>一未知摩尔质量的苦味酸胺，摩尔吸光系数为 1.35×10<sup>4</sup> L·mol<sup>-1</sup>·cm<sup>-1</sup>。称取该苦味酸胺 0.0250 g，用 95% 的乙醇溶解后，准确配制成 1 L 溶液，用 1.0 cm 的比色皿，在 380 nm 处测得吸光度为 0.760。求苦味酸胺的摩尔质量。</p>',
      answerText: 'c = A/(εb) = 0.760/(1.35×10<sup>4</sup>×1.0) = 5.63×10<sup>-5</sup> mol·L<sup>-1</sup>；<br>n = cV = 5.63×10<sup>-5</sup>×1.0 = 5.63×10<sup>-5</sup> mol；<br><b>M = m/n = 0.0250/5.63×10<sup>-5</sup> = 444 g·mol<sup>-1</sup></b>。',
      explain:'<p class="lead"><b>思路：</b>由 A = εbc 求浓度，再由 c、V、m 求摩尔质量。</p><ol><li>c = 0.760/(1.35×10<sup>4</sup>×1.0) = 5.63×10<sup>-5</sup> mol·L<sup>-1</sup>。</li><li>V = 1 L，n = 5.63×10<sup>-5</sup> mol。</li><li>M = m/n = 0.0250/5.63×10<sup>-5</sup> = 444 g·mol<sup>-1</sup>。</li></ol><p class="ans"><b>答案：</b>M ≈ 444 g·mol<sup>-1</sup>。</p>' },
    { id:'dl7-4', type:'calc', src:'教材第7章 习题 7-7',
      stem:'<p>已知 KMnO<sub>4</sub> 水溶液的 ε<sub>545</sub> = 2.2×10<sup>3</sup> L·mol<sup>-1</sup>·cm<sup>-1</sup>，计算此波长下 ρ = 2.0×10<sup>-5</sup> g·L<sup>-1</sup> 的高锰酸钾溶液在 3.0 cm 吸收池中的透光率；若溶液稀释 1 倍后，透光率又为多少？（M(KMnO<sub>4</sub>) = 158.03 g·mol<sup>-1</sup>）</p>',
      answerText: 'c = 2.0×10<sup>-5</sup>/158.03 = 1.266×10<sup>-7</sup> mol·L<sup>-1</sup>；<br>A = εbc = 2.2×10<sup>3</sup>×3.0×1.266×10<sup>-7</sup> = 8.36×10<sup>-4</sup>；<br><b>T = 10<sup>-A</sup> = 99.81%</b>；<br>稀释 1 倍：c 减半，A 减半 = 4.18×10<sup>-4</sup>，<b>T = 99.90%</b>。',
      explain:'<p class="lead"><b>思路：</b>先由质量浓度求物质的量浓度，再算 A，最后 T = 10<sup>-A</sup>；稀释 1 倍，c 减半，A 减半。</p><ol><li>c = ρ/M = 2.0×10<sup>-5</sup>/158.03 = 1.266×10<sup>-7</sup> mol·L<sup>-1</sup>。</li><li>A = εbc = 2.2×10<sup>3</sup>×3.0×1.266×10<sup>-7</sup> = 8.36×10<sup>-4</sup>。</li><li>T = 10<sup>-8.36×10<sup>-4</sup></sup> = 0.9981 = 99.81%。</li><li>稀释 1 倍：A′ = A/2 = 4.18×10<sup>-4</sup>，T′ = 10<sup>-4.18×10<sup>-4</sup></sup> = 0.99904 = 99.90%。</li></ol><p class="ans"><b>答案：</b>99.81%；稀释后 99.90%。</p><p><span class="warn">易错：</span>T 不是减半，而是按 10<sup>-A</sup> 变化；吸光度很小，所以透光率接近 100%。</p>' },
    { id:'dl7-5', type:'choice', src:'自编 · 依据教材第7章', stem:'<p>在吸光光度分析中，通常选择入射光的波长为：</p>', options:['最大吸收波长 λ<sub>max</sub>','最短波长','最长波长','任意波长'], answer:0,
      explain:'<p class="lead"><b>思路：</b>选择 λ<sub>max</sub> 可使 ε 最大，灵敏度最高，同时减少其他物质干扰。</p><ol><li>在 λ<sub>max</sub> 处摩尔吸光系数 ε 最大；</li><li>由 A = εbc，相同浓度下吸光度最大，测量灵敏度最高；</li><li>因此一般选 λ<sub>max</sub> 作入射光。</li></ol><p class="ans"><b>答案：</b>A。</p>' },
    { id:'dl7-6', type:'choice', src:'自编 · 依据教材第7章', stem:'<p>用分光光度计测量溶液吸光度时，为减小仪器测量误差，吸光度读数宜控制在：</p>', options:['0.01~0.05','0.2~0.8','1.0~1.5','越大越好'], answer:1,
      explain:'<p class="lead"><b>思路：</b>吸光度与透光率的测量误差关系决定了最佳读数范围。</p><ol><li>当 A 在 0.2~0.8 之间（T 约 15%~65%）时，相对测量误差较小；</li><li>A 太小（T 接近 100%）或太大（T 接近 0）时，读数相对误差都增大；</li><li>可通过调节溶液浓度或比色皿厚度使 A 落在该范围。</li></ol><p class="ans"><b>答案：</b>B。</p>' }
  ]
},
{
  id: 'dl8', book: 'dl', no: '第8章', title: '第8章 电势分析法', short: '电势分析法', weak: false,
  tags: ['参比电极','玻璃电极','pH','离子选择性电极','标准加入法','电势滴定'],
  intro: '掌握指示电极与参比电极、玻璃电极测 pH、离子选择性电极定量（标准曲线法、标准加入法）及电势滴定终点确定。',
  links: ['pc9','dl7'],
  notes: [
    { id:'dl8-n1', h:'一、电势分析法的基本原理', html:
      '<p>电势分析法：利用原电池电动势（或电极电势）与溶液中离子活度（浓度）的关系，测定离子浓度的方法。分为直接电势法（测 pH、离子选择性电极）和电势滴定法。</p>' +
      '<p>工作电池：指示电极（电极电势随被测离子浓度变化）+ 参比电极（电势恒定，如饱和甘汞电极 SCE，φ = 0.2412 V）。</p>' +
      '<p>电池电动势：<span class="formula-line">E = φ<sub>指示</sub> − φ<sub>参比</sub></span>测量时几乎没有电流通过（电池放电电流趋于 0），以减小极化。</p>' },
    { id:'dl8-n2', h:'二、pH 的玻璃电极测定', html:
      '<p>玻璃电极：玻璃膜两侧 H<sup>+</sup> 活度不同产生膜电势，<span class="formula-line">φ<sub>玻璃</sub> = K − 0.0592 pH（25 ℃）</span></p>' +
      '<p>与饱和甘汞电极组成电池：<span class="formula-line">ε = φ<sub>甘汞</sub> − φ<sub>玻璃</sub> = K′ + 0.0592 pH</span>即电池电动势随 pH 增大而增大。</p>' +
      '<p>由于 K′ 中包含不对称电势等未知常数，必须先用已知 pH 的标准缓冲溶液“定位”（校正），再测未知液：<span class="formula-line">pH<sub>x</sub> = pH<sub>s</sub> + (ε<sub>x</sub> − ε<sub>s</sub>)/0.0592</span></p>' +
      '<p>使用前玻璃电极需在去离子水中浸泡 24 h 以上，使玻璃膜表面形成水化层。</p>' },
    { id:'dl8-n3', h:'三、离子选择性电极', html:
      '<p>离子选择性电极：对特定离子有选择性响应的电极，其电极电势与离子活度（浓度）的关系符合能斯特方程：</p>' +
      '<p>阳离子：<span class="formula-line">φ = K + (0.0592/n)·lg c(M<sup>n+</sup>)</span>阴离子：<span class="formula-line">φ = K − (0.0592/n)·lg c(X<sup>n-</sup>)</span></p>' +
      '<p>常见：pH 玻璃电极、氟离子电极（LaF<sub>3</sub> 单晶膜）、铜离子电极、钙离子电极等。</p>' +
      '<p>选择性系数 K<sub>i,j</sub>：表示电极对干扰离子的响应程度，K 越小选择性越好。</p>' +
      '<div class="callout tip"><span class="co-t">注意</span>阴离子电极斜率是负的：浓度增大，电极电势减小；阳离子电极斜率是正的。</div>' },
    { id:'dl8-n4', h:'四、定量方法：标准曲线法与标准加入法', html:
      '<p><b>标准曲线法</b>：配制一系列标准溶液，测 E，作 E–lg c 图，由未知液 E 查 c。要求标准溶液与试样基体组成相近。</p>' +
      '<p><b>标准加入法</b>：向体积 V<sub>x</sub> 的试液中加入体积 V<sub>s</sub>、浓度 c<sub>s</sub> 的标准溶液，测电动势变化：<span class="formula-line">ΔE = (0.0592/n)·lg[(c<sub>x</sub>V<sub>x</sub> + c<sub>s</sub>V<sub>s</sub>)/(c<sub>x</sub>(V<sub>x</sub> + V<sub>s</sub>))]</span>适用于基体复杂、标准曲线难以匹配的试样。</p>' },
    { id:'dl8-n5', h:'五、电势滴定法', html:
      '<p>电势滴定：在滴定过程中测量电池电动势 E，以 E 对加入滴定剂体积 V 作图，由曲线确定终点。</p>' +
      '<p><b>终点确定方法</b>：① E–V 曲线法（拐点）；② ΔE/ΔV–V 曲线法（一阶微商极大值）；③ Δ<sup>2</sup>E/ΔV<sup>2</sup>–V 曲线法（二阶微商为零）。</p>' +
      '<p>优点：可用于有色、浑浊溶液；无合适指示剂时也可用；易于自动化；准确度高。</p>' +
      '<p><b>线性滴定法</b>：在计量点附近将滴定曲线线性化，外推求终点（如测极弱酸、混合酸）。</p>' }
  ],
  questions: [
    { id:'dl8-1', type:'calc', src:'教材第8章 习题 8-2',
      stem:'<p>用玻璃电极与饱和甘汞电极组成原电池，当电池溶液是 pH = 4.00 的缓冲溶液时，在 25 ℃ 时用毫伏计测得电池电动势为 0.209 V；当缓冲溶液由未知溶液代替时，毫伏计读数如下：(1) 0.312 V；(2) 0.088 V；(3) −0.017 V。试计算每个未知溶液的 pH。</p>',
      answerText: '按教材电池接法：ε = K + 0.0592 pH（25 ℃）；<br>由 pH = 4.00、ε = 0.209 V 得 K = 0.209 − 0.0592×4.00 = −0.0278 V；<br>pH = (ε + 0.0278)/0.0592：<br>(1) ε = 0.312 V → <b>pH = 5.74</b>；<br>(2) ε = 0.088 V → <b>pH = 1.96</b>；<br>(3) ε = −0.017 V → <b>pH = 0.18</b>。',
      explain:'<p class="lead"><b>思路：</b>教材中玻璃电极与饱和甘汞电极组成电池：ε = φ(甘汞) − φ(玻璃) = K + 0.0592 pH（25 ℃），即电动势随 pH 增大而增大。用标准缓冲溶液“定位”消去 K。</p><ol><li>由 pH = 4.00、ε = 0.209 V：0.209 = K + 0.0592×4.00 → K = −0.0278 V。</li><li>所以 pH = (ε + 0.0278)/0.0592。</li><li>(1) (0.312 + 0.0278)/0.0592 = 5.74；(2) (0.088 + 0.0278)/0.0592 = 1.96；(3) (−0.017 + 0.0278)/0.0592 = 0.18。</li></ol><p class="ans"><b>答案：</b>(1) 5.74；(2) 1.96；(3) 0.18。</p><p><span class="warn">易错：</span>关键是斜率正负号：按教材电池接法 ε = K + 0.0592pH；若写成减号，结果会完全相反。必须用标准缓冲溶液定位。</p>' },
    { id:'dl8-2', type:'calc', src:'教材第8章 习题 8-3',
      stem:'<p>以饱和甘汞电极做参比电极，以氟离子选择性电极做指示电极，浸入 c(F<sup>-</sup>) = 0.00100 mol·L<sup>-1</sup> 的 F<sup>-</sup> 溶液中组成原电池（氟电极为正极），测得电池电动势为 0.159 V。换用含有氟离子的待测试液，测得电池电动势为 0.212 V。计算待测液中氟离子的浓度。</p>',
      answerText: '氟离子电极为阴离子指示电极：E = K − 0.0592 lg c(F<sup>-</sup>)；<br>ΔE = 0.212 − 0.159 = 0.053 V = −0.0592 lg[c(F<sup>-</sup>)/0.00100]；<br>lg[c(F<sup>-</sup>)/0.00100] = −0.053/0.0592 = −0.895；<br>c(F<sup>-</sup>) = 0.00100×10<sup>-0.895</sup> = <b>1.27×10<sup>-4</sup> mol·L<sup>-1</sup></b>。',
      explain:'<p class="lead"><b>思路：</b>F<sup>-</sup> 是阴离子，电极电势随浓度增大而减小：φ = K − 0.0592 lg c(F<sup>-</sup>)。两次测量相减消去常数 K。</p><ol><li>E = φ<sub>氟</sub> − φ<sub>SCE</sub> = K′ − 0.0592 lg c(F<sup>-</sup>)。</li><li>E<sub>2</sub> − E<sub>1</sub> = −0.0592 lg(c<sub>2</sub>/c<sub>1</sub>)。</li><li>0.053 = −0.0592 lg(c<sub>2</sub>/0.00100) → lg(c<sub>2</sub>/0.00100) = −0.895。</li><li>c<sub>2</sub> = 0.00100×10<sup>-0.895</sup> = 1.27×10<sup>-4</sup> mol·L<sup>-1</sup>。</li></ol><p class="ans"><b>答案：</b>1.27×10<sup>-4</sup> mol·L<sup>-1</sup>。</p><p><span class="warn">易错：</span>阴离子电极斜率为负：电动势升高说明浓度降低（本题 E 从 0.159 升到 0.212，浓度从 1e-3 降到 1.27e-4，合理）。</p>' },
    { id:'dl8-3', type:'calc', src:'教材第8章 习题 8-4',
      stem:'<p>25 ℃ 时，下列电池电动势为 0.518 V：</p><p>Pt | H<sub>2</sub>(10<sup>5</sup> Pa)，HA(0.01 mol·L<sup>-1</sup>)，A<sup>-</sup>(0.01 mol·L<sup>-1</sup>) || 饱和甘汞电极</p><p>计算该弱酸的离解常数 Ka。（φ(SCE) = 0.2412 V）</p>',
      answerText: 'E = φ(SCE) − φ(H<sup>+</sup>/H<sub>2</sub>) = 0.2412 − 0.0592 lg[H<sup>+</sup>] = 0.518 V；<br>0.0592 lg[H<sup>+</sup>] = 0.2412 − 0.518 = −0.2768；<br>lg[H<sup>+</sup>] = −4.676，[H<sup>+</sup>] = 2.11×10<sup>-5</sup> mol·L<sup>-1</sup>；<br>Ka = [H<sup>+</sup>][A<sup>-</sup>]/[HA] = 2.11×10<sup>-5</sup>×0.01/0.01 = <b>2.1×10<sup>-5</sup></b>。',
      explain:'<p class="lead"><b>思路：</b>电池中 SCE 为正极、氢电极为负极，E = φ<sub>SCE</sub> − φ<sub>H</sub>；氢电极 φ<sub>H</sub> = 0.0592 lg[H<sup>+</sup>]（p(H<sub>2</sub>) = 10<sup>5</sup> Pa = p<sup>°</sup>）。</p><ol><li>E = 0.2412 − 0.0592 lg[H<sup>+</sup>] = 0.518。</li><li>0.0592 lg[H<sup>+</sup>] = 0.2412 − 0.518 = −0.2768 → lg[H<sup>+</sup>] = −4.676 → [H<sup>+</sup>] = 2.11×10<sup>-5</sup> mol·L<sup>-1</sup>。</li><li>由 Ka = [H<sup>+</sup>][A<sup>-</sup>]/[HA]，且 [A<sup>-</sup>] = [HA] = 0.01（缓冲溶液，解离对浓度影响可忽略），Ka = [H<sup>+</sup>] = 2.1×10<sup>-5</sup>。</li></ol><p class="ans"><b>答案：</b>Ka ≈ 2.1×10<sup>-5</sup>。</p><p><span class="warn">易错：</span>氢电极 φ = 0.0592 lg[H<sup>+</sup>] = −0.0592 pH；SCE 电势 0.2412 V 要记住（或题给）。</p>' },
    { id:'dl8-4', type:'calc', src:'教材第8章 习题 8-6',
      stem:'<p>25 ℃ 时，用标准加入法测定 c(Cu<sup>2+</sup>)：于 100 mL 试液中加入 c(Cu<sup>2+</sup>) = 0.020 mol·L<sup>-1</sup> 标准溶液 1 mL 后，电动势升高 20 mV，计算试液中 c(Cu<sup>2+</sup>)。</p>',
      answerText: 'Cu<sup>2+</sup> 电极为正极、n = 2：ΔE = (0.0592/2)lg[(c<sub>x</sub>V<sub>x</sub> + c<sub>s</sub>V<sub>s</sub>)/(c<sub>x</sub>(V<sub>x</sub> + V<sub>s</sub>))]；<br>0.020 = 0.0296 lg[(100c<sub>x</sub> + 0.020)/(101c<sub>x</sub>)]；<br>lg[...] = 0.6757，比值 = 4.74；<br>100c<sub>x</sub> + 0.020 = 4.74×101c<sub>x</sub>；<br><b>c<sub>x</sub> = 5.28×10<sup>-5</sup> mol·L<sup>-1</sup></b>。',
      explain:'<p class="lead"><b>思路：</b>标准加入法：加入标准溶液后，混合浓度变为 (c<sub>x</sub>V<sub>x</sub> + c<sub>s</sub>V<sub>s</sub>)/(V<sub>x</sub> + V<sub>s</sub>)。对 Cu<sup>2+</sup> 电极（阳离子，n = 2），ΔE = (0.0592/2)lg(c<sub>2</sub>/c<sub>1</sub>)。</p><ol><li>0.020 = 0.0296 lg[(100c<sub>x</sub> + 0.020)/(101c<sub>x</sub>)]。</li><li>lg[...] = 0.020/0.0296 = 0.6757 → 比值 = 10<sup>0.6757</sup> = 4.74。</li><li>100c<sub>x</sub> + 0.020 = 4.74×101c<sub>x</sub> = 478.7c<sub>x</sub> → 378.7c<sub>x</sub> = 0.020 → c<sub>x</sub> = 5.28×10<sup>-5</sup> mol·L<sup>-1</sup>。</li></ol><p class="ans"><b>答案：</b>c(Cu<sup>2+</sup>) ≈ 5.3×10<sup>-5</sup> mol·L<sup>-1</sup>。</p><p><span class="warn">易错：</span>加入标准液后总体积变为 101 mL，不能忽略；n = 2，系数 0.0592/2 = 0.0296。</p>' },
    { id:'dl8-5', type:'choice', src:'自编 · 依据教材第8章', stem:'<p>在电势分析法中，参比电极应具备的特点是：</p>', options:['电极电势随被测离子浓度变化','电极电势恒定、已知','电极电势为 0','没有电极电势'], answer:1,
      explain:'<p class="lead"><b>思路：</b>工作电池由指示电极和参比电极组成。指示电极响应被测离子，参比电极提供恒定电势基准。</p><ol><li>参比电极（如饱和甘汞电极）的电势在测量条件下恒定、已知；</li><li>指示电极的电势随被测离子浓度变化；</li><li>电池电动势 E = φ<sub>指示</sub> − φ<sub>参比</sub>，由 E 可求被测离子浓度。</li></ol><p class="ans"><b>答案：</b>B。</p>' },
    { id:'dl8-6', type:'choice', src:'自编 · 依据教材第8章', stem:'<p>用玻璃电极测定溶液 pH 时，必须先用标准缓冲溶液定位，其目的是：</p>', options:['消除不对称电势等未知常数的影响','改变电极的斜率','使电极电势为 0','增大电池电动势'], answer:0,
      explain:'<p class="lead"><b>思路：</b>玻璃电极电势 φ = K − 0.0592pH，K 中包含内参比电极电势、膜电势常数和不对称电势，无法直接计算。</p><ol><li>用已知 pH 的标准缓冲溶液测一次电动势，确定 K′；</li><li>再测未知液，通过差值计算 pH，消去未知常数；</li><li>这就是“定位”操作。</li></ol><p class="ans"><b>答案：</b>A。</p>' }
  ]
}
);