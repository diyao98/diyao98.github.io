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
function piece(title, zh, size, medium, technique, photos) {
  return {title, zh, size, medium, technique, photos};
}

// A cover is a single view or a pair for the horizontal gallery.
// Works below it are the selection available on the page and in the image viewer.
const projects = [
  {
    slug:'traces', title:'Traces', zh:'痕迹', year:2025, covers:[151,144],
    type:textPair('Fibre art', '纤维艺术'),
    materials:textPair('Silk, cotton thread and botanical dyes', '丝绸、棉线、植物染料'),
    lead:textPair('I stitched the movements of my mother’s hands into silk.',
                  '我把母亲做家务时的动作，一针一线缝进丝绸。'),
    note:textPair(
      'Once a shirt is folded and a table wiped, there is little left to see of the work. I repeated those gestures in silk. Where my hands pulled the thread tightest, the dye barely touched the cloth. I named four pieces after the hours I spent stitching them.',
      '衣服叠好了，桌面擦干净了。屋里越是整洁，越难看见母亲刚才付出的劳动。我在丝绸上重复她的动作。手上收线最紧的地方，染液几乎渗不进去。我用缝制所花的小时数给其中四件作品命名。'),
    works:[
      piece('48 Hours','48 小时','27 × 16',textPair('Silk organza and silk gauze','真丝欧根纱、真丝纱罗'),dye,[129,131,132]),
      piece('84 Hours','84 小时','30 × 15',silk,dye,[136,138,139]),
      piece('36 Hours','36 小时','28 × 23',silk,dye,[142,144,145]),
      piece('53 Hours','53 小时','24 × 21',silk,dye,[149,151,152]),
      piece('Internalise','内化','22 × 5',textPair('Silk organza and cotton yarn','真丝欧根纱、棉纱'),dye,[155,157,158]),
      {...piece('Stitching Diary','缝纫日记','',textPair('Handwritten diary','手写日记'),null,[161]), entries:diary},
      {title:'Film', zh:'影像', photos:[], film:{
        src:"films/traces.mp4?v=ef7ff313ef", poster:"films/traces-poster.webp", duration:'01:52',
        description:textPair(
          'Hands stitch red silk in a small frame over images of a floor being swept and dishes being washed.',
          '小画面里，双手用针线缝着红色丝绸。画面背后是扫地、洗碗的动作。')
      }},
      {...piece('Installation view','作品全景','',textPair('Traces','痕迹'),null,[244]), panorama:true}
    ]
  },
  {
    slug:'romantic-dimension', title:'Romantic Dimension', zh:'浪漫的维度', year:2024, covers:[114],
    type:textPair('Installation and photography', '装置与摄影'),
    materials:textPair('Domestic objects, embroidery and mixed media','家用器物、刺绣、综合材料'),
    lead:textPair('A knife and fork reach for a tangle of thread.',
                  '刀和叉伸向一小团乱线。'),
    note:textPair(
      'I kept looking at the tables in Laura Letinsky’s photographs after the guests had gone. In my own still lifes I left out the person who clears the table. I wanted to see how much of her presence a few utensils could hold.',
      '看劳拉·莱廷斯基的照片时，我总是留意人散去后的餐桌。在自己的静物里，我让收拾桌子的人留在画面之外。我想知道，几件餐具能留下多少她的痕迹。'),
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
    slug:'repair', title:'Repair', zh:'修补', year:2024, covers:[104,105],
    type:textPair('Object and textile', '器物与纺织'),
    materials:textPair('A palm-leaf fan, a vase, thread and seed beads','蒲扇、花瓶、线与米珠'),
    lead:textPair('I asked people to bring me broken things they still wanted to use.',
                  '我请大家带来那些破了、却还想接着用的东西。'),
    note:textPair(
      'After my grandmother died, I went back to her home. The things she handled every day were still there. I began asking others which objects they kept close. I followed the splits in a fan with blue-grey thread and gave it back, so my stitches could grow old alongside its owner’s marks.',
      '奶奶离世后，我回到她生前的住处。她每天拿在手里的东西都还在那里。我开始问身边的人，有什么物件一直舍不得放下。我用蓝灰色的线沿着一把蒲扇的裂口缝补，再还给主人。我的针脚会和原来的使用痕迹一起慢慢变旧。'),
    works:[
      piece('A Palm-leaf Fan','一把蒲扇','45 × 30',textPair('An old palm-leaf fan','旧蒲扇'),embroidery,[105,104]),
      piece('A Vase','一只花瓶','20 × 8',textPair('An old vase and seed beads','旧花瓶、米珠'),textPair('Hand beading and kintsugi','手工串珠、金缮'),[106])
    ]
  },
  {
    slug:'tendrils', title:'Tendrils', zh:'卷须', year:2023, covers:[50,49],
    type:textPair('Fibre installation', '纤维装置'),
    materials:lineAndBeads,
    lead:textPair('What shape does a fishing line take when it no longer follows the body?',
                  '当鱼线不再贴着身体，它会长成什么样子？'),
    note:textPair(
      'I hung the line in a room and let it branch and turn back on itself. From a distance the beads trace a silhouette. Up close, the outline dissolves into knots, loops and the spaces between them.',
      '我把鱼线悬在房间里，任它分岔，又绕回来。远看，珠子勾出一道松散的轮廓。走近一些，轮廓就散成了线结、圆圈和它们之间的空隙。'),
    works:[
      piece('Tend Toward','趋向','50 × 50',lineAndBeads,embroidery,[50,49,48]),
      piece('Veil','薄幕','50 × 50',lineAndBeads,embroidery,[95,99,97])
    ]
  },
  {
    slug:'life-filter', title:'Life Filter', zh:'生活滤镜', year:2022, covers:[75,74],
    type:textPair('Objects and photography', '器物与摄影'),
    materials:resin,
    lead:textPair('I turned photographs of household objects into sculptures and took them home.',
                  '我把厨房和浴室里的照片做成了实物，再把它们放回原来的房间。'),
    note:textPair(
      'A sock that missed the laundry basket made me smile. Could I look at the rest of the mess that way? I translated colours from my photographs into nearly fifty thousand hand-set beads, then returned the pieces to the sink and the dining table.',
      '一只袜子，要掉不掉地挂在洗衣篮边，忽然显得有点可爱。那些平时看着闹心的杂物，也能这样看吗？我把照片里的颜色变成近五万颗手缀的珠子，再把成品放回洗手台旁和饭桌上。'),
    works:[
      piece('Space','空间','40 × 40',resin,beading,[75,74,245,76]),
      piece('Liminality','临界','40 × 40 × 5',resin,beading,[82,79,83]),
      piece('Stratum','层','50 × 50',resin,beading,[88,86,87])
    ]
  },
  {
    slug:'natural-growth', title:'Natural Growth', zh:'自然生长', year:2022, covers:[206,207],
    type:textPair('Textile structures', '纺织结构'),
    materials:textPair('Mesh, thread, beads and layered frames', '网布、线、串珠与叠层框架'),
    lead:textPair('A pattern from my grandmother’s quilt reappears between two moving layers.',
                  '奶奶被面上的花纹，在两层材料错动的间隙里又出现了。'),
    note:textPair(
      'I kept finding the print of my grandmother’s quilt in my photographs, in a scrap of floral cloth between leaves or washing high above a street. I left a gap between two layers of pattern. As one slides past the other, a third pattern appears, one I never drew.',
      '照片里总有奶奶那床被子的影子。树叶间露出一角碎花布，街道上空晾着衣服。我在两层纹样之间留了一点距离。两层稍稍错开，就浮出第三种纹样。那是我从未画过的。'),
    works:[
      piece('Lines in space','空间里的线','',textPair('Tensioned mesh and a geometric frame','张紧的网布与几何框架'),null,[206,207]),
      piece('Two planes','两个平面','',textPair('Striped panel, frame and beads','条纹板、框架与串珠'),null,[201,202]),
      piece('Suspended pair','悬垂的双片','',textPair('Thread, mesh and chain','线、网布与链条'),null,[203,204,205])
    ]
  },
  {
    slug:'suspended-desire', title:'Suspended Desire', zh:'悬置的欲望', year:2021, covers:[223],
    type:textPair('Articulated textiles and still life','活动纺织结构与静物摄影'),
    materials:textPair('Acrylic, stainless steel, nylon, magnets and mesh','亚克力、不锈钢、尼龙、磁铁与网布'),
    lead:textPair('Can a piece of cloth slow the hand that reaches for another bite?',
                  '一块布，能让想再吃一口的手慢下来吗？'),
    note:textPair(
      'I asked people what they craved and how they felt afterwards. I took the bend of an arm back to the dinner table. A lattice of moving joints lies flat beneath a slice of bread, then folds around a piece of melon.',
      '我问大家，突然很想吃什么，吃完又是什么感受。我把手臂屈伸的动作带回餐桌。这张可以活动的网，摊开时垫在一片面包下，收拢时裹住一片瓜。'),
    works:[
      piece('At the table','餐桌上','',textPair('Clear lattice, bread and fruit','透明网格、面包与水果'),still,[221,223,224]),
      piece('Magnetic joints','磁性关节','',textPair('Nylon and magnets','尼龙与磁铁'),still,[225,226,227])
    ]
  },
  {
    slug:'decorative-mosaic', title:'Decorative Mosaic', zh:'装饰性马赛克', year:2021, covers:[241,242],
    type:textPair('Wearable textiles','可穿戴纺织作品'),
    materials:textPair('Fishing line, mesh tubing and beads','鱼线、网管与串珠'),
    lead:textPair('How much of myself do I want to show?',
                  '我愿意让别人看见多少？'),
    note:textPair(
      'A single strand of fishing line is almost invisible. Layer by layer, it softens the outline of the body. By drawing the loops closer together or letting them open, I can choose where that outline comes back into focus.',
      '一根鱼线几乎看不见。多添几根，身体的边缘就柔和了。我让线圈挨紧，或是松开一些。轮廓在哪里重新清晰起来，由我决定。'),
    works:[
      piece('Decorative Mosaic','装饰性马赛克','',textPair('Fishing line and beads','鱼线与串珠'),null,[241,242])
    ]
  }
];

