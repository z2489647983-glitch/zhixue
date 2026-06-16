import { defineStore } from "pinia";
import { ref, computed } from "vue";

const mockExams = [{"id":"math-1","name":"数学月考一","date":"2025-10-15","subject":"math","totalScore":100,"questions":[{"id":"m1-1","type":"choice","title":"集合运算","content":"已知A={x|x²-3x+2=0}，B={1,2,3}，则A∩B=?","maxScore":10,"options":["A. {1}","B. {1,2}","C. {2,3}","D. {1,2,3}"],"correctAnswer":"B","examPoint":"集合","explanation":"A={1,2}，B={1,2,3}，A∩B={1,2}。2023全国甲卷改编。"},{"id":"m1-2","type":"choice","title":"复数运算","content":"若z(1+i)=2i，则|z|=?","maxScore":10,"options":["A. 1","B. √2","C. 2","D. 2√2"],"correctAnswer":"B","examPoint":"复数","explanation":"z=2i/(1+i)=i+1，|z|=√2。2024新高考I卷改编。"},{"id":"m1-3","type":"choice","title":"三角函数","content":"已知sinα=3/5，α∈(π/2,π)，则cosα=?","maxScore":10,"options":["A. 4/5","B. -4/5","C. 3/4","D. -3/4"],"correctAnswer":"B","examPoint":"三角函数","explanation":"α在第二象限cos为负，cos²α=1-sin²α=16/25，cosα=-4/5。"},{"id":"m1-4","type":"choice","title":"等差数列","content":"等差数列{an}中，a₁=2，d=3，则a₁₀=?","maxScore":10,"options":["A. 27","B. 29","C. 32","D. 35"],"correctAnswer":"B","examPoint":"数列","explanation":"a₁₀=a₁+9d=2+27=29。2022全国乙卷改编。"},{"id":"m1-5","type":"choice","title":"导数应用","content":"函数f(x)=x³-3x在区间[-2,2]上的最大值是？","maxScore":10,"options":["A. -2","B. 0","C. 2","D. 4"],"correctAnswer":"C","examPoint":"导数","explanation":"f'(x)=3x²-3，驻点x=±1。f(-2)=-2，f(-1)=2，f(1)=-2，f(2)=2。最大值2。"},{"id":"m1-6","type":"fill","title":"向量运算","content":"已知|a|=3，|b|=4，a·b=6，则两向量夹角余弦值为___。","maxScore":10,"options":[],"correctAnswer":"0.5","examPoint":"向量","explanation":"cosθ=(a·b)/(|a||b|)=6/12=0.5。"},{"id":"m1-7","type":"fill","title":"概率计算","content":"掷两枚骰子，点数之和为7的概率是___。","maxScore":10,"options":[],"correctAnswer":"1/6","examPoint":"概率统计","explanation":"和=7的组合共6种，总数36，概率1/6。"},{"id":"m1-8","type":"fill","title":"对数运算","content":"log₂8+log₃27=___。","maxScore":10,"options":[],"correctAnswer":"6","examPoint":"函数","explanation":"log₂8=3，log₃27=3，和为6。"},{"id":"m1-9","type":"fill","title":"不等式解法","content":"不等式|x-3|<2的解集为___。","maxScore":10,"options":[],"correctAnswer":"(1,5)","examPoint":"不等式","explanation":"|x-3|<2⇔-2<x-3<2⇔1<x<5。"},{"id":"m1-10","type":"essay","title":"解析几何","content":"已知椭圆x²/16+y²/9=1，求其离心率和焦点坐标。","maxScore":10,"options":[],"correctAnswer":"","examPoint":"解析几何","explanation":"a²=16,a=4；b²=9,b=3。c²=7,c=√7。e=c/a=√7/4≈0.661。焦点(±√7,0)。"}]},{"id":"math-2","name":"数学期中考试","date":"2025-11-20","subject":"math","totalScore":100,"questions":[{"id":"m2-1","type":"choice","title":"二项式定理","content":"(x+2)⁴展开式中x²的系数是？","maxScore":10,"options":["A. 12","B. 24","C. 48","D. 96"],"correctAnswer":"B","examPoint":"排列组合","explanation":"通项C(4,r)x^{4-r}·2ʳ，令4-r=2得r=2，系数=C(4,2)·4=24。2022新高考I卷。"},{"id":"m2-2","type":"choice","title":"立体几何","content":"正方体棱长为2，则其体对角线长度为？","maxScore":10,"options":["A. 2","B. 2√2","C. 2√3","D. 4"],"correctAnswer":"C","examPoint":"立体几何","explanation":"体对角线=√(a²+a²+a²)=a√3=2√3。"},{"id":"m2-3","type":"choice","title":"函数单调性","content":"函数f(x)=ln(x²+1)在(0,+∞)上的单调性是？","maxScore":10,"options":["A. 单调递增","B. 单调递减","C. 先增后减","D. 常数"],"correctAnswer":"A","examPoint":"导数","explanation":"f'(x)=2x/(x²+1)，x>0时f'(x)>0，单调递增。"},{"id":"m2-4","type":"choice","title":"直线与圆","content":"圆x²+y²=4的圆心到直线3x+4y-10=0的距离为？","maxScore":10,"options":["A. 1","B. 2","C. 3","D. 4"],"correctAnswer":"B","examPoint":"解析几何","explanation":"圆心(0,0)，d=|0+0-10|/√(9+16)=10/5=2。2023全国甲卷。"},{"id":"m2-5","type":"choice","title":"极限计算","content":"lim(x→0) sin(3x)/x=?","maxScore":10,"options":["A. 0","B. 1","C. 3","D. ∞"],"correctAnswer":"C","examPoint":"导数","explanation":"3·lim(x→0) sin(3x)/(3x)=3·1=3。"},{"id":"m2-6","type":"fill","title":"等比数列","content":"等比数列{an}中，a₁=3，q=2，则S₄=___。","maxScore":10,"options":[],"correctAnswer":"45","examPoint":"数列","explanation":"S₄=3(1-2⁴)/(1-2)=3×15=45。"},{"id":"m2-7","type":"fill","title":"三角恒等变换","content":"sin15°·cos15°=___。","maxScore":10,"options":[],"correctAnswer":"1/4","examPoint":"三角函数","explanation":"sin15°cos15°=(1/2)sin30°=1/4。"},{"id":"m2-8","type":"fill","title":"期望","content":"随机变量X服从B(10,0.3)，则E(X)=___。","maxScore":10,"options":[],"correctAnswer":"3","examPoint":"概率统计","explanation":"二项分布期望E(X)=np=10×0.3=3。"},{"id":"m2-9","type":"fill","title":"参数方程","content":"参数方程{x=2cosθ,y=2sinθ}表示的曲线是___。","maxScore":10,"options":[],"correctAnswer":"圆","examPoint":"解析几何","explanation":"消去参数θ得x²+y²=4，表示半径为2的圆。"},{"id":"m2-10","type":"essay","title":"导数综合","content":"求函数f(x)=x³-3x²+2的极值，并求在[-1,3]上的最值。","maxScore":10,"options":[],"correctAnswer":"","examPoint":"导数","explanation":"f'(x)=3x²-6x=3x(x-2)，驻点x=0,2。f(0)=2(极大),f(2)=-2(极小)。区间端: f(-1)=-2,f(3)=2。最大2,最小-2。"}]},{"id":"math-3","name":"数学月考二","date":"2025-12-25","subject":"math","totalScore":100,"questions":[{"id":"m3-1","type":"choice","title":"逻辑命题","content":"命题\"∀x∈R, x²≥0\"的否定是？","maxScore":10,"options":["A. ∀x∈R, x²<0","B. ∃x∈R, x²<0","C. ∃x∈R, x²≥0","D. ∀x∈R, x²≤0"],"correctAnswer":"B","examPoint":"集合","explanation":"全称命题的否定是特称命题：∃x∈R, x²<0。"},{"id":"m3-2","type":"choice","title":"指数函数","content":"方程2ˣ=8的解为？","maxScore":10,"options":["A. 2","B. 3","C. 4","D. log₂3"],"correctAnswer":"B","examPoint":"函数","explanation":"8=2³，故x=3。"},{"id":"m3-3","type":"choice","title":"排列组合","content":"从5人中选3人排队，有多少种排法？","maxScore":10,"options":["A. 10","B. 20","C. 60","D. 120"],"correctAnswer":"C","examPoint":"排列组合","explanation":"P(5,3)=5×4×3=60。2023新高考I卷改编。"},{"id":"m3-4","type":"choice","title":"双曲线","content":"双曲线x²/9-y²/16=1的渐近线方程为？","maxScore":10,"options":["A. y=±3x/4","B. y=±4x/3","C. y=±3x/2","D. y=±2x/3"],"correctAnswer":"B","examPoint":"解析几何","explanation":"a=3,b=4，渐近线y=±(b/a)x=±4x/3。2022全国乙卷。"},{"id":"m3-5","type":"choice","title":"正态分布","content":"X~N(100,25)，则P(X>110)≈?","maxScore":10,"options":["A. 0.16","B. 0.025","C. 0.05","D. 0.32"],"correctAnswer":"B","examPoint":"概率统计","explanation":"σ=5，110=μ+2σ，P(X>μ+2σ)≈0.025。"},{"id":"m3-6","type":"fill","title":"分段函数","content":"f(x)={x²,x≤1;2x-1,x>1}，则f(2)=___。","maxScore":10,"options":[],"correctAnswer":"3","examPoint":"函数","explanation":"2>1，f(2)=2×2-1=3。"},{"id":"m3-7","type":"fill","title":"均值不等式","content":"若x>0，则x+4/x的最小值为___。","maxScore":10,"options":[],"correctAnswer":"4","examPoint":"不等式","explanation":"x+4/x≥2√(x·4/x)=4，当x=2时取等号。"},{"id":"m3-8","type":"fill","title":"三角形面积","content":"△ABC中，AB=3，AC=4，∠A=60°，则面积S=___。","maxScore":10,"options":[],"correctAnswer":"3√3","examPoint":"三角函数","explanation":"S=½·3·4·sin60°=3√3。"},{"id":"m3-9","type":"fill","title":"圆的方程","content":"以(2,-1)为圆心，半径为3的圆的标准方程为___。","maxScore":10,"options":[],"correctAnswer":"(x-2)²+(y+1)²=9","examPoint":"解析几何","explanation":"圆心(2,-1)，r=3，标准方程(x-2)²+(y+1)²=9。"},{"id":"m3-10","type":"essay","title":"数列综合","content":"已知等差数列{an}中a₃=7，a₇=15。求通项公式an及前n项和Sₙ。","maxScore":10,"options":[],"correctAnswer":"","examPoint":"数列","explanation":"a₃=a₁+2d=7，a₇=a₁+6d=15，解得a₁=3,d=2。an=2n+1，Sₙ=n(n+2)。"}]},{"id":"chinese-1","name":"语文月考一","date":"2025-10-15","subject":"chinese","totalScore":100,"questions":[{"id":"c1-1","type":"choice","title":"字音辨析","content":"加点字读音正确的是？A.缄默(jiān) B.狙击(zǔ) C.骁勇(ráo) D.桎梏(gào)","maxScore":10,"options":["A","B","C","D"],"correctAnswer":"A","examPoint":"语言文字运用","explanation":"缄(jiān)默正确。狙(jū)击，骁(xiāo)勇，桎梏(gù)。"},{"id":"c1-2","type":"choice","title":"成语使用","content":"成语使用恰当的是？A.他首当其冲跑在前面 B.这篇作文差强人意 C.他对工作一丝不苟 D.敌人被打得落荒而逃","maxScore":10,"options":["A","B","C","D"],"correctAnswer":"C","examPoint":"语言文字运用","explanation":"C正确。A首当其冲比喻最先受到攻击；B差强人意指大体满意。"},{"id":"c1-3","type":"choice","title":"病句辨析","content":"没有语病的是？A.通过这次学习使我提高了认识 B.他的写作水平明显提高 C.能否刻苦学习是关键 D.大约过了一小时左右","maxScore":10,"options":["A","B","C","D"],"correctAnswer":"B","examPoint":"语言文字运用","explanation":"A缺主语；C两面对一面；D重复。"},{"id":"c1-4","type":"choice","title":"文言实词","content":"\"沛公军霸上\"中\"军\"的意思是？","maxScore":10,"options":["A. 军队","B. 驻扎","C. 战斗","D. 军营"],"correctAnswer":"B","examPoint":"文言文阅读","explanation":"军，名词作动词，驻扎。出自《鸿门宴》。"},{"id":"c1-5","type":"choice","title":"诗歌鉴赏","content":"\"大漠孤烟直，长河落日圆\"出自哪位诗人？","maxScore":10,"options":["A. 李白","B. 杜甫","C. 王维","D. 白居易"],"correctAnswer":"C","examPoint":"古代诗歌阅读","explanation":"出自王维《使至塞上》。\"千古壮观\"名句。"},{"id":"c1-6","type":"fill","title":"名篇默写","content":"落霞与孤鹜齐飞，___。","maxScore":10,"options":[],"correctAnswer":"秋水共长天一色","examPoint":"名篇名句默写","explanation":"出自王勃《滕王阁序》。2024新高考I卷必背。"},{"id":"c1-7","type":"fill","title":"名篇默写","content":"___，天下归心。","maxScore":10,"options":[],"correctAnswer":"周公吐哺","examPoint":"名篇名句默写","explanation":"出自曹操《短歌行》。"},{"id":"c1-8","type":"fill","title":"文学常识","content":"《红楼梦》中\"木石前盟\"指___和___。","maxScore":10,"options":[],"correctAnswer":"贾宝玉 林黛玉","examPoint":"文学常识","explanation":"神瑛侍者(宝玉)与绛珠仙草(黛玉)的前世之约。"},{"id":"c1-9","type":"essay","title":"文言翻译","content":"翻译：\"故木受绳则直，金就砺则利。\"","maxScore":10,"options":[],"correctAnswer":"","examPoint":"文言文阅读","explanation":"木材经墨线量过就能取直，金属刀具在磨刀石上磨过就锋利。出自《劝学》。"},{"id":"c1-10","type":"essay","title":"微写作","content":"以\"我眼中的秋天\"为题，写150字左右的描写文字，运用比喻和拟人。","maxScore":10,"options":[],"correctAnswer":"","examPoint":"写作","explanation":"考察景物描写能力与修辞运用。"}]},{"id":"chinese-2","name":"语文期中考试","date":"2025-11-20","subject":"chinese","totalScore":100,"questions":[{"id":"c2-1","type":"choice","title":"近义词辨析","content":"依次填入：他___在窗前，___着远山。A.矗立/眺望 B.伫立/凝望 C.屹立/张望 D.站立/看望","maxScore":10,"options":["A","B","C","D"],"correctAnswer":"B","examPoint":"语言文字运用","explanation":"伫立指长时间站立，凝望指专注地看。"},{"id":"c2-2","type":"choice","title":"修辞手法","content":"\"问君能有几多愁？恰似一江春水向东流\"运用了哪些修辞？","maxScore":10,"options":["A. 比喻、设问","B. 夸张、反问","C. 拟人、排比","D. 对偶、借代"],"correctAnswer":"A","examPoint":"古代诗歌阅读","explanation":"设问+比喻。出自李煜《虞美人》。"},{"id":"c2-3","type":"choice","title":"文言虚词","content":"\"青，取之于蓝，而青于蓝\"中第二个\"于\"表示？","maxScore":10,"options":["A. 从","B. 在","C. 比","D. 被"],"correctAnswer":"C","examPoint":"文言文阅读","explanation":"而青于蓝=却比蓝草更青。出自《劝学》。"},{"id":"c2-4","type":"choice","title":"文化常识","content":"\"六艺\"中不包括以下哪一项？","maxScore":10,"options":["A. 礼","B. 乐","C. 射","D. 诗"],"correctAnswer":"D","examPoint":"文学常识","explanation":"六艺：礼、乐、射、御、书、数。诗属六经。"},{"id":"c2-5","type":"choice","title":"小说阅读","content":"鲁迅《祝福》中祥林嫂反复讲述阿毛被狼吃掉的故事，体现了什么心理？","maxScore":10,"options":["A. 炫耀","B. 悔恨与倾诉欲","C. 记忆衰退","D. 精神失常"],"correctAnswer":"B","examPoint":"文学类文本阅读","explanation":"源于内心极度的悔恨和无处倾诉的痛苦。"},{"id":"c2-6","type":"fill","title":"名篇默写","content":"长风破浪会有时，___。","maxScore":10,"options":[],"correctAnswer":"直挂云帆济沧海","examPoint":"名篇名句默写","explanation":"出自李白《行路难》。"},{"id":"c2-7","type":"fill","title":"名篇默写","content":"大江东去，浪淘尽，___。","maxScore":10,"options":[],"correctAnswer":"千古风流人物","examPoint":"名篇名句默写","explanation":"出自苏轼《念奴娇·赤壁怀古》。"},{"id":"c2-8","type":"fill","title":"对联知识","content":"上联\"春风放胆来梳柳\"，下联\"夜雨___去润花\"。","maxScore":10,"options":[],"correctAnswer":"瞒人","examPoint":"语言文字运用","explanation":"郑板桥名联。放胆/瞒人，拟人手法，对仗工整。"},{"id":"c2-9","type":"essay","title":"诗歌鉴赏","content":"赏析杜甫《春望》中\"感时花溅泪，恨别鸟惊心\"的艺术手法。","maxScore":10,"options":[],"correctAnswer":"","examPoint":"古代诗歌阅读","explanation":"运用拟人和移情。以乐景写哀情，倍增其哀。"},{"id":"c2-10","type":"essay","title":"材料作文","content":"阅读\"不积跬步，无以至千里\"，提炼中心论点。","maxScore":10,"options":[],"correctAnswer":"","examPoint":"写作","explanation":"中心论点：积累的重要性/量变引起质变。"}]},{"id":"chinese-3","name":"语文月考二","date":"2025-12-25","subject":"chinese","totalScore":100,"questions":[{"id":"c3-1","type":"choice","title":"标点符号","content":"标点使用正确的是？A.\"你好！\"他说 B.他问\"你去吗\"？C.《红楼梦》是经典 D.今天，天气很好","maxScore":10,"options":["A","B","C","D"],"correctAnswer":"C","examPoint":"语言文字运用","explanation":"C正确。A句号多余；B问号应在引号内；D逗号多余。"},{"id":"c3-2","type":"choice","title":"文言句式","content":"\"忌不自信\"属于哪种特殊句式？","maxScore":10,"options":["A. 判断句","B. 被动句","C. 宾语前置","D. 状语后置"],"correctAnswer":"C","examPoint":"文言文阅读","explanation":"\"不自信\"=\"不信自\"，否定句中代词宾语前置。出自《邹忌讽齐王纳谏》。"},{"id":"c3-3","type":"choice","title":"诗歌意象","content":"\"杨柳岸，晓风残月\"中\"杨柳\"的传统寓意是？","maxScore":10,"options":["A. 坚韧","B. 离别","C. 富贵","D. 隐逸"],"correctAnswer":"B","examPoint":"古代诗歌阅读","explanation":"\"柳\"谐\"留\"，古人有折柳送别的习俗。"},{"id":"c3-4","type":"choice","title":"语序排列","content":"语序正确的是？A.他不仅学习好而且品德也好 B.不仅他学习好品德而且也好 C.他学习不仅好品德而且也好","maxScore":10,"options":["A","B","C","D"],"correctAnswer":"A","examPoint":"语言文字运用","explanation":"关联词前后主语相同时，主语放最前。"},{"id":"c3-5","type":"choice","title":"谦敬词","content":"用语得体的是？A.令尊身体可好 B.我家父今年七十 C.惠赠我的礼物已收到 D.请您留步","maxScore":10,"options":["A","B","C","D"],"correctAnswer":"A","examPoint":"语言文字运用","explanation":"A正确。B家父已含谦称；C惠赠是敬称对方。"},{"id":"c3-6","type":"fill","title":"名篇默写","content":"先天下之忧而忧，___。","maxScore":10,"options":[],"correctAnswer":"后天下之乐而乐","examPoint":"名篇名句默写","explanation":"出自范仲淹《岳阳楼记》。"},{"id":"c3-7","type":"fill","title":"名篇默写","content":"___，只是当时已惘然。","maxScore":10,"options":[],"correctAnswer":"此情可待成追忆","examPoint":"名篇名句默写","explanation":"出自李商隐《锦瑟》。"},{"id":"c3-8","type":"fill","title":"作家作品","content":"《边城》的作者是___。","maxScore":10,"options":[],"correctAnswer":"沈从文","examPoint":"文学常识","explanation":"沈从文代表作，描写湘西小镇茶峒。"},{"id":"c3-9","type":"essay","title":"文言断句","content":"给\"学而不思则罔思而不学则殆\"断句并翻译。","maxScore":10,"options":[],"correctAnswer":"","examPoint":"文言文阅读","explanation":"断句：学而不思/则罔/思而不学/则殆。只学习不思考会迷惘，只思考不学习会疑惑。"},{"id":"c3-10","type":"essay","title":"议论文","content":"阅读\"锲而不舍，金石可镂\"，提炼论点并给出两个分论点。","maxScore":10,"options":[],"correctAnswer":"","examPoint":"写作","explanation":"中心论点：坚持的重要性。分论点1：坚持能克服困难；分论点2：量变到质变。"}]},{"id":"english-1","name":"英语月考一","date":"2025-10-15","subject":"english","totalScore":100,"questions":[{"id":"e1-1","type":"choice","title":"Grammar: Tense","content":"By the time he arrives, we ___ for two hours.","maxScore":10,"options":["A. will wait","B. will have waited","C. waited","D. have waited"],"correctAnswer":"B","examPoint":"语法-时态","explanation":"By the time+present→future perfect。2024新高考I卷改编。"},{"id":"e1-2","type":"choice","title":"Vocabulary","content":"The scientist made a significant ___ to the field.","maxScore":10,"options":["A. contribution","B. distribution","C. attribution","D. retribution"],"correctAnswer":"A","examPoint":"词汇","explanation":"make a contribution to=对…做出贡献。"},{"id":"e1-3","type":"choice","title":"Subjunctive","content":"If I ___ you, I would accept the offer.","maxScore":10,"options":["A. am","B. was","C. were","D. be"],"correctAnswer":"C","examPoint":"语法-虚拟语气","explanation":"与现在事实相反，be动词一律用were。"},{"id":"e1-4","type":"choice","title":"Reading: Main Idea","content":"Best title for a passage about social media affecting teen mental health?","maxScore":10,"options":["A. History of Internet","B. Social Media and Teen Well-being","C. Making Friends Online","D. Computer Basics"],"correctAnswer":"B","examPoint":"阅读理解","explanation":"B涵盖社交媒体与青少年健康，最贴合主题。"},{"id":"e1-5","type":"choice","title":"Cloze: Context","content":"She opened the door quietly, ___ not to wake the baby.","maxScore":10,"options":["A. hoping","B. hoped","C. hope","D. to hope"],"correctAnswer":"A","examPoint":"完形填空","explanation":"现在分词作伴随状语，主动且同时发生。"},{"id":"e1-6","type":"fill","title":"Passive Voice","content":"The bridge ___ (build) in 2010.","maxScore":10,"options":[],"correctAnswer":"was built","examPoint":"语法-被动语态","explanation":"桥被建造，过去时间，用一般过去被动。"},{"id":"e1-7","type":"fill","title":"Phrasal Verb","content":"I look forward to ___ (hear) from you.","maxScore":10,"options":[],"correctAnswer":"hearing","examPoint":"词汇-短语动词","explanation":"look forward to+doing，to是介词。"},{"id":"e1-8","type":"fill","title":"Relative Clause","content":"This is the house ___ I grew up.","maxScore":10,"options":[],"correctAnswer":"where","examPoint":"语法-定语从句","explanation":"grew up in the house，先行词表地点用where。"},{"id":"e1-9","type":"essay","title":"Translation","content":"Translate: “熟能生巧” (Practice makes perfect)","maxScore":10,"options":[],"correctAnswer":"","examPoint":"翻译","explanation":"Practice makes perfect."},{"id":"e1-10","type":"essay","title":"Writing","content":"Write a paragraph (50-80 words) about your favorite season and why.","maxScore":10,"options":[],"correctAnswer":"","examPoint":"写作","explanation":"考察基础写作：主题句+支撑细节+简单句型。"}]},{"id":"english-2","name":"英语期中考试","date":"2025-11-20","subject":"english","totalScore":100,"questions":[{"id":"e2-1","type":"choice","title":"Article","content":"___ Great Wall is one of the wonders of the world.","maxScore":10,"options":["A. A","B. An","C. The","D. /"],"correctAnswer":"C","examPoint":"语法-冠词","explanation":"由普通名词构成的专有名词前加the。"},{"id":"e2-2","type":"choice","title":"Synonym","content":"\"enormous\" is closest in meaning to:","maxScore":10,"options":["A. tiny","B. huge","C. normal","D. simple"],"correctAnswer":"B","examPoint":"词汇","explanation":"enormous=very large=huge。"},{"id":"e2-3","type":"choice","title":"Modal Verb","content":"You ___ smoke here; it's a hospital.","maxScore":10,"options":["A. mustn't","B. needn't","C. wouldn't","D. couldn't"],"correctAnswer":"A","examPoint":"语法-情态动词","explanation":"mustn't表示禁止，符合医院禁烟语境。"},{"id":"e2-4","type":"choice","title":"Inference","content":"He glanced at his watch for the third time in five minutes. What can we infer?","maxScore":10,"options":["A. He is bored","B. He is impatient","C. He likes his watch","D. He wants a new watch"],"correctAnswer":"B","examPoint":"阅读理解","explanation":"频繁看表暗示焦虑或不耐烦。"},{"id":"e2-5","type":"choice","title":"Comparison","content":"This problem is ___ than the one yesterday.","maxScore":10,"options":["A. more difficult","B. most difficult","C. difficult","D. difficulter"],"correctAnswer":"A","examPoint":"语法-比较级","explanation":"有than用比较级，多音节词前加more。"},{"id":"e2-6","type":"fill","title":"Non-finite","content":"___ (see) from the hill, the city looks beautiful.","maxScore":10,"options":[],"correctAnswer":"Seen","examPoint":"语法-非谓语","explanation":"城市被看，用过去分词作状语。"},{"id":"e2-7","type":"fill","title":"Word Formation","content":"The ___ (invent) of the telephone changed the world.","maxScore":10,"options":[],"correctAnswer":"invention","examPoint":"词汇-构词法","explanation":"invent→invention，动词变名词。"},{"id":"e2-8","type":"fill","title":"Agreement","content":"Neither my parents nor my sister ___ (be) at home yesterday.","maxScore":10,"options":[],"correctAnswer":"was","examPoint":"语法-主谓一致","explanation":"neither...nor...谓语与最近主语一致。"},{"id":"e2-9","type":"essay","title":"Error Correction","content":"Find and correct: \"She don't like playing basketball.\"","maxScore":10,"options":[],"correctAnswer":"","examPoint":"语法-改错","explanation":"don't→doesn't。第三人称单数。"},{"id":"e2-10","type":"essay","title":"Writing","content":"Write an email (60-80 words) inviting a friend to a weekend picnic.","maxScore":10,"options":[],"correctAnswer":"","examPoint":"写作","explanation":"考察应用文写作：邀请信格式。高考常考。"}]},{"id":"english-3","name":"英语月考二","date":"2025-12-25","subject":"english","totalScore":100,"questions":[{"id":"e3-1","type":"choice","title":"Reported Speech","content":"He said \"I am reading.\" → He said that he ___ reading.","maxScore":10,"options":["A. is","B. was","C. has been","D. will be"],"correctAnswer":"B","examPoint":"语法-间接引语","explanation":"直接引语变间接，现在进行时→过去进行时。"},{"id":"e3-2","type":"choice","title":"Collocation","content":"We need to ___ measures to protect the environment.","maxScore":10,"options":["A. take","B. make","C. do","D. have"],"correctAnswer":"A","examPoint":"词汇-搭配","explanation":"take measures=采取措施。固定搭配。"},{"id":"e3-3","type":"choice","title":"Inversion","content":"Not until he arrived ___ the truth.","maxScore":10,"options":["A. did he know","B. he knew","C. he did know","D. knew he"],"correctAnswer":"A","examPoint":"语法-倒装","explanation":"Not until放句首主句半倒装。"},{"id":"e3-4","type":"choice","title":"Detail","content":"According to WHO, air pollution causes about ___ million deaths annually.","maxScore":10,"options":["A. 1","B. 7","C. 50","D. 100"],"correctAnswer":"B","examPoint":"阅读理解","explanation":"WHO数据约700万。考查数据细节定位能力。"},{"id":"e3-5","type":"choice","title":"Logic","content":"He studied hard; ___, he passed with flying colors.","maxScore":10,"options":["A. however","B. therefore","C. otherwise","D. moreover"],"correctAnswer":"B","examPoint":"完形填空","explanation":"前后因果关系，用therefore。"},{"id":"e3-6","type":"fill","title":"Future Perfect","content":"By next month, she ___ (work) here for ten years.","maxScore":10,"options":[],"correctAnswer":"will have worked","examPoint":"语法-时态","explanation":"By+将来时间→将来完成时。"},{"id":"e3-7","type":"fill","title":"Prefix","content":"The opposite of \"possible\" is ___.","maxScore":10,"options":[],"correctAnswer":"impossible","examPoint":"词汇-前缀","explanation":"im-前缀表示否定。"},{"id":"e3-8","type":"fill","title":"It Structure","content":"___ is important to learn a foreign language.","maxScore":10,"options":[],"correctAnswer":"It","examPoint":"语法-形式主语","explanation":"It is+adj.+to do sth.形式主语结构。"},{"id":"e3-9","type":"essay","title":"Sentence Transform","content":"Rewrite using \"such...that\": \"The book is so interesting that I can't put it down.\"","maxScore":10,"options":[],"correctAnswer":"","examPoint":"语法-句型转换","explanation":"It is such an interesting book that I can't put it down."},{"id":"e3-10","type":"essay","title":"Writing","content":"Write 80-100 words about the benefits of reading. Give at least two reasons.","maxScore":10,"options":[],"correctAnswer":"","examPoint":"写作","explanation":"考察议论文写作：主题句+两个理由+结论。"}]}];

