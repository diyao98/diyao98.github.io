/* Content for diyao.net
   Edit the paired English and Chinese texts here. Image numbers refer to
   photographs.js. Titles in English follow the artist's portfolio. */
'use strict';

const contactAddress = 'di_yao98@163.com';
const textPair = (en, zh) => [en, zh];
const silk = textPair('Silk organza', '真丝欧根纱');
const dye = textPair('Tie-dye and natural dyeing', '扎染、天然染色');
const mixed = textPair('Mixed media', '综合材料');
const still = textPair('Still-life photography', '静物摄影');
const stitchedStill = textPair('Embroidery and still-life photography', '刺绣、静物摄影');
const lineAndBeads = textPair('Fishing line and seed beads', '鱼线、米珠');
const embroidery = textPair('Embroidery', '刺绣');
const resin = textPair('Resin, seed beads and mixed media', '树脂、米珠、综合材料');
const beading = textPair('3D printing and hand beading', '3D 打印、手工串珠');
function piece(title, zh, size, medium, technique, photos, note) {
  return {title, zh, size, medium, technique, photos, note};
}

// Date, baseline of that entry as a percentage of the photograph,
// and selected lines from the artist’s handwritten Stitching Diary, p. 25.
const diary = [
  ['06.18',39.3,textPair('It’s raining outside now. It’s 15:45.', '外面在下雨。现在是下午三点四十五分。')],
  ['06.20',45.4,textPair('It’s very quiet. No one is disturbing me.', '很安静。没有人打扰我。')],
  ['06.24',51.6,textPair('I really forgot to eat. How did time pass so fast? I only stitched fifteen rows.', '我真的忘了吃饭。时间怎么过得这么快？我才缝了十五行。')],
  ['06.29',61.8,textPair('My stitching is getting so slick. I feel so peaceful.', '针脚越来越顺了。我心里很平静。')],
  ['07.04',69.7,textPair('My hands don’t feel like a young girl’s hands anymore.', '我的手已经不像年轻女孩的手了。')]
];