const publications = [
  {
    title:'Materializing the Invisible: Embodied Translation of Domestic Labor Through Textile Resist-Dyeing Practices',
    titleZh:'让隐形劳动显形：以纺织防染实践转译家务劳动的身体经验',
    venue:'TEXTILE', issue:'2026, 24(4), 998–1008',
    status:textPair('Published','已发表'), doi:'10.1080/14759756.2026.2650406',
    project:'traces', image:243, pdf:"publications/materializing-the-invisible.pdf",
    note:textPair('How can cloth record the effort that goes into keeping a home clean? I trace the pressure and rhythm of repetitive work through the patches of silk that stitching and binding shield from dye.',
                  '把一间屋子打扫干净，要花多少力气？丝绸缝扎后，染液难以渗入针脚收紧的部分。我从这些留白中追溯重复劳动的力度与节奏。')
  },
  {
    title:'Aesthetic Translation Strategies and Effect Evaluation of Everyday Readymades: A Case Study of "Life Filter"',
    titleZh:'日常现成品的审美转译策略与效果评估：以《生活滤镜》为例',
    venue:'The Design Journal', issue:'',
    status:textPair('Under review','审稿中'), doi:null,
    project:'life-filter', image:87,
    note:textPair('In Life Filter, I reworked photographs of household objects into 3D-printed sculptures covered with beads. The paper examines how we see these objects when they return to the rooms they came from.',
                  '在《生活滤镜》中，我从家用物品的照片出发，用 3D 打印与手工串珠重新塑造它们。这篇论文研究当它们回到原来的房间时，我们看待日常物件的方式有了怎样的变化。')
  }
];