const mockRecords = [{"studentName":"张三","examId":"math-1","scores":{"m1-1":1,"m1-2":10,"m1-3":10,"m1-4":10,"m1-5":10,"m1-6":10,"m1-7":7,"m1-8":10,"m1-9":10,"m1-10":10},"total":88},{"studentName":"李四","examId":"math-1","scores":{"m1-1":5,"m1-2":9,"m1-3":10,"m1-4":10,"m1-5":10,"m1-6":10,"m1-7":10,"m1-8":2,"m1-9":8,"m1-10":10},"total":84},{"studentName":"王五","examId":"math-1","scores":{"m1-1":10,"m1-2":10,"m1-3":5,"m1-4":4,"m1-5":3,"m1-6":10,"m1-7":9,"m1-8":10,"m1-9":3,"m1-10":10},"total":74},{"studentName":"赵六","examId":"math-1","scores":{"m1-1":4,"m1-2":5,"m1-3":10,"m1-4":10,"m1-5":1,"m1-6":10,"m1-7":10,"m1-8":0,"m1-9":10,"m1-10":10},"total":70},{"studentName":"陈七","examId":"math-1","scores":{"m1-1":3,"m1-2":3,"m1-3":10,"m1-4":4,"m1-5":9,"m1-6":10,"m1-7":0,"m1-8":2,"m1-9":10,"m1-10":10},"total":61},{"studentName":"张三","examId":"math-2","scores":{"m2-1":10,"m2-2":10,"m2-3":9,"m2-4":0,"m2-5":10,"m2-6":4,"m2-7":10,"m2-8":10,"m2-9":10,"m2-10":10},"total":83},{"studentName":"李四","examId":"math-2","scores":{"m2-1":10,"m2-2":5,"m2-3":5,"m2-4":8,"m2-5":10,"m2-6":10,"m2-7":7,"m2-8":10,"m2-9":5,"m2-10":7},"total":77},{"studentName":"王五","examId":"math-2","scores":{"m2-1":10,"m2-2":0,"m2-3":10,"m2-4":5,"m2-5":1,"m2-6":10,"m2-7":10,"m2-8":2,"m2-9":10,"m2-10":10},"total":68},{"studentName":"赵六","examId":"math-2","scores":{"m2-1":10,"m2-2":9,"m2-3":2,"m2-4":8,"m2-5":7,"m2-6":10,"m2-7":10,"m2-8":0,"m2-9":1,"m2-10":1},"total":58},{"studentName":"陈七","examId":"math-2","scores":{"m2-1":8,"m2-2":8,"m2-3":10,"m2-4":10,"m2-5":10,"m2-6":10,"m2-7":2,"m2-8":10,"m2-9":10,"m2-10":10},"total":88},{"studentName":"张三","examId":"math-3","scores":{"m3-1":10,"m3-2":2,"m3-3":10,"m3-4":10,"m3-5":10,"m3-6":10,"m3-7":10,"m3-8":6,"m3-9":7,"m3-10":10},"total":85},{"studentName":"李四","examId":"math-3","scores":{"m3-1":10,"m3-2":2,"m3-3":0,"m3-4":3,"m3-5":10,"m3-6":10,"m3-7":10,"m3-8":10,"m3-9":10,"m3-10":10},"total":75},{"studentName":"王五","examId":"math-3","scores":{"m3-1":5,"m3-2":10,"m3-3":10,"m3-4":10,"m3-5":6,"m3-6":10,"m3-7":9,"m3-8":10,"m3-9":8,"m3-10":10},"total":88},{"studentName":"赵六","examId":"math-3","scores":{"m3-1":10,"m3-2":10,"m3-3":10,"m3-4":4,"m3-5":10,"m3-6":8,"m3-7":1,"m3-8":1,"m3-9":10,"m3-10":10},"total":74},{"studentName":"陈七","examId":"math-3","scores":{"m3-1":9,"m3-2":10,"m3-3":10,"m3-4":10,"m3-5":10,"m3-6":10,"m3-7":9,"m3-8":0,"m3-9":9,"m3-10":0},"total":77},{"studentName":"张三","examId":"chinese-1","scores":{"c1-1":10,"c1-2":10,"c1-3":10,"c1-4":3,"c1-5":10,"c1-6":10,"c1-7":10,"c1-8":10,"c1-9":4,"c1-10":10},"total":87},{"studentName":"李四","examId":"chinese-1","scores":{"c1-1":4,"c1-2":3,"c1-3":6,"c1-4":0,"c1-5":3,"c1-6":10,"c1-7":9,"c1-8":0,"c1-9":10,"c1-10":5},"total":50},{"studentName":"王五","examId":"chinese-1","scores":{"c1-1":10,"c1-2":10,"c1-3":10,"c1-4":7,"c1-5":10,"c1-6":10,"c1-7":10,"c1-8":1,"c1-9":6,"c1-10":5},"total":79},{"studentName":"赵六","examId":"chinese-1","scores":{"c1-1":1,"c1-2":10,"c1-3":10,"c1-4":10,"c1-5":10,"c1-6":10,"c1-7":10,"c1-8":10,"c1-9":2,"c1-10":10},"total":83},{"studentName":"陈七","examId":"chinese-1","scores":{"c1-1":10,"c1-2":0,"c1-3":10,"c1-4":10,"c1-5":10,"c1-6":5,"c1-7":5,"c1-8":0,"c1-9":10,"c1-10":2},"total":62},{"studentName":"张三","examId":"chinese-2","scores":{"c2-1":0,"c2-2":3,"c2-3":10,"c2-4":10,"c2-5":1,"c2-6":0,"c2-7":10,"c2-8":10,"c2-9":10,"c2-10":10},"total":64},{"studentName":"李四","examId":"chinese-2","scores":{"c2-1":10,"c2-2":10,"c2-3":7,"c2-4":10,"c2-5":10,"c2-6":10,"c2-7":5,"c2-8":5,"c2-9":10,"c2-10":10},"total":87},{"studentName":"王五","examId":"chinese-2","scores":{"c2-1":10,"c2-2":10,"c2-3":8,"c2-4":10,"c2-5":10,"c2-6":1,"c2-7":0,"c2-8":6,"c2-9":10,"c2-10":10},"total":75},{"studentName":"赵六","examId":"chinese-2","scores":{"c2-1":8,"c2-2":10,"c2-3":10,"c2-4":10,"c2-5":8,"c2-6":1,"c2-7":10,"c2-8":10,"c2-9":10,"c2-10":6},"total":83},{"studentName":"陈七","examId":"chinese-2","scores":{"c2-1":10,"c2-2":10,"c2-3":10,"c2-4":10,"c2-5":10,"c2-6":3,"c2-7":10,"c2-8":7,"c2-9":10,"c2-10":5},"total":85},{"studentName":"张三","examId":"chinese-3","scores":{"c3-1":10,"c3-2":10,"c3-3":10,"c3-4":8,"c3-5":10,"c3-6":2,"c3-7":10,"c3-8":4,"c3-9":10,"c3-10":6},"total":80},{"studentName":"李四","examId":"chinese-3","scores":{"c3-1":5,"c3-2":10,"c3-3":0,"c3-4":10,"c3-5":10,"c3-6":7,"c3-7":10,"c3-8":0,"c3-9":4,"c3-10":10},"total":66},{"studentName":"王五","examId":"chinese-3","scores":{"c3-1":7,"c3-2":3,"c3-3":10,"c3-4":10,"c3-5":0,"c3-6":10,"c3-7":3,"c3-8":4,"c3-9":7,"c3-10":9},"total":63},{"studentName":"赵六","examId":"chinese-3","scores":{"c3-1":4,"c3-2":10,"c3-3":10,"c3-4":0,"c3-5":0,"c3-6":1,"c3-7":7,"c3-8":10,"c3-9":1,"c3-10":10},"total":53},{"studentName":"陈七","examId":"chinese-3","scores":{"c3-1":10,"c3-2":8,"c3-3":10,"c3-4":2,"c3-5":10,"c3-6":1,"c3-7":2,"c3-8":10,"c3-9":10,"c3-10":0},"total":63},{"studentName":"张三","examId":"english-1","scores":{"e1-1":1,"e1-2":10,"e1-3":10,"e1-4":10,"e1-5":10,"e1-6":10,"e1-7":10,"e1-8":1,"e1-9":10,"e1-10":6},"total":78},{"studentName":"李四","examId":"english-1","scores":{"e1-1":4,"e1-2":3,"e1-3":10,"e1-4":6,"e1-5":0,"e1-6":10,"e1-7":10,"e1-8":10,"e1-9":9,"e1-10":10},"total":72},{"studentName":"王五","examId":"english-1","scores":{"e1-1":2,"e1-2":4,"e1-3":2,"e1-4":10,"e1-5":4,"e1-6":9,"e1-7":10,"e1-8":6,"e1-9":0,"e1-10":10},"total":57},{"studentName":"赵六","examId":"english-1","scores":{"e1-1":8,"e1-2":10,"e1-3":10,"e1-4":10,"e1-5":10,"e1-6":10,"e1-7":3,"e1-8":9,"e1-9":10,"e1-10":10},"total":90},{"studentName":"陈七","examId":"english-1","scores":{"e1-1":3,"e1-2":10,"e1-3":5,"e1-4":10,"e1-5":5,"e1-6":8,"e1-7":10,"e1-8":10,"e1-9":9,"e1-10":9},"total":79},{"studentName":"张三","examId":"english-2","scores":{"e2-1":5,"e2-2":10,"e2-3":10,"e2-4":10,"e2-5":10,"e2-6":10,"e2-7":10,"e2-8":4,"e2-9":8,"e2-10":10},"total":87},{"studentName":"李四","examId":"english-2","scores":{"e2-1":10,"e2-2":9,"e2-3":10,"e2-4":10,"e2-5":10,"e2-6":8,"e2-7":10,"e2-8":10,"e2-9":10,"e2-10":10},"total":97},{"studentName":"王五","examId":"english-2","scores":{"e2-1":10,"e2-2":10,"e2-3":10,"e2-4":6,"e2-5":6,"e2-6":6,"e2-7":10,"e2-8":9,"e2-9":10,"e2-10":10},"total":87},{"studentName":"赵六","examId":"english-2","scores":{"e2-1":9,"e2-2":10,"e2-3":10,"e2-4":10,"e2-5":10,"e2-6":8,"e2-7":9,"e2-8":10,"e2-9":0,"e2-10":9},"total":85},{"studentName":"陈七","examId":"english-2","scores":{"e2-1":10,"e2-2":7,"e2-3":6,"e2-4":9,"e2-5":6,"e2-6":5,"e2-7":2,"e2-8":1,"e2-9":10,"e2-10":10},"total":66},{"studentName":"张三","examId":"english-3","scores":{"e3-1":10,"e3-2":10,"e3-3":10,"e3-4":2,"e3-5":8,"e3-6":8,"e3-7":6,"e3-8":0,"e3-9":10,"e3-10":5},"total":69},{"studentName":"李四","examId":"english-3","scores":{"e3-1":9,"e3-2":10,"e3-3":10,"e3-4":10,"e3-5":10,"e3-6":10,"e3-7":5,"e3-8":10,"e3-9":10,"e3-10":1},"total":85},{"studentName":"王五","examId":"english-3","scores":{"e3-1":10,"e3-2":10,"e3-3":10,"e3-4":0,"e3-5":9,"e3-6":6,"e3-7":8,"e3-8":5,"e3-9":8,"e3-10":5},"total":71},{"studentName":"赵六","examId":"english-3","scores":{"e3-1":10,"e3-2":7,"e3-3":4,"e3-4":10,"e3-5":10,"e3-6":10,"e3-7":7,"e3-8":4,"e3-9":3,"e3-10":10},"total":75},{"studentName":"陈七","examId":"english-3","scores":{"e3-1":10,"e3-2":10,"e3-3":10,"e3-4":5,"e3-5":10,"e3-6":10,"e3-7":10,"e3-8":8,"e3-9":10,"e3-10":0},"total":83}];