const projects = [
  {
    slug:'traces', title:'Traces', zh:'痕迹', year:2025,
    cover:151,
    type:textPair('Fibre art', '纤维艺术'),
    materials:textPair('Silk, cotton thread and botanical dyes', '丝绸、棉线、植物染料'),
    intro:[
      textPair(
        'I began with the movements of my mother’s hands as she did the housework. She folds a shirt, wipes a table. By the time the room is clean, the evidence of her labour has disappeared.',
        '《痕迹》从母亲做家务时的一双手开始。衣服叠好了，桌面擦干净了。屋里越是整洁，越难看见她刚才付出的劳动。'),
      textPair(
        'I repeated those gestures in silk. I rubbed, folded and pulled the cloth, held it with running stitches and lowered it into dye. The tighter the stitches, the less dye could reach the folds. In these small differences of colour I could read the changing pressure of my hands. Four works are named for the hours I spent stitching.',
        '我在丝绸上重复这些动作。揉搓、折叠、牵拉，再用平针固定布料，浸入染液。针脚收得越紧，颜色越难渗进褶皱。我从布面细微的色差里，读出了双手用力的轻重。其中四件作品以缝制所花的小时数命名。')
    ],
    works:[
      piece('48 Hours','48 小时','27 × 16',textPair('Silk organza and silk gauze','真丝欧根纱、真丝纱罗'),dye,[129,131,132],
        textPair('I stitched in one direction, then rubbed the silk. Madder, sappanwood, black bean skins, butterfly pea and isatis root left their colours in the folds.',
                 '我沿同一个方向运针，再反复揉搓丝绸。茜草、苏木、黑豆皮、蝶豆花和板蓝根的颜色留在褶皱里。')),
      piece('84 Hours','84 小时','30 × 15',silk,dye,[136,138,139],
        textPair('Five days, eighty-four hours of stitching. I folded and bound the cloth, then held sections between chopsticks. In the space for emotion on my label I wrote “Repetitive, repetitive…”',
                 '五天，八十四小时的缝制。我把布折起来，捆扎，再用筷子夹紧局部。标签上记录情绪的那一栏，我写下了“重复，重复……”。')),
      piece('36 Hours','36 小时','28 × 23',silk,dye,[142,144,145],
        textPair('A second line of running stitch crosses the first. I twisted the silk like a towel, folded it and dyed the bundle under weight.',
                 '第二组平针横过第一组。我像拧毛巾那样绞紧丝绸，把它折起、扎成束，再加压染色。')),
      piece('53 Hours','53 小时','24 × 21',silk,dye,[149,151,152],
        textPair('I crossed rows of stitches, folded the silk and tied small knots. Up close, the ridges carry lines of blue, grey and red that disappear into the dark mass from a distance.',
                 '我交叉走针，把丝绸折起，打上小结。凑近看，细褶里藏着一行行蓝、灰和红。稍稍退后，这些颜色就融进了一团深色里。')),
      {...piece('Internalise','内化','22 × 5',textPair('Silk organza and cotton yarn','真丝欧根纱、棉纱'),dye,[155,157,158],
        textPair('“Who will untie this piece of cloth?”','“谁来解开这块布？”')), date:textPair('8 July 2025','2025 年 7 月 8 日')},
      {...piece('Stitching Diary','缝纫日记','',textPair('Handwritten diary','手写日记'),null,[161]), entries:diary}
    ]
  },
  {
    slug:'romantic-dimension', title:'Romantic Dimension', zh:'浪漫的维度', year:2024,
    cover:113,
    type:textPair('Installation and photography', '装置与摄影'),
    materials:textPair('Domestic objects, embroidery and mixed media','家用器物、刺绣、综合材料'),
    intro:[
      textPair('A strainer hangs from a clothes hanger. A knife and fork reach towards a tangle of thread. In these still lifes, I take things I use at home and change the distance between them until a scene begins to form.',
               '滤勺挂上了衣架，刀和叉伸向一小团线。我从家里找来平常用的东西，反复调整它们之间的距离，直到一个场景慢慢浮现。'),
      textPair('Looking at Laura Letinsky’s photographs, I was drawn to the moment after a meal, when the table still bears the marks of the people who have left. Here, the body is out of the picture. The work of clearing, washing and putting things away is still there.',
               '看劳拉·莱廷斯基的静物摄影时，吸引我的是饭后那一刻。人已经离开，桌上还留着他们的痕迹。我的画面中也没有人，收拾、清洗与归置的动作却留在了器物之间。')
    ],
    works:[
      piece('Unfinished','未完成','55 × 10',mixed,stitchedStill,[114]),
      piece('Moment By Moment','一刻又一刻','160 × 120',mixed,stitchedStill,[113]),
      piece('Ways Of Nearing','靠近的方式','20 × 30',mixed,still,[120]),
      piece('What Doesn’t Matter','无关紧要的事','10 × 12',mixed,still,[119]),
      piece('Before the Release','松开之前','10 × 12',mixed,still,[124]),
      piece('All','全景','10 × 12',mixed,still,[123])
    ]
  },
  {
    slug:'repair', title:'Repair', zh:'修补', year:2024,
    cover:104,
    type:textPair('Object and textile', '器物与纺织'),
    materials:textPair('A palm-leaf fan, a vase, thread and seed beads','蒲扇、花瓶、线与米珠'),
    intro:[
      textPair('After my grandmother died, I went back to the place where she had lived. Things she had handled every day were still there. I began asking people around me which objects they kept close, and why.',
               '家中老人离世后，我回到她生前的住处。她每天拿在手里的东西都还在那里。我开始问身边的人，有什么物件一直舍不得放下，为什么？'),
      textPair('People told me about a fan, a vegetable basket, a vase, a set of keys. I listened first, then worked with the damage on each object. When I gave it back, its owner could keep using it. My stitches would age alongside their marks.',
               '有人说起蒲扇、菜篮、花瓶，还有一串钥匙。我先听完物件的故事，再顺着每一处破损去缝、去补。把它交还以后，主人可以接着用下去。我的针脚会和原来的使用痕迹一起慢慢变旧。')
    ],
    works:[
      piece('A Palm-leaf Fan','一把蒲扇','45 × 30',textPair('An old palm-leaf fan','旧蒲扇'),embroidery,[104,105],
        textPair('The leaf had already drawn the pattern. I followed its splits, crossing from one rib to the next in blue-grey thread.',
                 '叶片自己画出了纹样。我沿着裂口，用蓝灰色的线从一根叶脉缝到下一根。')),
      piece('A Vase','一只花瓶','20 × 8',textPair('An old vase and seed beads','旧花瓶、米珠'),textPair('Hand beading and kintsugi','手工串珠、金缮'),[106],
        textPair('I worked around the neck of the vase, adding a new edge in small beads. The repair stays visible each time a flower goes in.',
                 '我沿着瓶颈一颗颗串珠，给花瓶添了一圈新的边。每次插花，都能看到这道修补。'))
    ]
  },
  {
    slug:'tendrils', title:'Tendrils', zh:'卷须', year:2023,
    cover:50,
    type:textPair('Fibre installation', '纤维装置'),
    materials:lineAndBeads,
    intro:[
      textPair('In Decorative Mosaic, the body gave my fishing line its shape. For Tendrils, I lifted the line away from the skin and hung it in the room. What shape would it find on its own?',
               '在《装饰性马赛克》里，鱼线依着身体成形。到了《卷须》，我把它从皮肤上移开，悬在房间里。离开身体后，线会长成什么样？'),
      textPair('I followed the way a thought grows, branching and turning back on itself. From across the room, the beads mark out a loose silhouette. Come closer and the silhouette dissolves into knots, loops and the spaces between them.',
               '我想起一个念头生长的样子，分岔，又绕回来。站在房间另一端，珠子勾出松散的轮廓。走近一些，轮廓就散成了线结、圆圈和它们之间的空隙。')
    ],
    works:[
      piece('Tend Toward','趋向','50 × 50',lineAndBeads,embroidery,[50,49,48]),
      piece('Veil','薄幕','50 × 50',lineAndBeads,embroidery,[95,99,97])
    ]
  },
  {
    slug:'life-filter', title:'Life Filter', zh:'生活滤镜', year:2022,
    cover:88,
    type:textPair('Objects and photography', '器物与摄影'),
    materials:resin,
    intro:[
      textPair('A sock that missed the laundry basket made me smile. Could I look at the rest of the mess that way? I photographed a steel scourer in reflected light, placed towels against fields of colour and let kitchen utensils slip out of focus.',
               '一只袜子，要掉不掉地挂在洗衣篮边，忽然显得有点可爱。那些平时看着闹心的杂物，也能这样看吗？我借着反光拍钢丝球，把毛巾放进不同的色块里，让镜头里的厨具慢慢失焦。'),
      textPair('I drew out the colours and shapes in those photographs, 3D-printed transparent frames and set nearly fifty thousand beads by hand. I took the pieces back to the sink and the dining table to see how they changed the room.',
               '我从照片里提取色彩和形状，用 3D 打印做出透明骨架，亲手缀上近五万颗珠子。完成后，我把它们放回洗手台旁、碎花墙纸前和饭桌上，看看这些熟悉的角落有了什么变化。')
    ],
    works:[
      piece('Space','空间','40 × 40',resin,beading,[75,74,76]),
      piece('Liminality','临界','40 × 40 × 5',resin,beading,[82,79,83]),
      piece('Stratum','层','50 × 50',resin,beading,[86,88,87])
    ]
  },
  {
    slug:'decorative-mosaic', title:'Decorative Mosaic', zh:'装饰性马赛克', year:2021,
    cover:62,
    type:textPair('Wearable textiles', '可穿戴纺织作品'),
    materials:textPair('Fishing line, mesh tubing and beads','鱼线、网管与串珠'),
    intro:[
      textPair('How much of myself do I want to show? I liked the freedom of showing my body, yet felt uncomfortable when someone looked at me. I began to work with the small distance between skin and a stranger’s gaze.',
               '我愿意让别人看见多少？我享受展示身体的自由，却也会在被注视的瞬间感到不自在。于是，我把目光放在皮肤与陌生人的视线之间，那一小段距离上。'),
      textPair('I embroidered, wove and knitted layers of transparent material. A single fishing line is barely there. A few more lines soften the outline of the body. By changing the density, I could decide where that outline came back into focus.',
               '我用刺绣、编织和针织把透明材料一层层叠起来。一根鱼线几乎看不见，多添几根，身体的边缘就柔和了。疏密由我控制，轮廓在哪里重新清晰起来，也由我决定。')
    ],
    works:[
      piece('Boundary','边界','60 × 80',lineAndBeads,embroidery,[33]),
      piece('Hidden','隐匿','90 × 50',textPair('Mesh tubing and glass beads','网管、玻璃珠'),textPair('Weaving','编织'),[62,60,61]),
      piece('Embrace','拥抱','120 × 35',textPair('Fishing line and glass beads','鱼线、玻璃珠'),textPair('Knitting','针织'),[65,68])
    ]
  }
];