const schools = [
  {
    mark:'PolyU', logo:"images/schools/polyu.png", url:'https://www.polyu.edu.hk/sft/',
    dates:textPair('Sep 2026 – Present','2026.09 至今'),
    name:textPair('The Hong Kong Polytechnic University','香港理工大学'),
    degree:textPair('PhD student, School of Fashion and Textiles','时装及纺织学院 · 博士研究生'),
    tutors:textPair('Supervised by Chu-po Ho and co-supervised by Tsai-chun Huang','导师 Chu-po Ho · 联合导师 Tsai-chun Huang')
  },
  {
    mark:'RCA', logo:"images/schools/rca.svg", url:'https://www.rca.ac.uk/study/programme-finder/textiles-ma/',
    dates:textPair('Sep 2023 – Aug 2025','2023.09 – 2025.08'),
    name:textPair('Royal College of Art','英国皇家艺术学院'),
    degree:textPair('MA in Textiles','纺织品设计 · 艺术硕士'),
    tutors:textPair('Supervised by Fiona Curran and Neil Musson','导师 Fiona Curran、Neil Musson')
  },
  {
    mark:'SIVA', logo:"images/schools/siva.jpg", url:'https://www.siva.edu.cn/',
    dates:textPair('Sep 2017 – Jul 2021','2017.09 – 2021.07'),
    name:textPair('Shanghai Institute of Visual Arts','上海视觉艺术学院'),
    degree:textPair('BA in Fashion and Accessory Design','服装与服饰设计 · 艺术学士')
  }
];

const exhibitions = [
  ['2025.08',textPair('SPINEXPO Shanghai','SPINEXPO Shanghai'),textPair('Shanghai','上海')],
  ['2024.08',textPair('LABYRINTH','LABYRINTH'),textPair('Foshan','佛山')],
  ['2024.07',textPair('Royal College of Art Textile Festival','英国皇家艺术学院纺织节'),textPair('London','伦敦')],
  ['2024.05',textPair('Royal College of Art WIP Show','英国皇家艺术学院在研作品展'),textPair('London','伦敦')],
  ['2024.01',textPair('MP Gallery Exhibition','MP 画廊展览'),textPair('London','伦敦')],
  ['2023.07',textPair('Neverland','Neverland'),textPair('Shanghai','上海')]
];

const practice = [
  ['2021–2022',textPair('Movement and pattern','动作与纹样'),textPair('I built joints that follow the bend of an arm and layered patterns that shift as we move.','我做出能随着手臂屈伸的关节，把纹样分层叠合，让它们随着人的移动而改变。'),['decorative-mosaic','suspended-desire','natural-growth']],
  ['2022–2024',textPair('Objects at home','家中之物'),textPair('I photographed things at home and asked other people which objects they wanted to mend.','我拍下家里的物件，也问别人最想修好身边的哪一件东西。'),['life-filter','tendrils','repair','romantic-dimension']],
  ['2024–2026',textPair('The time of domestic work','家务劳动里的时间'),textPair('I use hand stitching and plant dyes to record the hours women spend caring for a home.','我用手缝和植物染记录女性照料家庭所投入的时间。'),['traces']]
];