function buildMistakeBook(records, exams) {
  var book = {};
  for (var i = 0; i < records.length; i++) {
    var rec = records[i];
    if (!book[rec.studentName]) book[rec.studentName] = [];
    var exam = exams.find(function(e) { return e.id === rec.examId; });
    for (var j = 0; j < exam.questions.length; j++) {
      var q = exam.questions[j];
      var actual = rec.scores[String(q.id)] || 0;
      if (actual < q.maxScore) {
        book[rec.studentName].push({
          id: rec.examId + "-" + q.id + "-" + rec.studentName,
          examId: rec.examId, examName: exam.name, examDate: exam.date,
          questionId: q.id, questionTitle: q.title, questionContent: q.content,
          examPoint: q.examPoint, maxScore: q.maxScore, actualScore: actual,
          explanation: q.explanation, correctAnswer: q.correctAnswer,
          type: q.type, options: q.options
        });
      }
    }
  }
  return book;
}


export const useExamStore = defineStore("exam", function() {
  var exams = ref(structuredClone(mockExams));
  var records = ref(structuredClone(mockRecords));
  var mistakeBook = ref(buildMistakeBook(mockRecords, mockExams));
  var currentSubject = ref("math");

  var subjects = ["math", "chinese", "english"];
  var subjectLabels = { math: "数学", chinese: "语文", english: "英语" };

  var studentNames = computed(function() {
    var set = new Set(records.value.map(function(r) { return r.studentName; }));
    return Array.from(set).sort();
  });

  var examList = computed(function() {
    return exams.value.filter(function(e) { return e.subject === currentSubject.value; });
  });

  function getStudentRecords(name) {
    return records.value.filter(function(r) {
      return r.studentName === name && exams.value.find(function(e) { return e.id === r.examId; }).subject === currentSubject.value;
    });
  }

  function getScoreTrend(name) {
    return examList.value.map(function(exam) {
      var rec = records.value.find(function(r) { return r.studentName === name && r.examId === exam.id; });
      return { examName: exam.name, date: exam.date, total: rec ? rec.total : 0, maxTotal: exam.totalScore };
    });
  }

  function getRankingTrend(name) {
    return examList.value.map(function(exam) {
      var er = records.value.filter(function(r) { return r.examId === exam.id; }).sort(function(a,b) { return b.total - a.total; });
      var idx = er.findIndex(function(r) { return r.studentName === name; });
      return { examName: exam.name, date: exam.date, rank: idx === -1 ? null : idx + 1, totalStudents: er.length };
    });
  }

  function getScoreDetail(name, eid) {
    var exam = exams.value.find(function(e) { return e.id === eid; });
    var rec = records.value.find(function(r) { return r.studentName === name && r.examId === eid; });
    if (!exam) return null;
    return exam.questions.map(function(q) {
      var s = Object.assign({}, q);
      s.score = rec ? (rec.scores[String(q.id)] || 0) : 0;
      return s;
    });
  }

  function getMistakes(name) {
    var m = mistakeBook.value[name] || [];
    return m.filter(function(x) {
      var e = exams.value.find(function(e2) { return e2.id === x.examId; });
      return e && e.subject === currentSubject.value;
    });
  }

  var mistakeByPoint = function(name) {
    var mistakes = getMistakes(name);
    var groups = {};
    for (var i = 0; i < mistakes.length; i++) {
      var m = mistakes[i];
      if (!groups[m.examPoint]) groups[m.examPoint] = [];
      groups[m.examPoint].push(m);
    }
    return groups;
  };

  function getErrorRateByPoint(name, examId) {
    var groups = mistakeByPoint(name);
    var result = [];
    var keys = Object.keys(groups);
    for (var i = 0; i < keys.length; i++) {
      var point = keys[i];
      var list = groups[point];
      var filtered = examId != null ? list.filter(function(m) { return m.examId === examId; }) : list;
      if (filtered.length === 0) continue;
      var totalLoss = filtered.reduce(function(s, m) { return s + (m.maxScore - m.actualScore); }, 0);
      var totalMax = filtered.reduce(function(s, m) { return s + m.maxScore; }, 0);
      result.push({ point: point, mistakeCount: filtered.length, errorRate: totalMax > 0 ? ((totalLoss / totalMax) * 100).toFixed(1) : 0 });
    }
    result.sort(function(a, b) { return b.errorRate - a.errorRate; });
    return result;
  }

  function hasRecord(name, eid) { return records.value.some(function(r) { return r.studentName === name && r.examId === eid; }); }

  function initRecord(name, eid) {
    if (hasRecord(name, eid)) return;
    var exam = exams.value.find(function(e) { return e.id === eid; });
    var scores = {};
    for (var i = 0; i < exam.questions.length; i++) { scores[String(exam.questions[i].id)] = 0; }
    records.value.push({ studentName: name, examId: eid, scores: scores, total: 0 });
  }

  function setScore(name, eid, qid, score) {
    var rec = records.value.find(function(r) { return r.studentName === name && r.examId === eid; });
    if (!rec) return;
    rec.scores[String(qid)] = score;
    rec.total = Object.values(rec.scores).reduce(function(s, v) { return s + v; }, 0);
    rebuildMistakes(name, eid);
  }

  function rebuildMistakes(name, eid) {
    var exam = exams.value.find(function(e) { return e.id === eid; });
    var rec = records.value.find(function(r) { return r.studentName === name && r.examId === eid; });
    if (!exam || !rec) return;
    mistakeBook.value[name] = (mistakeBook.value[name] || []).filter(function(m) { return m.examId !== eid; });
    for (var i = 0; i < exam.questions.length; i++) {
      var q = exam.questions[i];
      var actual = rec.scores[String(q.id)] || 0;
      if (actual < q.maxScore) {
        mistakeBook.value[name].push({
          id: eid + "-" + q.id + "-" + name,
          examId: eid, examName: exam.name, examDate: exam.date,
          questionId: q.id, questionTitle: q.title, questionContent: q.content,
          examPoint: q.examPoint, maxScore: q.maxScore, actualScore: actual,
          explanation: q.explanation, correctAnswer: q.correctAnswer,
          type: q.type, options: q.options
        });
      }
    }
  }

  function getExamAnalytics(eid) {
    var exam = exams.value.find(function(e) { return e.id === eid; });
    if (!exam) return null;
    var er = records.value.filter(function(r) { return r.examId === eid; });
    if (er.length === 0) return null;
    var totals = er.map(function(r) { return r.total; });
    var avg = (totals.reduce(function(s, v) { return s + v; }, 0) / totals.length).toFixed(1);
    var passCount = totals.filter(function(t) { return t >= exam.totalScore * 0.6; }).length;
    var passRate = ((passCount / totals.length) * 100).toFixed(1);
    var maxScore = Math.max.apply(null, totals);
    var minScore = Math.min.apply(null, totals);
    var dist = { "0-60": 0, "60-70": 0, "70-80": 0, "80-90": 0, "90-100": 0 };
    for (var i = 0; i < totals.length; i++) {
      var t = totals[i];
      if (t < 60) dist["0-60"]++; else if (t < 70) dist["60-70"]++; else if (t < 80) dist["70-80"]++; else if (t < 90) dist["80-90"]++; else dist["90-100"]++;
    }
    return { avg: avg, passRate: passRate, passCount: passCount, maxScore: maxScore, minScore: minScore, totalStudents: totals.length, distribution: dist };
  }

  function getQuestionStats(eid) {
    var exam = exams.value.find(function(e) { return e.id === eid; });
    if (!exam) return [];
    var er = records.value.filter(function(r) { return r.examId === eid; });
    return exam.questions.map(function(q) {
      var correct = 0, totalGiven = 0;
      var oc = {};
      if (q.options.length) for (var i = 0; i < q.options.length; i++) oc[q.options[i].charAt(0)] = 0;
      for (var j = 0; j < er.length; j++) {
        var sc = er[j].scores[String(q.id)] || 0;
        totalGiven += sc;
        if (sc === q.maxScore) correct++;
      }
      return { questionId: q.id, title: q.title, maxScore: q.maxScore, accuracy: er.length ? ((correct/er.length)*100).toFixed(1) : 0, avgScore: er.length ? (totalGiven/er.length).toFixed(1) : 0, optionCounts: oc, type: q.type };
    });
  }

  return { exams: exams, records: records, mistakeBook: mistakeBook, currentSubject: currentSubject, subjects: subjects, subjectLabels: subjectLabels,
    studentNames: studentNames, examList: examList, getStudentRecords: getStudentRecords, getScoreTrend: getScoreTrend, getRankingTrend: getRankingTrend,
    getScoreDetail: getScoreDetail, getMistakes: getMistakes, mistakeByPoint: mistakeByPoint, getErrorRateByPoint: getErrorRateByPoint,
    initRecord: initRecord, hasRecord: hasRecord, setScore: setScore, getExamAnalytics: getExamAnalytics, getQuestionStats: getQuestionStats };
});