const publications = [
  {
    title:'Materializing the Invisible: Embodied Translation of Domestic Labor Through Textile Resist-Dyeing Practices',
    titleZh:'让隐形劳动显形：以纺织防染实践转译家务劳动的身体经验',
    venue:'TEXTILE', issue:'2026, 24 (4), 998–1008',
    status:textPair('Published','已发表'), doi:'10.1080/14759756.2026.2650406',
    project:'traces', image:28,
    note:textPair('How can cloth record the effort that goes into keeping a home clean? I trace the pressure and rhythm of repetitive work through the patches of silk that stitching and binding shield from dye.',
                  '把一间屋子打扫干净，要花多少力气？丝绸缝扎后，染液难以渗入针脚收紧的部分。我从这些留白中追溯重复劳动的力度与节奏。')
  },
  {
    title:'Aesthetic Translation Strategies and Effect Evaluation of Everyday Readymades: A Case Study of "Life Filter"',
    titleZh:'日常现成品的审美转译策略与效果评估：以《生活滤镜》为例',
    venue:'The Design Journal', issue:'',
    status:textPair('Under review','审稿中'), doi:null,
    project:'life-filter', image:86,
    note:textPair('In Life Filter, I reworked photographs of household objects into 3D-printed sculptures covered with beads. The paper examines how we see these objects when they return to the rooms they came from.',
                  '在《生活滤镜》中，我从家用物品的照片出发，用 3D 打印与手工串珠重新塑造它们。这篇论文研究当它们回到原来的房间时，我们看待日常物件的方式有了怎样的变化。')
  }
];

