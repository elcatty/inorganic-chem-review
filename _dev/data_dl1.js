/* 定量分析简明教程（第3版）第1—4章：知识笔记 + 教材习题（含新增选择题与详细解析） */
CHAPTERS.push(
{
  id: 'dl1', book: 'dl', no: '第1章', title: '第1章 定量分析的误差和数据处理', short: '误差与数据处理', weak: false,
  tags: ['准确度','精密度','Q检验','t检验','有效数字'],
  intro: '分清准确度与精密度、系统误差与随机误差，掌握偏差计算、Q 检验、t 检验和有效数字规则。',
  links: ['dl2','pc1'],
  notes: [
    { id:'dl1-n1', h:'一、准确度与精密度', html:
      '<p><b>准确度</b>：测定结果与真实值（或标准值）的接近程度，用误差表示。误差越小，准确度越高。</p>' +
      '<p><b>精密度</b>：在相同条件下，多次平行测定结果之间相互接近的程度，用偏差表示。偏差越小，精密度越高。</p>' +
      '<p><b>二者的关系</b>：精密度是保证准确度的前提，但精密度高不一定准确度高——可能存在系统误差（如天平未校正、试剂含杂质）。</p>' +
      '<div class="callout tip"><span class="co-t">比喻</span>打靶：子弹都打在同一处但偏离靶心 → 精密度高、准确度低（系统误差）；子弹分散但平均在靶心附近 → 准确度高、精密度低（随机误差大）。</div>' },
    { id:'dl1-n2', h:'二、误差的来源与分类', html:
      '<p><b>系统误差</b>：由固定原因造成，具有单向性、重复性，可通过校正仪器、空白试验、对照试验、改进方法消除。</p>' +
      '<p>来源：仪器误差（天平两臂不等长、砝码不准）、试剂误差（试剂或蒸馏水含被测杂质）、方法误差（反应不完全、副反应）、操作误差（读数习惯偏高/偏低）。</p>' +
      '<p><b>随机误差</b>：由难以控制的偶然因素造成，服从正态分布，大小、正负不确定；可通过增加平行测定次数减小。</p>' +
      '<p><b>过失误差</b>：操作失误（如溶液溅失、记录错误），应舍弃该数据。</p>' },
    { id:'dl1-n3', h:'三、偏差、标准偏差与变异系数', html:
      '<p>设 n 次测定值为 x<sub>1</sub>…x<sub>n</sub>，平均值 x̄ = Σx<sub>i</sub>/n，偏差 d<sub>i</sub> = x<sub>i</sub> − x̄。</p>' +
      '<ul><li><b>绝对误差</b> E = x − μ；<b>相对误差</b> = E/μ × 100%。</li>' +
      '<li><b>平均偏差</b> d̄ = Σ|d<sub>i</sub>|/n；<b>相对平均偏差</b> = d̄/x̄ × 100%。</li>' +
      '<li><b>标准偏差</b> s = √[Σ(x<sub>i</sub> − x̄)<sup>2</sup>/(n − 1)]（分母 n − 1）。</li>' +
      '<li><b>相对标准偏差（变异系数）</b> RSD = s/x̄ × 100%。</li></ul>' +
      '<div class="callout warn"><span class="co-t">易错</span>标准偏差分母是 n − 1（不是 n）；平均偏差不取平方，所以正负偏差抵消后取绝对值。</div>' },
    { id:'dl1-n4', h:'四、可疑值的取舍：Q 检验法', html:
      '<p>将数据从小到大排列，可疑值只能是最大值或最小值。计算：<span class="formula-line">Q = |x<sub>可疑</sub> − x<sub>相邻</sub>| / (x<sub>max</sub> − x<sub>min</sub>)</span>若 Q<sub>计算</sub> &gt; Q<sub>表</sub>（给定置信度 P 和 n），则舍弃可疑值；否则保留。</p>' +
      '<p>教材表值（部分）：n = 4 时 Q<sub>0.90</sub> = 0.76，Q<sub>0.95</sub> = 0.71；n = 5 时 Q<sub>0.90</sub> = 0.64，Q<sub>0.95</sub> = 0.71。</p>' +
      '<div class="callout tip"><span class="co-t">注意</span>Q 检验一次只能检验一个可疑值；若两端都有可疑值，应分别检验或改用其他方法（如 Grubbs 法）。</div>' },
    { id:'dl1-n5', h:'五、显著性检验：t 检验与 F 检验', html:
      '<p><b>t 检验（与标准值比较）</b>：<span class="formula-line">t = |x̄ − μ|·√n / s</span>若 t<sub>计算</sub> &gt; t<sub>表</sub>（自由度 f = n − 1，置信度 P），说明测定结果与标准值有显著性差异，存在系统误差。</p>' +
      '<p><b>F 检验（两组精密度比较）</b>：<span class="formula-line">F = s<sub>1</sub><sup>2</sup>/s<sub>2</sub><sup>2</sup>（s<sub>1</sub> &gt; s<sub>2</sub>）</span>F &gt; F<sub>表</sub> 说明两组精密度有显著性差异；F 检验合格后再做 t 检验比较两组平均值。</p>' +
      '<div class="callout example"><span class="co-t">步骤</span>① 计算平均值、标准偏差；② 做 F 检验（若比较两组）；③ 做 t 检验；④ 查表比较，得出结论。</div>' },
    { id:'dl1-n6', h:'六、有效数字及运算规则', html:
      '<p><b>有效数字</b>：测量中实际能测得的数字，最后一位是估读的（可疑数字）。</p>' +
      '<ul><li>“0”的作用：非零数字之间的 0、末尾的 0 是有效数字；前面的 0 只起定位作用，不是有效数字。如 0.0250 有 3 位有效数字。</li>' +
      '<li>科学记数法：2.50×10<sup>4</sup> 表示 3 位有效数字。</li>' +
      '<li>对数（pH、pKa、lgK）：有效数字位数由<b>小数部分</b>决定。如 pH = 4.75 对应 [H<sup>+</sup>] 两位有效数字。</li></ul>' +
      '<p><b>运算规则</b>：加减法按小数点后位数最少的数据保留；乘除法按有效数字位数最少的数据保留；修约采用“四舍六入五成双”。</p>' +
      '<div class="callout warn"><span class="co-t">易错</span>0.02500 − 0.01921 = 0.00579，结果只有 3 位有效数字，而不是 5 位；中间结果可多保留一位，最后再修约。</div>' }
  ],
  questions: [
    { id:'dl1-1', type:'calc', src:'教材第1章 习题 1-1',
      stem:'<p>用氧化还原滴定法测定纯品 FeSO<sub>4</sub>·7H<sub>2</sub>O 中铁的质量分数，4 次平行测定结果分别为 20.10%、20.03%、20.04%、20.05%。计算测定结果的平均值、绝对误差、相对误差、平均偏差、相对平均偏差、标准偏差及变异系数。</p>',
      answerText: 'x̄ = 20.055% ≈ <b>20.06%</b>；理论值 w(Fe) = 55.85/278.0 = 20.09%；<br>绝对误差 = 20.055% − 20.09% = <b>−0.03%</b>；相对误差 = −0.03/20.09 = <b>−0.16%</b>；<br>平均偏差 d̄ = (0.045+0.025+0.015+0.005)/4 = <b>0.0225% ≈ 0.02%</b>；<br>相对平均偏差 = 0.0225/20.055 = <b>0.11%</b>；<br>s = √(0.0029/3) = <b>0.031%</b>；RSD = 0.031/20.055 = <b>0.15%</b>。',
      explain:'<p class="lead"><b>思路：</b>先求平均值，再算真值（理论含铁量），依次求各类偏差。</p><ol><li>平均值 x̄ = (20.10+20.03+20.04+20.05)/4 = 20.055%。</li><li>FeSO<sub>4</sub>·7H<sub>2</sub>O 的摩尔质量 M = 55.85 + 32.07 + 64.00 + 7×18.02 = 278.0 g·mol<sup>-1</sup>，理论 w(Fe) = 55.85/278.0 = 20.09%。</li><li>绝对误差 = x̄ − 真值 = 20.055 − 20.09 = −0.032% ≈ −0.03%；相对误差 = −0.032/20.09×100% = −0.16%。</li><li>各次偏差 d<sub>i</sub> = x<sub>i</sub> − x̄：+0.045、−0.025、−0.015、−0.005；平均偏差 d̄ = Σ|d<sub>i</sub>|/4 = 0.0225%。</li><li>相对平均偏差 = 0.0225/20.055×100% = 0.11%。</li><li>标准偏差 s = √[Σd<sub>i</sub><sup>2</sup>/(n−1)] = √[(0.002025+0.000625+0.000225+0.000025)/3] = √(0.0029/3) = 0.0311%。</li><li>变异系数 RSD = s/x̄×100% = 0.0311/20.055×100% = 0.155% ≈ 0.15%。</li></ol><p class="ans"><b>答案：</b>x̄ = 20.06%；绝对误差 −0.03%；相对误差 −0.16%；平均偏差 0.02%；相对平均偏差 0.11%；s = 0.031%；RSD = 0.15%。</p><p><span class="warn">易错：</span>标准偏差分母是 n − 1 = 3，不是 4；绝对误差带单位（%），相对误差用百分数表示。</p>' },
    { id:'dl1-2', type:'calc', src:'教材第1章 习题 1-3',
      stem:'<p>某试样 5 次测定结果为 12.42%、12.34%、12.38%、12.33%、12.47%。数据 12.47% 是否应舍弃？（P = 0.95）</p>',
      answerText: '排序：12.33、12.34、12.38、12.42、12.47；<br>Q = (12.47 − 12.42)/(12.47 − 12.33) = 0.05/0.14 = <b>0.36</b>；<br>查表 Q<sub>0.95,4</sub> = <b>0.71</b>（教材值）；0.36 < 0.71，<b>12.47% 应保留</b>。',
      explain:'<p class="lead"><b>思路：</b>Q 检验法：将数据从小到大排列，可疑值只能是最大值或最小值。</p><ol><li>排序：12.33、12.34、12.38、12.42、12.47；可疑值为最大值 12.47，与它相邻的是 12.42。</li><li>极差 = 12.47 − 12.33 = 0.14。</li><li>Q = |12.47 − 12.42|/0.14 = 0.05/0.14 = 0.357 ≈ 0.36。</li><li>查 Q 表（P = 0.95，n = 5，自由度 n − 2 = 3? 注意 Q 表按 n 查，Q<sub>0.95,4</sub> = 0.71 是教材给出的值）。Q<sub>计算</sub> &lt; Q<sub>表</sub>，不能舍弃。</li></ol><p class="ans"><b>答案：</b>12.47% 应保留。</p><p><span class="warn">易错：</span>分母是极差（最大值 − 最小值），不是相邻两数之差；Q 检验只能逐次检验一个可疑值。</p>' },
    { id:'dl1-3', type:'calc', src:'教材第1章 习题 1-4',
      stem:'<p>某分析人员测定试样中 Cl 的质量分数，结果如下：21.64%、21.62%、21.66%、21.58%。已知标准值为 21.42%。问置信度为 0.95 时，分析结果中是否存在系统误差？（t<sub>0.95,3</sub> = 3.18）</p>',
      answerText: 'x̄ = (21.64+21.62+21.66+21.58)/4 = <b>21.63%</b>；<br>s = √(0.0035/3) = <b>0.034%</b>；<br>t = |x̄ − μ|√n/s = |21.625 − 21.42|×2/0.0342 = <b>12.0</b>；<br>t = 12.0 > t<sub>0.95,3</sub> = 3.18，<b>存在显著的系统误差</b>。',
      explain:'<p class="lead"><b>思路：</b>用 t 检验判断平均值与标准值是否有显著性差异，从而判断是否存在系统误差。</p><ol><li>x̄ = (21.64+21.62+21.66+21.58)/4 = 21.625% ≈ 21.63%。</li><li>偏差：+0.015、−0.005、+0.035、−0.045；平方和 = 0.000225+0.000025+0.001225+0.002025 = 0.0035；s = √(0.0035/3) = 0.0342%。</li><li>t = |x̄ − μ|√n/s = |21.625 − 21.42|×√4/0.0342 = 0.205×2/0.0342 = 12.0。</li><li>查表 t<sub>0.95,3</sub> = 3.18；t<sub>计算</sub> &gt; t<sub>表</sub>，说明平均值与标准值有显著性差异，存在系统误差。</li></ol><p class="ans"><b>答案：</b>存在显著的系统误差。</p><p><span class="k">结论解读：</span>精密度很好（s 很小），但准确度差，应查找系统误差来源（仪器、试剂、方法等）。</p>' },
    { id:'dl1-4', type:'calc', src:'教材第1章 习题 1-6',
      stem:'<p>某试样中待测组分的质量分数经 4 次测定，结果为 30.49%、30.52%、30.60%、30.12%。应该怎样报告分析结果？（P = 0.90，Q<sub>0.90,4</sub> = 0.76）</p>',
      answerText: '排序：30.12、30.49、30.52、30.60；<br>Q = (30.49 − 30.12)/(30.60 − 30.12) = 0.37/0.48 = <b>0.77</b> > Q<sub>0.90,4</sub> = 0.76，<b>舍弃 30.12%</b>；<br>余下 3 个：x̄ = 30.54%，s = 0.057% ≈ 0.06%；<br>报告：<b>x̄ = 30.54%，s = 0.06%，n = 3</b>（或 30.54% ± 0.06%）。',
      explain:'<p class="lead"><b>思路：</b>先做 Q 检验决定是否舍弃可疑值，再对保留数据求平均值和标准偏差并报告。</p><ol><li>排序：30.12、30.49、30.52、30.60；可疑值 30.12，相邻 30.49，极差 0.48。</li><li>Q = (30.49 − 30.12)/0.48 = 0.37/0.48 = 0.771 &gt; Q<sub>0.90,4</sub> = 0.76，舍弃 30.12%。</li><li>余下 30.49、30.52、30.60：平均值 = 30.5367% ≈ 30.54%；偏差 −0.0467、−0.0167、+0.0633，平方和 = 0.00218+0.000279+0.00401 = 0.00647，s = √(0.00647/2) = 0.0569% ≈ 0.06%。</li><li>报告应同时给出平均值、标准偏差和测定次数，有效数字与原始数据一致（保留两位小数）。</li></ol><p class="ans"><b>答案：</b>舍弃 30.12%，报告 x̄ = 30.54%，s = 0.06%，n = 3。</p><p><span class="warn">易错：</span>舍弃数据后要重新计算平均值和 s；报告时不能只写平均值而不给 s 和 n。</p>' },
    { id:'dl1-5', type:'fill', src:'教材第1章 习题 1-7',
      stem:'<p>(1) 用返滴定法测定某组分含量，w = 0.1023 mol·L<sup>-1</sup> × (0.02500 L − 0.01921 L) × 106.0 g·mol<sup>-1</sup> / 0.5123 g，计算结果应以几位有效数字报出？<br>(2) 已知 pH = 4.75，则 c(H<sup>+</sup>) = ______。<br>(3) 已知 c(H<sup>+</sup>) = 2.20×10<sup>-3</sup> mol·L<sup>-1</sup>，则 pH = ______。</p>',
      answerText: '(1) 0.02500 − 0.01921 = 0.00579（3 位有效数字），结果应报 <b>3 位有效数字</b>，w = <b>0.123（12.3%）</b>；<br>(2) c(H<sup>+</sup>) = 10<sup>-4.75</sup> = <b>1.8×10<sup>-5</sup> mol·L<sup>-1</sup></b>（两位有效数字）；<br>(3) pH = −lg(2.20×10<sup>-3</sup>) = <b>2.658</b>。',
      explain:'<p class="lead"><b>思路：</b>有效数字运算规则：加减法看小数点后位数，乘除法看有效数字位数；对数看小数部分。</p><ol><li><b>(1)</b> 先算减法：0.02500 与 0.01921 都是小数点后 5 位，差 0.00579 只有 3 位有效数字。再乘除：0.1023（4 位）、0.00579（3 位）、106.0（4 位）、0.5123（4 位），结果按最少的 3 位有效数字。w = 0.1023×0.00579×106.0/0.5123 = 0.1226 ≈ 0.123。</li><li><b>(2)</b> pH = 4.75 的小数部分是两位有效数字，所以 [H<sup>+</sup>] 保留两位：10<sup>-4.75</sup> = 1.78×10<sup>-5</sup> ≈ 1.8×10<sup>-5</sup> mol·L<sup>-1</sup>。</li><li><b>(3)</b> 2.20×10<sup>-3</sup> 是三位有效数字，pH 应保留三位小数：pH = 3 − lg2.20 = 3 − 0.342 = 2.658。</li></ol><p class="ans"><b>答案：</b>(1) 3 位，0.123；(2) 1.8×10<sup>-5</sup> mol·L<sup>-1</sup>；(3) 2.658。</p><p><span class="warn">易错：</span>pH 的整数部分只表示数量级，不决定有效数字位数；减法可能使有效数字位数大幅减少。</p>' },
    { id:'dl1-6', type:'choice', src:'自编 · 依据教材第1章', stem:'<p>下列情况中，属于系统误差的是：</p>', options:['天平两臂不等长','几次读数时最后一位估计值略有不同','称量时试样不慎溅失','滴定终点判断偶然偏早或偏晚'], answer:0,
      explain:'<p class="lead"><b>思路：</b>系统误差由固定原因造成，具有单向性、重复性；随机误差由偶然因素造成。</p><ul><li>A：天平两臂不等长是仪器本身的固定缺陷，每次称量都产生同方向误差，属于系统误差；</li><li>B：估计读数的微小差异是随机误差；</li><li>C：试样溅失是操作过失，属于过失误差；</li><li>D：终点判断的偶然差异是随机误差。</li></ul><p class="ans"><b>答案：</b>A。</p>' },
    { id:'dl1-7', type:'choice', src:'自编 · 依据教材第1章', stem:'<p>用标准方法测定某试样，多次测定的结果精密度很高，但平均值与标准值有明显差异，最可能的原因是：</p>', options:['随机误差太大','存在系统误差','测定次数太少','有效数字保留太少'], answer:1,
      explain:'<p class="lead"><b>思路：</b>精密度高说明随机误差小；平均值偏离标准值说明存在固定方向的误差。</p><ol><li>精密度高 → 随机误差小、重复性好；</li><li>平均值与标准值显著差异 → 系统误差（如仪器未校正、试剂不纯、方法误差）；</li><li>应做对照试验、空白试验、校正仪器来查找和消除。</li></ol><p class="ans"><b>答案：</b>B。</p>' },
    { id:'dl1-8', type:'choice', src:'自编 · 依据教材第1章', stem:'<p>下列数据中，有效数字为三位的是：</p>', options:['0.025','0.250','2.500','0.0025'], answer:1,
      explain:'<p class="lead"><b>思路：</b>有效数字从第一个非零数字算起，末尾的 0 是有效数字，前面的 0 只起定位作用。</p><ul><li>0.025：2 位（2、5）；</li><li>0.250：3 位（2、5、0）；</li><li>2.500：4 位；</li><li>0.0025：2 位。</li></ul><p class="ans"><b>答案：</b>B。</p>' }
  ]
},
{
  id: 'dl2', book: 'dl', no: '第2章', title: '第2章 滴定分析法概述', short: '滴定分析概述', weak: false,
  tags: ['滴定方式','基准物质','标准溶液','滴定度','返滴定'],
  intro: '掌握滴定分析对反应的要求、基准物质与标准溶液、滴定度和各类滴定计算（直接、返滴定、间接）。',
  links: ['pc1','dl3','dl4','dl5','dl6'],
  notes: [
    { id:'dl2-n1', h:'一、滴定分析法对反应的要求', html:
      '<p>滴定分析（容量分析）：用已知准确浓度的标准溶液，通过滴定管滴加到被测溶液中，直到反应完全（化学计量点），根据消耗的体积计算被测物含量。</p>' +
      '<p>对滴定反应的要求：</p><ul><li>反应按确定的化学计量关系进行；</li><li>反应完全，程度 ≥ 99.9%；</li><li>反应速率快（慢反应可加热或加催化剂）；</li><li>有简便可靠的方法确定终点（指示剂或仪器）。</li></ul>' +
      '<p>滴定方式：<b>直接滴定</b>、<b>返滴定</b>（先加过量标准溶液，再用另一标准溶液滴定剩余量）、<b>置换滴定</b>（如用 K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> 置换出 I<sub>2</sub> 再用 Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> 滴定）、<b>间接滴定</b>（如 KMnO<sub>4</sub> 间接测 Ca<sup>2+</sup>）。</p>' },
    { id:'dl2-n2', h:'二、基准物质与标准溶液', html:
      '<p><b>基准物质</b>：用来直接配制或标定标准溶液的物质。要求：组成与化学式完全相符；纯度高（≥99.9%）；性质稳定（不吸湿、不风化、不与空气反应）；摩尔质量较大（减少称量误差）。</p>' +
      '<p>常用基准物质：Na<sub>2</sub>CO<sub>3</sub>（标定 HCl）、Na<sub>2</sub>C<sub>2</sub>O<sub>4</sub>（标定 KMnO<sub>4</sub>）、K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>（标定 Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>）、邻苯二甲酸氢钾 KHC<sub>8</sub>H<sub>4</sub>O<sub>4</sub>（标定 NaOH）、NaCl（标定 AgNO<sub>3</sub>）、CaCO<sub>3</sub>（标定 EDTA）。</p>' +
      '<p><b>标准溶液</b>：已知准确浓度的溶液。配制方法：直接法（基准物质准确称量、溶解、定容）和标定法（先配近似浓度，再用基准物质或标准溶液标定）。</p>' +
      '<p><b>滴定度</b> T(B/A)：每毫升标准溶液 A 相当于被测物质 B 的质量（g·mL<sup>-1</sup>）：<span class="formula-line">T(B/A) = c(A)·M(B)/1000（按 1:1 计量关系）</span></p>' },
    { id:'dl2-n3', h:'三、滴定分析的计算', html:
      '<p>核心公式：n = cV；化学计量关系 n(B)/n(A) = b/a。</p>' +
      '<ul><li><b>直接滴定</b>：aA + bB → 产物，n(B) = (b/a)·c(A)·V(A)。</li>' +
      '<li><b>返滴定</b>：n<sub>被测</sub> = n<sub>加入总量</sub> − n<sub>剩余量</sub>。</li>' +
      '<li><b>质量分数</b>：w(B) = n(B)·M(B)/m<sub>样</sub> × 100%。</li>' +
      '<li><b>质量浓度</b>：ρ(B) = n(B)·M(B)/V<sub>样</sub>（g·L<sup>-1</sup>）。</li></ul>' +
      '<div class="callout warn"><span class="co-t">易错</span>注意体积单位（mL 与 L）；注意化学计量数（Na<sub>2</sub>CO<sub>3</sub> 与 HCl 是 1:2，K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> 与 Fe<sup>2+</sup> 是 1:6，MnO<sub>4</sub><sup>-</sup> 与 C<sub>2</sub>O<sub>4</sub><sup>2-</sup> 是 2:5）。</div>' },
    { id:'dl2-n4', h:'四、滴定分析中的误差控制', html:
      '<p>滴定分析的相对误差一般要求 ≤ 0.1%。为减小误差：</p><ul>' +
      '<li>称量：分析天平绝对误差约 ±0.0001 g，称样量一般 ≥ 0.2 g；</li>' +
      '<li>体积：滴定管读数误差约 ±0.02 mL，消耗体积一般 ≥ 20 mL；</li>' +
      '<li>标准溶液浓度不宜过稀（一般 0.1 mol·L<sup>-1</sup> 左右）；</li>' +
      '<li>平行测定 2~3 次，取平均值。</li></ul>' +
      '<div class="callout tip"><span class="co-t">联系</span>这解释了为什么滴定管要用 25 mL 或 50 mL 规格、为什么标准溶液浓度不能太低（参见 <span class="wikilink" data-link="dl3">酸碱滴定</span>）。</div>' }
  ],
  questions: [
    { id:'dl2-1', type:'calc', src:'教材第2章 习题 2-1',
      stem:'<p>配制 c(H<sub>2</sub>SO<sub>4</sub>) = 0.2 mol·L<sup>-1</sup> 的硫酸和 c(NaOH) = 0.1 mol·L<sup>-1</sup> 的氢氧化钠溶液各 500 mL，需密度 ρ(H<sub>2</sub>SO<sub>4</sub>) = 1.84 g·mL<sup>-1</sup>、质量分数 w(H<sub>2</sub>SO<sub>4</sub>) = 95% 的浓 H<sub>2</sub>SO<sub>4</sub> 多少毫升？NaOH 固体多少克？</p>',
      answerText: 'H<sub>2</sub>SO<sub>4</sub>：n = 0.2×0.500 = 0.10 mol，m = 0.10×98.08 = 9.81 g；<br>浓硫酸质量 = 9.81/0.95 = 10.33 g，体积 = 10.33/1.84 = <b>5.6 mL</b>；<br>NaOH：n = 0.1×0.500 = 0.050 mol，<b>m = 0.050×40.00 = 2.0 g</b>。',
      explain:'<p class="lead"><b>思路：</b>先算所需纯溶质的物质的量和质量，再按质量分数、密度换算成浓溶液体积。</p><ol><li>H<sub>2</sub>SO<sub>4</sub>：n = cV = 0.2×0.500 = 0.10 mol；M = 98.08 g·mol<sup>-1</sup>，m = 0.10×98.08 = 9.81 g。</li><li>浓硫酸中 H<sub>2</sub>SO<sub>4</sub> 质量分数 95%，需浓硫酸溶液质量 = 9.81/0.95 = 10.33 g；体积 = 10.33/1.84 = 5.61 mL。</li><li>NaOH：n = 0.1×0.500 = 0.050 mol；M = 40.00 g·mol<sup>-1</sup>，m = 0.050×40.00 = 2.00 g。</li></ol><p class="ans"><b>答案：</b>浓 H<sub>2</sub>SO<sub>4</sub> 约 5.6 mL；NaOH 固体 2.0 g。</p><p><span class="warn">易错：</span>体积单位要换成 L（500 mL = 0.500 L）；浓硫酸体积不能直接用质量除以 1（要除以密度和纯度）。操作时将浓硫酸缓慢倒入水中并搅拌。</p>' },
    { id:'dl2-2', type:'calc', src:'教材第2章 习题 2-3',
      stem:'<p>称取基准物草酸（H<sub>2</sub>C<sub>2</sub>O<sub>4</sub>·2H<sub>2</sub>O）1.6484 g，配制成 250.0 mL 容量瓶中，计算 c(H<sub>2</sub>C<sub>2</sub>O<sub>4</sub>)。</p>',
      answerText: 'M(H<sub>2</sub>C<sub>2</sub>O<sub>4</sub>·2H<sub>2</sub>O) = 126.07 g·mol<sup>-1</sup>；<br>n = 1.6484/126.07 = 1.3075×10<sup>-2</sup> mol；<br><b>c = 1.3075×10<sup>-2</sup>/0.2500 = 0.05230 mol·L<sup>-1</sup></b>。',
      explain:'<p class="lead"><b>思路：</b>n = m/M，c = n/V。注意基准物是二水合草酸，摩尔质量要包含结晶水。</p><ol><li>M(H<sub>2</sub>C<sub>2</sub>O<sub>4</sub>·2H<sub>2</sub>O) = 2×1.008 + 2×12.01 + 4×16.00 + 2×18.02 = 126.07 g·mol<sup>-1</sup>。</li><li>n = 1.6484/126.07 = 0.013075 mol。</li><li>V = 250.0 mL = 0.2500 L，c = 0.013075/0.2500 = 0.05230 mol·L<sup>-1</sup>。</li></ol><p class="ans"><b>答案：</b>c(H<sub>2</sub>C<sub>2</sub>O<sub>4</sub>) = 0.05230 mol·L<sup>-1</sup>。</p><p><span class="warn">易错：</span>若误用无水草酸 M = 90.04，会得到错误结果；容量瓶体积 250.0 mL 要换算成 0.2500 L。</p>' },
    { id:'dl2-3', type:'calc', src:'教材第2章 习题 2-5',
      stem:'<p>工业硼砂 1.000 g，用 c(HCl) = 0.2000 mol·L<sup>-1</sup> 的盐酸 25.00 mL 恰滴定至终点：</p><p>Na<sub>2</sub>B<sub>4</sub>O<sub>7</sub>·10H<sub>2</sub>O + 2HCl = 4H<sub>3</sub>BO<sub>3</sub> + 2NaCl + 5H<sub>2</sub>O</p><p>计算样品中 w(Na<sub>2</sub>B<sub>4</sub>O<sub>7</sub>·10H<sub>2</sub>O)、w(Na<sub>2</sub>B<sub>4</sub>O<sub>7</sub>)、w(B)。</p>',
      answerText: 'n(HCl) = 0.2000×0.02500 = 5.000×10<sup>-3</sup> mol；<br>n(硼砂) = n(HCl)/2 = 2.500×10<sup>-3</sup> mol；<br>m(硼砂) = 2.500×10<sup>-3</sup>×381.37 = 0.9534 g，<b>w(硼砂) = 95.34%</b>；<br>m(Na<sub>2</sub>B<sub>4</sub>O<sub>7</sub>) = 2.500×10<sup>-3</sup>×201.22 = 0.5031 g，<b>w(Na<sub>2</sub>B<sub>4</sub>O<sub>7</sub>) = 50.31%</b>；<br>m(B) = 4×2.500×10<sup>-3</sup>×10.81 = 0.1081 g，<b>w(B) = 10.81%</b>。',
      explain:'<p class="lead"><b>思路：</b>由化学方程式确定计量关系：1 mol 硼砂消耗 2 mol HCl；再分别按不同“被测形式”换算质量分数。</p><ol><li>n(HCl) = 0.2000×0.02500 = 5.000×10<sup>-3</sup> mol。</li><li>n(Na<sub>2</sub>B<sub>4</sub>O<sub>7</sub>·10H<sub>2</sub>O) = n(HCl)/2 = 2.500×10<sup>-3</sup> mol。</li><li>M(硼砂) = 2×22.99 + 4×10.81 + 7×16.00 + 10×18.02 = 381.37 g·mol<sup>-1</sup>；m = 2.500×10<sup>-3</sup>×381.37 = 0.9534 g；w = 0.9534/1.000 = 95.34%。</li><li>M(Na<sub>2</sub>B<sub>4</sub>O<sub>7</sub>) = 201.22 g·mol<sup>-1</sup>；m = 2.500×10<sup>-3</sup>×201.22 = 0.5031 g；w = 50.31%。</li><li>每个硼砂含 4 个 B：n(B) = 4×2.500×10<sup>-3</sup> mol，m(B) = 0.01081 g? 计算：4×2.500×10<sup>-3</sup>×10.81 = 0.1081 g；w = 10.81%。</li></ol><p class="ans"><b>答案：</b>w(硼砂) = 95.34%，w(Na<sub>2</sub>B<sub>4</sub>O<sub>7</sub>) = 50.31%，w(B) = 10.81%。</p><p><span class="warn">易错：</span>三种质量分数的“被测形式”不同，摩尔质量不同；B 的物质的量是硼砂的 4 倍。</p>' },
    { id:'dl2-4', type:'calc', src:'教材第2章 习题 2-6',
      stem:'<p>0.2000 g BaCO<sub>3</sub> 与 Na<sub>2</sub>CO<sub>3</sub> 的混合物，完全中和需 30.00 mL c(HCl) = 0.100 mol·L<sup>-1</sup> 的盐酸（生成 CO<sub>2</sub>）。计算样品中 w(BaCO<sub>3</sub>) 和 w(Na<sub>2</sub>CO<sub>3</sub>)。</p>',
      answerText: 'n(HCl) = 0.100×0.03000 = 3.000×10<sup>-3</sup> mol；<br>设 BaCO<sub>3</sub> 为 x mol、Na<sub>2</sub>CO<sub>3</sub> 为 y mol：<br>x + y = 1.500×10<sup>-3</sup>；197.34x + 105.99y = 0.2000；<br>解得 x = 4.49×10<sup>-4</sup> mol，y = 1.051×10<sup>-3</sup> mol；<br><b>w(BaCO<sub>3</sub>) = 44.3%，w(Na<sub>2</sub>CO<sub>3</sub>) = 55.7%</b>。',
      explain:'<p class="lead"><b>思路：</b>两种碳酸盐与 HCl 都按 1:2 反应，列“物质的量方程 + 质量方程”联立求解。</p><ol><li>CO<sub>3</sub><sup>2-</sup> + 2H<sup>+</sup> = CO<sub>2</sub>↑ + H<sub>2</sub>O，所以 x + y = n(HCl)/2 = 3.000×10<sup>-3</sup>/2 = 1.500×10<sup>-3</sup> mol。</li><li>质量方程：M(BaCO<sub>3</sub>) = 197.34，M(Na<sub>2</sub>CO<sub>3</sub>) = 105.99，197.34x + 105.99y = 0.2000。</li><li>联立解得 x = 4.49×10<sup>-4</sup> mol，y = 1.051×10<sup>-3</sup> mol。</li><li>w(BaCO<sub>3</sub>) = 4.49×10<sup>-4</sup>×197.34/0.2000 = 44.3%；w(Na<sub>2</sub>CO<sub>3</sub>) = 55.7%。</li></ol><p class="ans"><b>答案：</b>w(BaCO<sub>3</sub>) = 44.3%，w(Na<sub>2</sub>CO<sub>3</sub>) = 55.7%。</p><p><span class="warn">易错：</span>不要忘记两种盐都消耗 2 mol HCl；方程组中 x、y 的单位是 mol。</p>' },
    { id:'dl2-5', type:'calc', src:'教材第2章 习题 2-8',
      stem:'<p>称取含 Ca(ClO<sub>3</sub>)<sub>2</sub> 试样 0.2000 g，溶解后将溶液调至强酸性，加入 c(Fe<sup>2+</sup>) = 0.1000 mol·L<sup>-1</sup> 的硫酸亚铁标准溶液 26.00 mL，将 ClO<sub>3</sub><sup>-</sup> 还原为 Cl<sup>-</sup>：</p><p>ClO<sub>3</sub><sup>-</sup> + 6Fe<sup>2+</sup> + 6H<sup>+</sup> = Cl<sup>-</sup> + 6Fe<sup>3+</sup> + 3H<sub>2</sub>O</p><p>过量 Fe<sup>2+</sup> 用 c(K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>) = 0.02000 mol·L<sup>-1</sup> 的重铬酸钾溶液滴定至终点，用去 10.00 mL：</p><p>Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> + 6Fe<sup>2+</sup> + 14H<sup>+</sup> = 2Cr<sup>3+</sup> + 6Fe<sup>3+</sup> + 7H<sub>2</sub>O</p><p>计算试样中 Ca(ClO<sub>3</sub>)<sub>2</sub> 的质量分数。已知 M(Ca(ClO<sub>3</sub>)<sub>2</sub>) = 206.98 g·mol<sup>-1</sup>。</p>',
      answerText: 'n(Fe<sup>2+</sup>)<sub>总</sub> = 0.1000×0.02600 = 2.600×10<sup>-3</sup> mol；<br>n(Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup>) = 0.02000×0.01000 = 2.000×10<sup>-4</sup> mol；<br>n(Fe<sup>2+</sup>)<sub>过量</sub> = 6×2.000×10<sup>-4</sup> = 1.200×10<sup>-3</sup> mol；<br>n(Fe<sup>2+</sup>)<sub>与ClO3-反应</sub> = 2.600×10<sup>-3</sup> − 1.200×10<sup>-3</sup> = 1.400×10<sup>-3</sup> mol；<br>n(ClO<sub>3</sub><sup>-</sup>) = 1.400×10<sup>-3</sup>/6 = 2.333×10<sup>-4</sup> mol，n(Ca(ClO<sub>3</sub>)<sub>2</sub>) = 1.167×10<sup>-4</sup> mol；<br><b>w = 1.167×10<sup>-4</sup>×206.98/0.2000 = 12.07%</b>。',
      explain:'<p class="lead"><b>思路：</b>这是返滴定：先加过量 Fe<sup>2+</sup> 还原 ClO<sub>3</sub><sup>-</sup>，再用 K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> 滴定剩余 Fe<sup>2+</sup>。</p><ol><li>n(Fe<sup>2+</sup>)<sub>总</sub> = 0.1000×0.02600 = 2.600×10<sup>-3</sup> mol。</li><li>由第二个反应，1 mol Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup> 对应 6 mol Fe<sup>2+</sup>，故 n(Fe<sup>2+</sup>)<sub>过量</sub> = 6×0.02000×0.01000 = 1.200×10<sup>-3</sup> mol。</li><li>与 ClO<sub>3</sub><sup>-</sup> 反应的 Fe<sup>2+</sup> = 2.600×10<sup>-3</sup> − 1.200×10<sup>-3</sup> = 1.400×10<sup>-3</sup> mol。</li><li>由第一个反应，1 mol ClO<sub>3</sub><sup>-</sup> 对应 6 mol Fe<sup>2+</sup>，n(ClO<sub>3</sub><sup>-</sup>) = 1.400×10<sup>-3</sup>/6 = 2.333×10<sup>-4</sup> mol；1 mol Ca(ClO<sub>3</sub>)<sub>2</sub> 含 2 mol ClO<sub>3</sub><sup>-</sup>，n(Ca(ClO<sub>3</sub>)<sub>2</sub>) = 1.167×10<sup>-4</sup> mol。</li><li>w = 1.167×10<sup>-4</sup>×206.98/0.2000 = 12.07%。</li></ol><p class="ans"><b>答案：</b>12.07%。</p><p><span class="warn">易错：</span>返滴定中“过量”部分要由第二个反应算出并从总量中减去；注意 Ca(ClO<sub>3</sub>)<sub>2</sub> 与 ClO<sub>3</sub><sup>-</sup> 是 1:2。</p>' },
    { id:'dl2-6', type:'calc', src:'教材第2章 习题 2-9',
      stem:'<p>用 KMnO<sub>4</sub> 法间接测定石灰石中 CaO 的含量。若试样中 CaO 含量约为 40%，为使滴定时消耗 c(KMnO<sub>4</sub>) = 0.02 mol·L<sup>-1</sup> 的高锰酸钾标准溶液约 30 mL，应该称取试样多少克？</p>',
      answerText: 'n(KMnO<sub>4</sub>) = 0.02×0.030 = 6.0×10<sup>-4</sup> mol；<br>间接法：2MnO<sub>4</sub><sup>-</sup> ~ 5C<sub>2</sub>O<sub>4</sub><sup>2-</sup> ~ 5CaO；<br>n(CaO) = (5/2)×6.0×10<sup>-4</sup> = 1.5×10<sup>-3</sup> mol；<br>m(CaO) = 1.5×10<sup>-3</sup>×56.08 = 0.0841 g；<br><b>m<sub>试样</sub> = 0.0841/0.40 = 0.21 g</b>。',
      explain:'<p class="lead"><b>思路：</b>KMnO<sub>4</sub> 滴定的是 Ca<sup>2+</sup> 沉淀为 CaC<sub>2</sub>O<sub>4</sub> 后释放出的 C<sub>2</sub>O<sub>4</sub><sup>2-</sup>，属于间接滴定。</p><ol><li>反应：2MnO<sub>4</sub><sup>-</sup> + 5C<sub>2</sub>O<sub>4</sub><sup>2-</sup> + 16H<sup>+</sup> = 2Mn<sup>2+</sup> + 10CO<sub>2</sub> + 8H<sub>2</sub>O，所以 n(C<sub>2</sub>O<sub>4</sub><sup>2-</sup>) = (5/2)n(MnO<sub>4</sub><sup>-</sup>)。</li><li>n(MnO<sub>4</sub><sup>-</sup>) = 0.02×0.030 = 6.0×10<sup>-4</sup> mol，n(CaO) = n(C<sub>2</sub>O<sub>4</sub><sup>2-</sup>) = 1.5×10<sup>-3</sup> mol。</li><li>m(CaO) = 1.5×10<sup>-3</sup>×56.08 = 0.0841 g。</li><li>试样中 CaO 约 40%，m<sub>试样</sub> = 0.0841/0.40 = 0.21 g。</li></ol><p class="ans"><b>答案：</b>约 0.21 g。</p><p><span class="warn">易错：</span>计量关系是 2:5（MnO<sub>4</sub><sup>-</sup>:C<sub>2</sub>O<sub>4</sub><sup>2-</sup>），不是 1:1；n(CaO) = n(C<sub>2</sub>O<sub>4</sub><sup>2-</sup>)。</p>' },
    { id:'dl2-7', type:'choice', src:'自编 · 依据教材第2章', stem:'<p>下列物质中，不能直接用作基准物质的是：</p>', options:['Na<sub>2</sub>CO<sub>3</sub>','K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>','NaOH','NaCl'], answer:2,
      explain:'<p class="lead"><b>思路：</b>基准物质要求组成确定、纯度高、性质稳定、不吸湿不风化。</p><ul><li>Na<sub>2</sub>CO<sub>3</sub>：干燥后稳定，可作基准物（标定 HCl）；</li><li>K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>：稳定、易提纯，可作基准物；</li><li>NaOH：易吸收空气中的水分和 CO<sub>2</sub>，纯度和组成不确定，不能直接作基准物，只能先配近似浓度再标定；</li><li>NaCl：纯度高、稳定，可作基准物（标定 AgNO<sub>3</sub>）。</li></ul><p class="ans"><b>答案：</b>C。</p>' },
    { id:'dl2-8', type:'choice', src:'自编 · 依据教材第2章', stem:'<p>用基准物质 Na<sub>2</sub>CO<sub>3</sub> 标定 HCl 溶液，若 Na<sub>2</sub>CO<sub>3</sub> 在称量前未干燥（含少量水），则标定出的 c(HCl) 将：</p>', options:['偏高','偏低','无影响','无法判断'], answer:1,
      explain:'<p class="lead"><b>思路：</b>含水的 Na<sub>2</sub>CO<sub>3</sub> 中实际 Na<sub>2</sub>CO<sub>3</sub> 的质量分数偏低，按称量质量 m 计算的物质的量偏大。</p><ol><li>称取 m 克含水的 Na<sub>2</sub>CO<sub>3</sub>，实际纯 Na<sub>2</sub>CO<sub>3</sub> 的物质的量小于 m/M。</li><li>滴定时实际消耗的 HCl 体积 V 比“纯 Na<sub>2</sub>CO<sub>3</sub> 应消耗的体积”偏小。</li><li>计算时按称量质量 m 算 n(Na<sub>2</sub>CO<sub>3</sub>)（偏大），再除以实测 V（偏小），c(HCl) = 2n/V 偏大。</li></ol><p class="ans"><b>答案：</b>A（偏高）。</p><p><span class="k">规律：</span>基准物吸水 → 标定结果偏高；基准物风化失去结晶水（如 H<sub>2</sub>C<sub>2</sub>O<sub>4</sub>·2H<sub>2</sub>O 失去部分水）→ 实际有效成分偏多，消耗标准溶液偏多 → 标定结果偏低。</p>' },
    { id:'dl2-9', type:'choice', src:'自编 · 依据教材第2章', stem:'<p>用同一浓度的 NaOH 标准溶液滴定相同体积、相同浓度的 HCl 和 HAc 溶液，消耗 NaOH 的体积：</p>', options:['滴定 HCl 多','滴定 HAc 多','两者相同','无法比较'], answer:2,
      explain:'<p class="lead"><b>思路：</b>强酸、弱酸与 NaOH 都按 1:1 反应（HCl + NaOH = NaCl + H<sub>2</sub>O；HAc + NaOH = NaAc + H<sub>2</sub>O）。</p><ol><li>HCl 和 HAc 的物质的量相同（浓度、体积相同）；</li><li>化学计量比都是 1:1；</li><li>消耗 NaOH 的物质的量相同，浓度相同，所以体积相同。</li></ol><p class="ans"><b>答案：</b>C。</p><p><span class="warn">易错：</span>弱酸只是 pH 较高、滴定突跃较小，但化学计量关系不变，消耗碱的量相同。</p>' }
  ]
},
{
  id: 'dl3', book: 'dl', no: '第3章', title: '第3章 酸碱滴定法', short: '酸碱滴定', weak: true,
  tags: ['质子条件式','分布分数','指示剂','滴定突跃','混合碱'],
  intro: '掌握酸碱平衡的定量处理、pH 计算、指示剂选择、准确滴定判据以及混合碱的双指示剂法。',
  links: ['pc7','dl1','dl2','dl5'],
  notes: [
    { id:'dl3-n1', h:'一、质子条件式（PBE）与分布分数', html:
      '<p><b>质子条件式</b>：以溶液中大量存在且参与质子转移的物质为“零水准”，根据得失质子数相等列出等式。例如 NaAc 溶液：HAc + H<sub>2</sub>O ⇌ H<sub>3</sub>O<sup>+</sup> + Ac<sup>-</sup>，PBE：[H<sup>+</sup>] + [HAc] = [OH<sup>-</sup>]。</p>' +
      '<p><b>分布分数</b> δ：某型体的平衡浓度占分析浓度的分数。一元弱酸 HA：<span class="formula-line">δ(HA) = [H<sup>+</sup>]/([H<sup>+</sup>] + Ka)，δ(A<sup>-</sup>) = Ka/([H<sup>+</sup>] + Ka)</span>当 pH = pKa 时，δ(HA) = δ(A<sup>-</sup>) = 0.5。</p>' +
      '<p>多元酸：分布分数随 pH 变化，各型体在不同 pH 下占优势。</p>' },
    { id:'dl3-n2', h:'二、各类溶液 pH 的计算', html:
      '<table><tr><th>体系</th><th>公式（最简式）</th><th>适用条件</th></tr>' +
      '<tr><td>强酸/强碱</td><td>[H<sup>+</sup>] = c；[OH<sup>-</sup>] = c</td><td>c ≥ 10<sup>-6</sup> mol·L<sup>-1</sup></td></tr>' +
      '<tr><td>一元弱酸</td><td>[H<sup>+</sup>] = √(Ka·c)</td><td>c/Ka ≥ 500</td></tr>' +
      '<tr><td>一元弱碱</td><td>[OH<sup>-</sup>] = √(Kb·c)</td><td>c/Kb ≥ 500</td></tr>' +
      '<tr><td>两性物质</td><td>pH ≈ ½(pKa1 + pKa2)</td><td>如 NaHCO<sub>3</sub>、KHA</td></tr>' +
      '<tr><td>缓冲溶液</td><td>pH = pKa + lg(c<sub>碱</sub>/c<sub>酸</sub>)</td><td>缓冲范围 pKa ± 1</td></tr></table>' +
      '<p>不满足最简式条件时，需解一元二次方程或用精确式。</p>' },
    { id:'dl3-n3', h:'三、酸碱指示剂与滴定突跃', html:
      '<p><b>指示剂变色原理</b>：酸碱指示剂是弱酸或弱碱，酸式和碱式颜色不同，变色范围约 pH = pKa ± 1（或 pKb ± 1）。</p>' +
      '<p>常用指示剂：甲基橙（变色范围 3.1~4.4，红→黄）、酚酞（8.0~10.0，无色→红）、甲基红（4.4~6.2）。</p>' +
      '<p><b>滴定突跃</b>：化学计量点附近 pH 的急剧变化。选择指示剂的原则：指示剂变色范围应落在滴定突跃范围内，且变色点尽量接近化学计量点。</p>' +
      '<p><b>准确滴定判据</b>：弱酸被强碱直接滴定，c·Ka ≥ 1.0×10<sup>-8</sup>（终点误差 0.1%）；弱碱被强酸滴定，c·Kb ≥ 1.0×10<sup>-8</sup>。</p>' +
      '<p><b>多元酸分步滴定</b>：若 Ka1/Ka2 ≥ 1.0×10<sup>4</sup>，可分级滴定；否则只能测总量。</p>' +
      '<div class="callout warn"><span class="co-t">注意</span>强酸强碱滴定可用甲基橙或酚酞；弱酸强碱滴定选酚酞；强酸弱碱滴定选甲基橙。</div>' },
    { id:'dl3-n4', h:'四、混合碱分析（双指示剂法）', html:
      '<p>用 HCl 滴定可能含 NaOH、Na<sub>2</sub>CO<sub>3</sub>、NaHCO<sub>3</sub> 的混合液，先用酚酞（V<sub>1</sub>），再用甲基橙（V<sub>2</sub>）：</p>' +
      '<table><tr><th>组成</th><th>V<sub>1</sub> 与 V<sub>2</sub> 关系</th><th>各组分对应体积</th></tr>' +
      '<tr><td>只有 NaOH</td><td>V<sub>1</sub> = V<sub>2</sub></td><td>NaOH：V<sub>1</sub></td></tr>' +
      '<tr><td>NaOH + Na<sub>2</sub>CO<sub>3</sub></td><td>V<sub>1</sub> &gt; V<sub>2</sub></td><td>NaOH：V<sub>1</sub> − V<sub>2</sub>；Na<sub>2</sub>CO<sub>3</sub>：V<sub>2</sub></td></tr>' +
      '<tr><td>Na<sub>2</sub>CO<sub>3</sub> + NaHCO<sub>3</sub></td><td>V<sub>1</sub> &lt; V<sub>2</sub></td><td>Na<sub>2</sub>CO<sub>3</sub>：V<sub>1</sub>；NaHCO<sub>3</sub>：V<sub>2</sub> − V<sub>1</sub></td></tr>' +
      '<tr><td>只有 NaHCO<sub>3</sub></td><td>V<sub>1</sub> = 0</td><td>NaHCO<sub>3</sub>：V<sub>2</sub></td></tr></table>' +
      '<div class="callout tip"><span class="co-t">原理</span>酚酞终点时 NaOH 全部被中和、Na<sub>2</sub>CO<sub>3</sub> 只中和到 NaHCO<sub>3</sub>；甲基橙终点时 NaHCO<sub>3</sub> 继续中和到 H<sub>2</sub>CO<sub>3</sub>。</div>' },
    { id:'dl3-n5', h:'五、滴定分析的应用与误差', html:
      '<p><b>基准物</b>：Na<sub>2</sub>CO<sub>3</sub>（标定 HCl）、邻苯二甲酸氢钾（标定 NaOH）、H<sub>2</sub>C<sub>2</sub>O<sub>4</sub>·2H<sub>2</sub>O（标定 NaOH）。</p>' +
      '<p><b>应用</b>：食醋中 HAc 含量、混合碱组成、铵盐中氮含量（凯氏定氮法）、硼砂纯度等。</p>' +
      '<p><b>误差来源</b>：基准物吸水/风化、NaOH 吸收 CO<sub>2</sub>、指示剂选择不当、终点判断偏差等。</p>' +
      '<div class="callout example"><span class="co-t">凯氏定氮</span>试样消化 → 加碱蒸馏出 NH<sub>3</sub> → 用过量 HCl 吸收 → NaOH 回滴剩余 HCl → 计算氮含量。n(N) = n(HCl)<sub>总</sub> − n(NaOH)。</div>' }
  ],
  questions: [
    { id:'dl3-1', type:'choice', src:'教材第3章 习题 3-1',
      stem:'<p>EDTA 在水溶液中是六元弱酸（H<sub>6</sub>Y<sup>2+</sup>），其 pKa1~pKa6 分别为 0.9、1.6、2.07、2.75、6.24、10.34。则 Y<sup>4-</sup> 的 pKb3 为：</p>',
      options:['11.25','7.75','11.93','12.40'],
      answer:0,
      explain:'<p class="lead"><b>思路：</b>共轭酸碱对的各级酸、碱常数按“倒序”对应：Kb1 对应 Ka6，Kb2 对应 Ka5，Kb3 对应 Ka4。</p><ol><li>Y<sup>4-</sup> 是 H<sub>6</sub>Y<sup>2+</sup> 的共轭碱，其各级碱常数 Kb<sub>i</sub> = Kw/Ka<sub>7−i</sub>。</li><li>Kb3 = Kw/Ka4，所以 pKb3 = pKw − pKa4 = 14.00 − 2.75 = 11.25。</li><li>选 A。</li></ol><p class="ans"><b>答案：</b>A（11.25）。</p><p><span class="warn">易错：</span>对应关系是“倒着配”：最高级酸常数 Ka6 对应最低级碱常数 Kb1，不要直接用 pKa3 算 pKb3。</p>' },
    { id:'dl3-2', type:'calc', src:'教材第3章 习题 3-2',
      stem:'<p>利用摩尔分数，计算在 pH = 7.00、c(NaAc) = 0.10 mol·L<sup>-1</sup> 的醋酸钠水溶液中 Ac<sup>-</sup> 和 HAc 的平衡浓度。（Ka(HAc) = 1.76×10<sup>-5</sup>）</p>',
      answerText: 'pH = 7.00，[H<sup>+</sup>] = 1.0×10<sup>-7</sup> mol·L<sup>-1</sup>；<br>[Ac<sup>-</sup>]/[HAc] = Ka/[H<sup>+</sup>] = 1.76×10<sup>-5</sup>/1.0×10<sup>-7</sup> = 176；<br>又 [Ac<sup>-</sup>] + [HAc] = 0.10 mol·L<sup>-1</sup>；<br>解得 <b>[Ac<sup>-</sup>] = 0.0994 mol·L<sup>-1</sup>，[HAc] = 5.65×10<sup>-4</sup> mol·L<sup>-1</sup></b>。',
      explain:'<p class="lead"><b>思路：</b>用分布分数（摩尔分数）：δ(Ac<sup>-</sup>) = Ka/([H<sup>+</sup>] + Ka)，δ(HAc) = [H<sup>+</sup>]/([H<sup>+</sup>] + Ka)。</p><ol><li>pH = 7.00 → [H<sup>+</sup>] = 1.0×10<sup>-7</sup> mol·L<sup>-1</sup>。</li><li>δ(Ac<sup>-</sup>) = 1.76×10<sup>-5</sup>/(1.76×10<sup>-5</sup> + 1.0×10<sup>-7</sup>) = 1.76×10<sup>-5</sup>/1.77×10<sup>-5</sup> = 0.9943。</li><li>δ(HAc) = 1 − 0.9943 = 0.0057。</li><li>[Ac<sup>-</sup>] = 0.10×0.9943 = 0.0994 mol·L<sup>-1</sup>；[HAc] = 0.10×0.0057 = 5.65×10<sup>-4</sup> mol·L<sup>-1</sup>。</li></ol><p class="ans"><b>答案：</b>[Ac<sup>-</sup>] = 0.0994 mol·L<sup>-1</sup>，[HAc] = 5.65×10<sup>-4</sup> mol·L<sup>-1</sup>。</p><p><span class="warn">易错：</span>pH = 7 并不等于“完全以 Ac<sup>-</sup> 存在”，仍有约 0.57% 的 HAc；用分布分数比列方程更快。</p>' },
    { id:'dl3-3', type:'calc', src:'教材第3章 习题 3-5',
      stem:'<p>计算下列水溶液的 pH：<br>(1) c(H<sub>3</sub>PO<sub>4</sub>) = 0.20 mol·L<sup>-1</sup>；<br>(2) c(NaHCO<sub>3</sub>) = 0.10 mol·L<sup>-1</sup>；<br>(3) c(Na<sub>3</sub>PO<sub>4</sub>) = 0.10 mol·L<sup>-1</sup>；<br>(4) c(NH<sub>4</sub>CN) = 0.050 mol·L<sup>-1</sup>。<br>（H<sub>3</sub>PO<sub>4</sub>：Ka1 = 7.52×10<sup>-3</sup>，Ka2 = 6.23×10<sup>-8</sup>，Ka3 = 2.20×10<sup>-13</sup>；H<sub>2</sub>CO<sub>3</sub>：Ka1 = 4.30×10<sup>-7</sup>，Ka2 = 5.61×10<sup>-11</sup>；NH<sub>4</sub><sup>+</sup>：Ka = 5.64×10<sup>-10</sup>；HCN：Ka = 4.93×10<sup>-10</sup>）</p>',
      answerText: '(1) H<sub>3</sub>PO<sub>4</sub>：[H<sup>+</sup>] = [−Ka1 + √(Ka1<sup>2</sup> + 4Ka1c)]/2 = 0.0352 mol·L<sup>-1</sup>，<b>pH = 1.45</b>；<br>(2) NaHCO<sub>3</sub>（两性）：pH ≈ ½(pKa1 + pKa2) = ½(6.35 + 10.33) = <b>8.34</b>；<br>(3) Na<sub>3</sub>PO<sub>4</sub>：Kb1 = Kw/Ka3 = 0.0455；x<sup>2</sup>/(0.10 − x) = 0.0455，x = 0.0484 mol·L<sup>-1</sup>，pOH = 1.32，<b>pH = 12.68</b>；<br>(4) NH<sub>4</sub>CN：[H<sup>+</sup>] = √(Ka(NH<sub>4</sub><sup>+</sup>)·Ka(HCN)) = √(5.64×10<sup>-10</sup>×4.93×10<sup>-10</sup>) = 5.27×10<sup>-10</sup>，<b>pH = 9.28</b>。',
      explain:'<p class="lead"><b>思路：</b>先判断体系类型（弱酸、两性物质、弱碱、弱酸弱碱盐），再选公式。</p><ol><li><b>(1)</b> H<sub>3</sub>PO<sub>4</sub> 是三元酸，只考虑第一步。c/Ka1 = 0.20/(7.52×10<sup>-3</sup>) ≈ 27 &lt; 500，不能用最简式，解一元二次方程 x<sup>2</sup>/(0.20−x) = 7.52×10<sup>-3</sup>，得 x = 0.0352 mol·L<sup>-1</sup>，pH = 1.45。</li><li><b>(2)</b> HCO<sub>3</sub><sup>-</sup> 是两性物质，pH ≈ ½(pKa1 + pKa2) = ½(6.35 + 10.33) = 8.34。</li><li><b>(3)</b> PO<sub>4</sub><sup>3-</sup> 是弱碱，Kb1 = Kw/Ka3 = 1.0×10<sup>-14</sup>/(2.20×10<sup>-13</sup>) = 0.0455；Kb1 较大，解 x<sup>2</sup>/(0.10−x) = 0.0455，得 x = 0.0484 mol·L<sup>-1</sup>；pOH = 1.32，pH = 12.68。</li><li><b>(4)</b> NH<sub>4</sub>CN 是弱酸弱碱盐，[H<sup>+</sup>] = √(Ka(NH<sub>4</sub><sup>+</sup>)·Ka(HCN)) = 5.27×10<sup>-10</sup>，pH = 9.28（也可用 pH ≈ 7 + ½(pKa<sub>酸</sub> − pKb<sub>碱</sub>) 估算，结果一致）。</li></ol><p class="ans"><b>答案：</b>(1) 1.45；(2) 8.34；(3) 12.68；(4) 9.28。</p><p><span class="warn">易错：</span>(1) 和 (3) 的 c/Ka 或 Kb 不满足最简式条件，必须解二次方程；(2) 两性物质用 Ka1、Ka2，不是 Ka2、Ka3。</p>' },
    { id:'dl3-4', type:'calc', src:'教材第3章 习题 3-15',
      stem:'<p>用凯氏法测定牛奶中含氮量，称奶样 0.4750 g，消化后加碱蒸馏出的 NH<sub>3</sub> 用 50.00 mL 盐酸吸收，再用 c(NaOH) = 0.07891 mol·L<sup>-1</sup> 的氢氧化钠标准溶液 13.12 mL 回滴至终点。已知 25.00 mL HCl 需 15.83 mL NaOH 中和。计算奶样中氮的质量分数 w(N)。</p>',
      answerText: 'c(HCl) = 0.07891×15.83/25.00 = 0.04997 mol·L<sup>-1</sup>；<br>n(HCl)<sub>总</sub> = 0.04997×0.05000 = 2.498×10<sup>-3</sup> mol；<br>n(NaOH) = 0.07891×0.01312 = 1.035×10<sup>-3</sup> mol；<br>n(NH<sub>3</sub>) = n(HCl)<sub>总</sub> − n(NaOH) = 1.463×10<sup>-3</sup> mol；<br><b>w(N) = 1.463×10<sup>-3</sup>×14.01/0.4750 = 4.32%</b>。',
      explain:'<p class="lead"><b>思路：</b>这是返滴定：NH<sub>3</sub> 消耗的 HCl = HCl 总量 − 回滴消耗的 HCl；NH<sub>3</sub> 与 HCl 1:1，N 与 NH<sub>3</sub> 1:1。</p><ol><li>先用已知比例求 HCl 浓度：c(HCl)×25.00 = 0.07891×15.83 → c(HCl) = 0.04997 mol·L<sup>-1</sup>。</li><li>n(HCl)<sub>总</sub> = 0.04997×0.05000 = 2.498×10<sup>-3</sup> mol。</li><li>n(NaOH) = 0.07891×0.01312 = 1.035×10<sup>-3</sup> mol。</li><li>n(NH<sub>3</sub>) = n(HCl)<sub>总</sub> − n(NaOH) = 1.463×10<sup>-3</sup> mol。</li><li>n(N) = n(NH<sub>3</sub>)，w(N) = 1.463×10<sup>-3</sup>×14.01/0.4750 = 4.32%。</li></ol><p class="ans"><b>答案：</b>w(N) = 4.32%。</p><p><span class="warn">易错：</span>先求 HCl 浓度时用的是“25.00 mL HCl 需 15.83 mL NaOH”的比例；n(N) 与 n(NH<sub>3</sub>) 是 1:1，不是 1:2。</p>' },
    { id:'dl3-5', type:'calc', src:'教材第3章 习题 3-17',
      stem:'<p>某人配制了 3 种溶液各 25.00 mL，内中可能含 NaOH、Na<sub>2</sub>CO<sub>3</sub>、NaHCO<sub>3</sub>。用 c(HCl) = 0.2500 mol·L<sup>-1</sup> 的盐酸标准溶液分别滴定此 3 种溶液，计算溶液中各组分的质量浓度 ρ/(g·L<sup>-1</sup>)。</p><p>1 号样：用酚酞作指示剂时耗用 HCl 24.32 mL，若改用甲基橙，则耗用 HCl 48.64 mL；<br>2 号样：使酚酞变色时用 HCl 15.20 mL，再加入甲基橙后，又耗 HCl 33.19 mL 到达终点；<br>3 号样：使酚酞变色时用 HCl 35.21 mL，再加入甲基橙后，又耗 HCl 18.85 mL 到达终点。</p>',
      answerText: '1 号：V<sub>酚酞</sub> = V<sub>甲基橙</sub>，只有 NaOH：ρ(NaOH) = 0.2500×24.32×40.00/25.00 = <b>9.73 g·L<sup>-1</sup></b>；<br>2 号：V<sub>酚酞</sub> < V<sub>甲基橙</sub>，为 Na<sub>2</sub>CO<sub>3</sub> + NaHCO<sub>3</sub>：<br>ρ(Na<sub>2</sub>CO<sub>3</sub>) = 0.2500×15.20×106.0/25.00 = <b>16.11 g·L<sup>-1</sup></b>；<br>ρ(NaHCO<sub>3</sub>) = 0.2500×(33.19 − 15.20)×84.01/25.00 = <b>15.11 g·L<sup>-1</sup></b>；<br>3 号：V<sub>酚酞</sub> > V<sub>甲基橙</sub>，为 NaOH + Na<sub>2</sub>CO<sub>3</sub>：<br>ρ(NaOH) = 0.2500×(35.21 − 18.85)×40.00/25.00 = <b>6.54 g·L<sup>-1</sup></b>；<br>ρ(Na<sub>2</sub>CO<sub>3</sub>) = 0.2500×18.85×106.0/25.00 = <b>19.98 g·L<sup>-1</sup></b>。',
      explain:'<p class="lead"><b>思路：</b>双指示剂法：酚酞终点时 NaOH 完全被中和、Na<sub>2</sub>CO<sub>3</sub> 只中和到 NaHCO<sub>3</sub>；甲基橙终点时 NaHCO<sub>3</sub> 再中和到 H<sub>2</sub>CO<sub>3</sub>。先由 V<sub>酚酞</sub>、V<sub>甲基橙</sub> 关系判断组成，再算各组分的质量浓度。</p><ol><li><b>1 号样：</b>V<sub>酚酞</sub> = 24.32 mL，V<sub>甲基橙</sub> = 48.64 mL，V<sub>酚酞</sub> = V<sub>甲基橙</sub>（按“改用甲基橙”总耗量为 48.64，即第一步 24.32、第二步 24.32，相等），组成只有 NaOH。ρ(NaOH) = cV<sub>1</sub>M/V<sub>样</sub> = 0.2500×24.32×40.00/25.00 = 9.73 g·L<sup>-1</sup>。</li><li><b>2 号样：</b>V<sub>酚酞</sub> = 15.20 mL，V<sub>甲基橙</sub> = 33.19 mL，V<sub>酚酞</sub> &lt; V<sub>甲基橙</sub>，组成 Na<sub>2</sub>CO<sub>3</sub> + NaHCO<sub>3</sub>。Na<sub>2</sub>CO<sub>3</sub> 对应 V<sub>1</sub> = 15.20 mL；NaHCO<sub>3</sub> 对应 V<sub>2</sub> − V<sub>1</sub> = 17.99 mL。ρ(Na<sub>2</sub>CO<sub>3</sub>) = 0.2500×15.20×106.0/25.00 = 16.11 g·L<sup>-1</sup>；ρ(NaHCO<sub>3</sub>) = 0.2500×17.99×84.01/25.00 = 15.11 g·L<sup>-1</sup>。</li><li><b>3 号样：</b>V<sub>酚酞</sub> = 35.21 mL，V<sub>甲基橙</sub> = 18.85 mL，V<sub>酚酞</sub> &gt; V<sub>甲基橙</sub>，组成 NaOH + Na<sub>2</sub>CO<sub>3</sub>。NaOH 对应 V<sub>1</sub> − V<sub>2</sub> = 16.36 mL；Na<sub>2</sub>CO<sub>3</sub> 对应 V<sub>2</sub> = 18.85 mL。ρ(NaOH) = 0.2500×16.36×40.00/25.00 = 6.54 g·L<sup>-1</sup>；ρ(Na<sub>2</sub>CO<sub>3</sub>) = 0.2500×18.85×106.0/25.00 = 19.98 g·L<sup>-1</sup>。</li></ol><p class="ans"><b>答案：</b>1 号 NaOH 9.73 g·L<sup>-1</sup>；2 号 Na<sub>2</sub>CO<sub>3</sub> 16.11、NaHCO<sub>3</sub> 15.11 g·L<sup>-1</sup>；3 号 NaOH 6.54、Na<sub>2</sub>CO<sub>3</sub> 19.98 g·L<sup>-1</sup>。</p><p><span class="warn">易错：</span>2 号中 NaHCO<sub>3</sub> 对应的是“第二步体积”33.19 − 15.20 = 17.99 mL；3 号中 NaOH 对应的是“第一步多出来的”35.21 − 18.85 = 16.36 mL。判断组成先比较 V<sub>1</sub> 与 V<sub>2</sub>。</p>' },
    { id:'dl3-6', type:'choice', src:'自编 · 依据教材第3章', stem:'<p>用 c(NaOH) = 0.10 mol·L<sup>-1</sup> 滴定 c(HAc) = 0.10 mol·L<sup>-1</sup> 的醋酸溶液，最适宜的指示剂是：</p>', options:['甲基橙（3.1~4.4）','甲基红（4.4~6.2）','酚酞（8.0~10.0）','石蕊（5.0~8.0）'], answer:2,
      explain:'<p class="lead"><b>思路：</b>弱酸强碱滴定的化学计量点是 NaAc 溶液，呈弱碱性（pH ≈ 8.7），突跃范围偏碱性，应选碱性区变色的指示剂。</p><ol><li>HAc + NaOH = NaAc + H<sub>2</sub>O，计量点时溶液为 NaAc（弱碱）；</li><li>计量点 pH ≈ 8.7，突跃约 7.7~9.7；</li><li>酚酞变色范围 8.0~10.0，落在突跃范围内，最适宜。</li></ol><p class="ans"><b>答案：</b>C。</p>' },
    { id:'dl3-7', type:'choice', src:'自编 · 依据教材第3章', stem:'<p>用 0.10 mol·L<sup>-1</sup> NaOH 滴定 0.10 mol·L<sup>-1</sup> 的下列一元弱酸，能直接准确滴定（终点误差 ≤ 0.1%）的是：</p>', options:['HCN（Ka = 4.9×10<sup>-10</sup>）','HAc（Ka = 1.76×10<sup>-5</sup>）','NH<sub>4</sub><sup>+</sup>（Ka = 5.6×10<sup>-10</sup>）','H<sub>2</sub>O<sub>2</sub>（Ka = 2.4×10<sup>-12</sup>）'], answer:1,
      explain:'<p class="lead"><b>思路：</b>弱酸被强碱直接准确滴定的判据：c·Ka ≥ 1.0×10<sup>-8</sup>。</p><ol><li>HCN：0.10×4.9×10<sup>-10</sup> = 4.9×10<sup>-11</sup> &lt; 10<sup>-8</sup>，不能；</li><li>HAc：0.10×1.76×10<sup>-5</sup> = 1.76×10<sup>-6</sup> &gt; 10<sup>-8</sup>，能；</li><li>NH<sub>4</sub><sup>+</sup>：0.10×5.6×10<sup>-10</sup> = 5.6×10<sup>-11</sup> &lt; 10<sup>-8</sup>，不能；</li><li>H<sub>2</sub>O<sub>2</sub>：0.10×2.4×10<sup>-12</sup> = 2.4×10<sup>-13</sup> &lt; 10<sup>-8</sup>，不能。</li></ol><p class="ans"><b>答案：</b>B。</p>' },
    { id:'dl3-8', type:'choice', src:'自编 · 依据教材第3章', stem:'<p>关于酸碱滴定中的滴定突跃，下列说法正确的是：</p>', options:['浓度越大，突跃范围越小','弱酸的 Ka 越大，突跃范围越大','指示剂变色范围必须大于突跃范围','强酸滴定强碱时，突跃范围与浓度无关'], answer:1,
      explain:'<p class="lead"><b>思路：</b>突跃范围取决于滴定反应完全程度（浓度和 Ka/Kb）。</p><ul><li>A：浓度越大，反应越完全，突跃范围越大，错误；</li><li>B：Ka 越大（酸越强），反应越完全，突跃范围越大，正确；</li><li>C：指示剂变色范围应在突跃范围之内（或至少部分重叠），错误；</li><li>D：强酸强碱滴定，浓度越大突跃越大，错误。</li></ul><p class="ans"><b>答案：</b>B。</p>' }
  ]
},
{
  id: 'dl4', book: 'dl', no: '第4章', title: '第4章 沉淀滴定法', short: '沉淀滴定', weak: false,
  tags: ['莫尔法','佛尔哈德法','法扬司法','银量法','吸附指示剂'],
  intro: '掌握银量法三种方法的原理、指示剂、介质条件和误差分析，理解沉淀转化对滴定的影响。',
  links: ['pc8','dl2','dl5'],
  notes: [
    { id:'dl4-n1', h:'一、沉淀滴定法对反应的要求', html:
      '<p>沉淀滴定法（容量沉淀法）：以沉淀反应为基础的滴定分析法。要求：</p><ul>' +
      '<li>沉淀溶解度小（反应完全）；</li><li>反应速率快；</li><li>沉淀的组成恒定；</li><li>有确定终点的方法（指示剂）。</li></ul>' +
      '<p>最常用的是<b>银量法</b>：Ag<sup>+</sup> + X<sup>-</sup> → AgX↓（X = Cl、Br、I、SCN）。</p>' },
    { id:'dl4-n2', h:'二、莫尔法（K<sub>2</sub>CrO<sub>4</sub> 指示剂）', html:
      '<p><b>原理</b>：以 K<sub>2</sub>CrO<sub>4</sub> 为指示剂，用 AgNO<sub>3</sub> 标准溶液直接滴定 Cl<sup>-</sup>（或 Br<sup>-</sup>）。</p>' +
      '<p>沉淀顺序：AgCl（Ksp = 1.77×10<sup>-10</sup>）先沉淀；化学计量点后，过量 Ag<sup>+</sup> 与 CrO<sub>4</sub><sup>2-</sup> 生成砖红色 Ag<sub>2</sub>CrO<sub>4</sub>（Ksp = 1.12×10<sup>-12</sup>）指示终点。</p>' +
      '<p><b>条件</b>：中性或弱碱性（pH 6.5~10.5）。酸性太强时 CrO<sub>4</sub><sup>2-</sup> 质子化，终点滞后；碱性太强时生成 Ag<sub>2</sub>O 沉淀。指示剂用量约 5×10<sup>-3</sup> mol·L<sup>-1</sup>。</p>' +
      '<div class="callout warn"><span class="co-t">注意</span>莫尔法不适于测定 I<sup>-</sup>、SCN<sup>-</sup>（AgI、AgSCN 吸附强）；也不宜用于测定 Ag<sup>+</sup>（先加 K<sub>2</sub>CrO<sub>4</sub> 会生成 Ag<sub>2</sub>CrO<sub>4</sub> 沉淀）。</div>' },
    { id:'dl4-n3', h:'三、佛尔哈德法（铁铵矾指示剂）', html:
      '<p><b>原理</b>：在酸性介质中，以 NH<sub>4</sub>Fe(SO<sub>4</sub>)<sub>2</sub>（Fe<sup>3+</sup>）为指示剂，用 NH<sub>4</sub>SCN 标准溶液滴定 Ag<sup>+</sup>：</p>' +
      '<p>Ag<sup>+</sup> + SCN<sup>-</sup> → AgSCN↓（白色）；终点时过量 SCN<sup>-</sup> 与 Fe<sup>3+</sup> 生成红色 [Fe(SCN)]<sup>2+</sup>。</p>' +
      '<p><b>直接法</b>：测 Ag<sup>+</sup>。<b>返滴定法</b>：测 Cl<sup>-</sup>、Br<sup>-</sup>、I<sup>-</sup>——先加过量 AgNO<sub>3</sub>，再用 NH<sub>4</sub>SCN 回滴剩余 Ag<sup>+</sup>。</p>' +
      '<p><b>测 Cl<sup>-</sup> 时</b>：需加硝基苯（或邻苯二甲酸二丁酯）包被 AgCl 沉淀，防止 AgCl + SCN<sup>-</sup> → AgSCN + Cl<sup>-</sup>（沉淀转化）使结果偏低。测 Br<sup>-</sup>、I<sup>-</sup> 时 AgBr、AgI 更难溶，不会转化。</p>' +
      '<p>强酸性介质中进行（Fe<sup>3+</sup> 指示剂需酸性，否则 Fe<sup>3+</sup> 水解）。</p>' },
    { id:'dl4-n4', h:'四、法扬司法（吸附指示剂）', html:
      '<p><b>原理</b>：用吸附指示剂（如荧光黄、曙红）指示终点。化学计量点前 AgCl 沉淀吸附 Cl<sup>-</sup> 带负电；计量点后过量 Ag<sup>+</sup> 使沉淀带正电，吸附指示剂阴离子，颜色改变。</p>' +
      '<p><b>条件</b>：加糊精或淀粉保护胶体，防止沉淀凝聚；避光；控制酸度（荧光黄 pH 7~10，曙红 pH 2~10）。</p>' +
      '<p><b>指示剂选择</b>：测 Cl<sup>-</sup> 用荧光黄（吸附较弱）；测 Br<sup>-</sup>、I<sup>-</sup>、SCN<sup>-</sup> 用曙红（吸附较强）。选错指示剂会导致终点提前或滞后。</p>' },
    { id:'dl4-n5', h:'五、三种方法的比较', html:
      '<table><tr><th>方法</th><th>指示剂</th><th>滴定方式</th><th>介质</th><th>测定对象</th></tr>' +
      '<tr><td>莫尔法</td><td>K<sub>2</sub>CrO<sub>4</sub></td><td>直接滴定</td><td>中性/弱碱性</td><td>Cl<sup>-</sup>、Br<sup>-</sup></td></tr>' +
      '<tr><td>佛尔哈德法</td><td>Fe<sup>3+</sup></td><td>直接/返滴定</td><td>酸性</td><td>Ag<sup>+</sup>、Cl<sup>-</sup>、Br<sup>-</sup>、I<sup>-</sup>、SCN<sup>-</sup></td></tr>' +
      '<tr><td>法扬司法</td><td>吸附指示剂</td><td>直接滴定</td><td>弱酸性/中性/弱碱性</td><td>Cl<sup>-</sup>、Br<sup>-</sup>、I<sup>-</sup>、SCN<sup>-</sup></td></tr></table>' +
      '<div class="callout tip"><span class="co-t">记忆</span>莫尔法中性与弱碱；佛尔哈德酸性；法扬司用吸附指示剂、加糊精保护。</div>' }
  ],
  questions: [
    { id:'dl4-1', type:'fill', src:'教材第4章 习题 4-1',
      stem:'<p>指出下列实验操作对分析结果产生的影响（填“偏高”“偏低”或“无影响”）：<br>(1) 在酸性较强的情况下（pH = 4.0），用莫尔法测 Cl<sup>-</sup>，测定结果 ______；<br>(2) 法扬司法测定 Cl<sup>-</sup> 时，若选用曙红为指示剂，测定结果 ______；<br>(3) 用佛尔哈德法测定 Cl<sup>-</sup> 时，未加硝基苯，测定结果 ______。</p>',
      answerText: '(1) <b>偏高</b>；(2) <b>偏低</b>；(3) <b>偏低</b>。',
      explain:'<p class="lead"><b>思路：</b>逐项分析操作对“终点到达时机”的影响，终点滞后 → 消耗 AgNO<sub>3</sub> 偏多 → 结果偏高；终点提前 → 消耗偏少 → 结果偏低。</p><ol><li><b>(1)</b> pH 4.0 时，CrO<sub>4</sub><sup>2-</sup> 大量质子化为 Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup>，指示剂有效浓度下降，Ag<sub>2</sub>CrO<sub>4</sub> 要在更高 [Ag<sup>+</sup>] 时才沉淀，终点滞后 → 消耗 AgNO<sub>3</sub> 偏多 → 结果偏高。</li><li><b>(2)</b> 法扬司法测 Cl<sup>-</sup> 应选吸附较弱的荧光黄；曙红吸附较强，会在终点前就吸附在 AgCl 表面变色，终点提前 → 消耗 AgNO<sub>3</sub> 偏少 → 结果偏低。</li><li><b>(3)</b> 佛尔哈德法测 Cl<sup>-</sup> 时，若不加硝基苯，AgCl 会与 SCN<sup>-</sup> 发生沉淀转化 AgCl + SCN<sup>-</sup> → AgSCN + Cl<sup>-</sup>，多消耗 NH<sub>4</sub>SCN，使测得的过量 Ag<sup>+</sup> 偏多，Cl<sup>-</sup> 结果偏低。</li></ol><p class="ans"><b>答案：</b>(1) 偏高；(2) 偏低；(3) 偏低。</p>' },
    { id:'dl4-2', type:'calc', src:'教材第4章 习题 4-3',
      stem:'<p>称取基准物质 NaCl 0.1537 g，溶解后加入 30.00 mL AgNO<sub>3</sub> 溶液，过量的 Ag<sup>+</sup> 需用 6.50 mL NH<sub>4</sub>SCN 溶液回滴。已知 25.00 mL AgNO<sub>3</sub> 溶液与 25.50 mL NH<sub>4</sub>SCN 溶液完全作用，计算 c(AgNO<sub>3</sub>) 和 c(NH<sub>4</sub>SCN)。</p>',
      answerText: 'n(NaCl) = 0.1537/58.44 = 2.630×10<sup>-3</sup> mol；<br>由 25.00c(AgNO<sub>3</sub>) = 25.50c(NH<sub>4</sub>SCN) 得 c(NH<sub>4</sub>SCN) = 0.9804c(AgNO<sub>3</sub>)；<br>物料平衡：30.00c(AgNO<sub>3</sub>) − 6.50c(NH<sub>4</sub>SCN) = 2.630；<br>代入：30.00c − 6.50×0.9804c = 2.630，23.63c = 2.630，<b>c(AgNO<sub>3</sub>) = 0.1113 mol·L<sup>-1</sup></b>；<br><b>c(NH<sub>4</sub>SCN) = 0.1091 mol·L<sup>-1</sup></b>。',
      explain:'<p class="lead"><b>思路：</b>AgNO<sub>3</sub> 与 NaCl 按 1:1 反应，过量 Ag<sup>+</sup> 与 NH<sub>4</sub>SCN 按 1:1 反应，故 n(AgNO<sub>3</sub>)<sub>总</sub> − n(NH<sub>4</sub>SCN) = n(NaCl)。</p><ol><li>n(NaCl) = 0.1537/58.44 = 2.630×10<sup>-3</sup> mol。</li><li>由比例 25.00c<sub>Ag</sub> = 25.50c<sub>SCN</sub>，得 c<sub>SCN</sub> = 0.9804c<sub>Ag</sub>。</li><li>用 mmol 为单位：30.00c<sub>Ag</sub> − 6.50c<sub>SCN</sub> = 2.630。</li><li>代入：30.00c<sub>Ag</sub> − 6.50×0.9804c<sub>Ag</sub> = 23.63c<sub>Ag</sub> = 2.630 → c<sub>Ag</sub> = 0.1113 mol·L<sup>-1</sup>。</li><li>c<sub>SCN</sub> = 0.9804×0.1113 = 0.1091 mol·L<sup>-1</sup>。</li></ol><p class="ans"><b>答案：</b>c(AgNO<sub>3</sub>) = 0.1113 mol·L<sup>-1</sup>，c(NH<sub>4</sub>SCN) = 0.1091 mol·L<sup>-1</sup>。</p><p><span class="warn">易错：</span>体积用 mL 时，c×V 得到 mmol，等式两边单位一致即可；注意回滴的是“过量”的 Ag<sup>+</sup>。</p>' },
    { id:'dl4-3', type:'calc', src:'教材第4章 习题 4-4',
      stem:'<p>称取某 KCl 和 KBr 的混合物 0.3028 g，溶于水后用 AgNO<sub>3</sub> 标准溶液滴定，用去 c(AgNO<sub>3</sub>) = 0.1014 mol·L<sup>-1</sup> 的硝酸银溶液 30.20 mL。计算混合物中 KCl 和 KBr 的质量分数。</p>',
      answerText: 'n(Ag<sup>+</sup>) = 0.1014×0.03020 = 3.062×10<sup>-3</sup> mol；<br>设 KCl 为 x mol、KBr 为 y mol：x + y = 3.062×10<sup>-3</sup>；74.55x + 119.00y = 0.3028；<br>解得 x = 1.385×10<sup>-3</sup> mol，y = 1.677×10<sup>-3</sup> mol；<br><b>w(KCl) = 34.1%，w(KBr) = 65.9%</b>。',
      explain:'<p class="lead"><b>思路：</b>KCl、KBr 都与 Ag<sup>+</sup> 按 1:1 沉淀，列“物质的量方程 + 质量方程”联立。</p><ol><li>总卤离子物质的量 = n(Ag<sup>+</sup>) = 0.1014×0.03020 = 3.062×10<sup>-3</sup> mol。</li><li>x + y = 3.062×10<sup>-3</sup>；M(KCl) = 74.55，M(KBr) = 119.00，74.55x + 119.00y = 0.3028。</li><li>解得 x = 1.385×10<sup>-3</sup> mol，y = 1.677×10<sup>-3</sup> mol。</li><li>w(KCl) = 1.385×10<sup>-3</sup>×74.55/0.3028 = 34.1%；w(KBr) = 65.9%。</li></ol><p class="ans"><b>答案：</b>w(KCl) = 34.1%，w(KBr) = 65.9%。</p>' },
    { id:'dl4-4', type:'calc', src:'教材第4章 习题 4-5',
      stem:'<p>称取可溶性氯化物样品 0.2266 g，加入 30.00 mL c(AgNO<sub>3</sub>) = 0.1121 mol·L<sup>-1</sup> 的硝酸银溶液，过量的 AgNO<sub>3</sub> 用 c(NH<sub>4</sub>SCN) = 0.1185 mol·L<sup>-1</sup> 的硫氰酸铵标准溶液滴定，用去 6.50 mL。计算样品中氯的质量分数。</p>',
      answerText: 'n(Ag<sup>+</sup>)<sub>总</sub> = 0.1121×0.03000 = 3.363×10<sup>-3</sup> mol；<br>n(SCN<sup>-</sup>) = 0.1185×0.00650 = 7.70×10<sup>-4</sup> mol；<br>n(Cl<sup>-</sup>) = 3.363×10<sup>-3</sup> − 7.70×10<sup>-4</sup> = 2.593×10<sup>-3</sup> mol；<br><b>w(Cl) = 2.593×10<sup>-3</sup>×35.45/0.2266 = 40.56%</b>。',
      explain:'<p class="lead"><b>思路：</b>佛尔哈德返滴定法：Ag<sup>+</sup> 先沉淀 Cl<sup>-</sup>，过量 Ag<sup>+</sup> 用 SCN<sup>-</sup> 回滴，n(Cl<sup>-</sup>) = n(Ag<sup>+</sup>)<sub>总</sub> − n(SCN<sup>-</sup>)。</p><ol><li>n(Ag<sup>+</sup>)<sub>总</sub> = 0.1121×0.03000 = 3.363×10<sup>-3</sup> mol。</li><li>n(SCN<sup>-</sup>) = 0.1185×0.00650 = 7.70×10<sup>-4</sup> mol。</li><li>n(Cl<sup>-</sup>) = 3.363×10<sup>-3</sup> − 7.70×10<sup>-4</sup> = 2.593×10<sup>-3</sup> mol。</li><li>w(Cl) = 2.593×10<sup>-3</sup>×35.45/0.2266 = 40.56%。</li></ol><p class="ans"><b>答案：</b>w(Cl) = 40.56%。</p><p><span class="warn">注意：</span>测定 Cl<sup>-</sup> 时需加硝基苯保护 AgCl 沉淀，否则 AgCl 与 SCN<sup>-</sup> 转化会使结果偏低。</p>' },
    { id:'dl4-5', type:'calc', src:'教材第4章 习题 4-6',
      stem:'<p>纯净的 KIO<sub>x</sub> 样品 0.5000 g，还原为碘化物后用 c(AgNO<sub>3</sub>) = 0.1000 mol·L<sup>-1</sup> 的硝酸银溶液滴定，用去 23.36 mL。确定化合物的化学式。</p>',
      answerText: 'n(Ag<sup>+</sup>) = 0.1000×0.02336 = 2.336×10<sup>-3</sup> mol；<br>n(KIO<sub>x</sub>) = n(Ag<sup>+</sup>) = 2.336×10<sup>-3</sup> mol；<br>M(KIO<sub>x</sub>) = 0.5000/2.336×10<sup>-3</sup> = 214.0 g·mol<sup>-1</sup>；<br>39.10 + 126.90 + 16x = 214.0，x = 3；<br>化学式为 <b>KIO<sub>3</sub></b>。',
      explain:'<p class="lead"><b>思路：</b>KIO<sub>x</sub> 被还原后，1 mol 含碘化合物生成 1 mol I<sup>-</sup>，与 Ag<sup>+</sup> 按 1:1 沉淀。</p><ol><li>n(Ag<sup>+</sup>) = 0.1000×0.02336 = 2.336×10<sup>-3</sup> mol，所以 n(KIO<sub>x</sub>) = 2.336×10<sup>-3</sup> mol。</li><li>M = m/n = 0.5000/2.336×10<sup>-3</sup> = 214.0 g·mol<sup>-1</sup>。</li><li>设化学式 KIO<sub>x</sub>：39.10 + 126.90 + 16x = 214.0 → 16x = 48.0 → x = 3。</li><li>化学式为 KIO<sub>3</sub>。</li></ol><p class="ans"><b>答案：</b>KIO<sub>3</sub>。</p>' },
    { id:'dl4-6', type:'choice', src:'自编 · 依据教材第4章', stem:'<p>用莫尔法测定 Cl<sup>-</sup> 时，最适宜的酸度条件是：</p>', options:['强酸性（pH < 2）','中性或弱碱性（pH 6.5~10.5）','强碱性（pH > 12）','任何酸度均可'], answer:1,
      explain:'<p class="lead"><b>思路：</b>莫尔法用 K<sub>2</sub>CrO<sub>4</sub> 作指示剂，酸度会影响 CrO<sub>4</sub><sup>2-</sup> 和 Ag<sup>+</sup> 的存在形式。</p><ul><li>酸性太强：CrO<sub>4</sub><sup>2-</sup> 质子化为 Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup>，指示剂失效，终点滞后；</li><li>碱性太强：Ag<sup>+</sup> 生成 Ag<sub>2</sub>O 沉淀；</li><li>所以应在中性或弱碱性（pH 6.5~10.5）条件下进行。</li></ul><p class="ans"><b>答案：</b>B。</p>' },
    { id:'dl4-7', type:'choice', src:'自编 · 依据教材第4章', stem:'<p>佛尔哈德法测定 Cl<sup>-</sup> 时，加入硝基苯的目的是：</p>', options:['作为指示剂','包被 AgCl 沉淀，防止 AgCl 与 SCN<sup>-</sup> 发生沉淀转化','调节溶液酸度','加快 AgCl 沉淀的生成'], answer:1,
      explain:'<p class="lead"><b>思路：</b>佛尔哈德法测 Cl<sup>-</sup> 是返滴定：先加过量 AgNO<sub>3</sub> 生成 AgCl，再用 NH<sub>4</sub>SCN 回滴过量 Ag<sup>+</sup>。</p><ol><li>AgCl 的溶解度比 AgSCN 大，回滴时 SCN<sup>-</sup> 会使 AgCl 转化为 AgSCN：AgCl + SCN<sup>-</sup> → AgSCN + Cl<sup>-</sup>；</li><li>这会额外消耗 SCN<sup>-</sup>，使结果偏低；</li><li>硝基苯可以包被 AgCl 沉淀表面，阻止沉淀转化。</li></ol><p class="ans"><b>答案：</b>B。</p>' }
  ]
}
);