const schools = [
  {
    mark:'PolyU', url:'https://www.polyu.edu.hk/sft/',
    dates:textPair('Sep 2026 – Present','2026.09 至今'),
    name:textPair('The Hong Kong Polytechnic University','香港理工大学'),
    degree:textPair('PhD student, School of Fashion and Textiles','时装及纺织学院 · 博士研究生'),
    tutors:textPair('Supervised by Chu-po Ho and co-supervised by Tsai-chun Huang','导师 Chu-po Ho · 联合导师 Tsai-chun Huang')
  },
  {
    mark:'RCA', url:'https://www.rca.ac.uk/study/programme-finder/textiles-ma/',
    dates:textPair('Sep 2023 – Aug 2025','2023.09 – 2025.08'),
    name:textPair('Royal College of Art','英国皇家艺术学院'),
    degree:textPair('MA in Textiles','纺织品设计 · 艺术硕士'),
    tutors:textPair('Supervised by Fiona Curran and Neil Musson','导师 Fiona Curran、Neil Musson')
  },
  {
    mark:'SIVA', url:'https://www.siva.edu.cn/',
    dates:textPair('Sep 2017 – Jul 2021','2017.09 – 2021.07'),
    name:textPair('Shanghai Institute of Visual Arts','上海视觉艺术学院'),
    degree:textPair('BA in Fashion and Accessory Design','服装与服饰设计 · 艺术学士')
  }
];

const exhibitions = [
  ['2025.08','SPINEXPO Shanghai',textPair('International Yarn and Knitwear Trade Fair','上海国际流行纱线及针织品展览会'),textPair('Shanghai, China','中国 · 上海')],
  ['2025.07','Royal College of Art Textile Festival',textPair('Royal College of Art','英国皇家艺术学院'),textPair('London, UK','英国 · 伦敦')],
  ['2024.08','LABYRINTH',textPair('Contemporary Art Exhibition','当代艺术展'),textPair('Foshan, China','中国 · 佛山')],
  ['2024.05','Royal College of Art WIP Show',textPair('Work-in-progress exhibition, Royal College of Art','英国皇家艺术学院在研作品展'),textPair('London, UK','英国 · 伦敦')],
  ['2024.01','MP Gallery Exhibition',textPair('MP Gallery','MP 画廊'),textPair('London, UK','英国 · 伦敦')],
  ['2023.07','Neverland',textPair('Contemporary Art Exhibition','当代艺术展'),textPair('Shanghai, China','中国 · 上海')]
];

const practice = [
  ['2021–2022',textPair('The body and the gaze','身体与凝视'),textPair('I worked close to the skin, testing how much a transparent layer of fishing line or mesh could conceal.','鱼线和网管都能透光。我把它们贴近皮肤，试着用织物的疏密改变身体在他人眼中的轮廓。'),['decorative-mosaic']],
  ['2022–2024',textPair('Objects and private spaces','物与私密空间'),textPair('I moved the same materials into rooms. With a camera, found objects and beadwork, I studied the distances between people and the things they live with.','我把材料从身上移到房间里，借助静物摄影、现成品与串珠，观察人和身边物件的关系。'),['life-filter','tendrils','repair','romantic-dimension']],
  ['2024–2026',textPair('The time of domestic work','家务劳动里的时间'),textPair('I turned to hand stitching and plant dyes to record the time and effort women put into caring for a home.','我用手缝和植物染记录女性照料家庭所投入的时间和力气。'),['traces']]
];
