/* Di Yao · bilingual portfolio. Everything loads from this folder, including
   the type and photographs. It runs from Finder or a static web server. */
'use strict';
(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const main = $('#main'), mast = $('#site-header'), footer = $('#contact');
  const dialog = $('#viewer');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const narrowMenu = matchMedia('(max-width: 760px)');
  const index = new Map(projects.map(p => [p.slug, p]));
  const homeTitle = document.title;
  const studio = $('.scene img').cloneNode();
  let zh = false, current = '', menu = false, page = null;
  let railSlide = 0, releaseViewer = null, statusTime;
  const say = (en, cn) => zh ? cn : en;
  const tr = value => value[zh ? 1 : 0];
  const count = n => String(n).padStart(2, '0');
  const label = work => zh ? work.zh : work.title;
  const esc = text => String(text).replaceAll('&', '&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const external = 'target="_blank" rel="noopener noreferrer"';
  const upRight = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M5 5h14v14"/></svg>';
  const arrow = (direction = '') => `<svg class="arrow ${direction}" viewBox="0 0 42 20" fill="none" aria-hidden="true"><path d="M1 10h38m-9-9 10 9-10 9"/></svg>`;
  const go = (to,text) => `<a class="ink" href="#${to}">${text}</a>`;
  const trail = (link,text) => `<a class="trail" href="#${link}" aria-label="${say('Back to Portfolio','返回全部作品')}">${arrow('reverse')}<span>${text}</span></a>`;
  const emphasis = (text) => `<span class="underline">${text}</span>`;
  const projectName = p => zh ? `${p.zh}<span lang="en" class="en-title">${p.title}</span>` : p.title;
  function photo(id, priority = false, decorative = false) {
    const [url,w,h,en,cn] = photographs[id];
    return `<img src="${url}" width="${w}" height="${h}" alt="${decorative ? '' : esc(say(en,cn))}" draggable="false" ${priority ? 'loading="eager"' : 'loading="lazy" decoding="async"'}>`;
  }
  function status(message) {
    const el = $('#status');
    clearTimeout(statusTime);
    el.textContent = message;
    el.classList.add('show');
    statusTime = setTimeout(() => el.classList.remove('show'), 2200);
  }
  function topbar() {
    const items = [['home',say('Home','首页')],['portfolio',say('Portfolio','作品')],['research',say('Research','研究')],['about',say('About','关于我')],['contact',say('Contact','联系')]];
    const selected = index.has(current) ? 'portfolio' : current;
    mast.innerHTML = `<div class="mast-inner">
      <a class="signature" aria-label="${say('Di Yao, home','姚迪，返回首页')}" href="#home"><img src="needle.svg" width="70" height="45" alt=""></a>
      <nav id="links" aria-label="${say('Main','主导航')}">
      ${items.map(([name, text])=>`<a href="#${name}" ${selected===name?'aria-current="page"':''}>${text}</a>`).join('')}
      </nav>
      <div class="tools">
        <button id="language" type="button" lang="${zh?'en':'zh-CN'}" aria-label="${zh?'Switch to English':'切换到中文'}">${say('中文','EN')}</button>
        <button id="toggle-nav" aria-expanded="false" aria-controls="links" aria-label="${say('Open menu','打开导航')}"><span></span><span></span></button>
      </div>
    </div>`;
    $('.skip').textContent = say('Skip to content','跳到正文');
    menu = false;
  }
  function toggleMenu(open) {
    menu = open && narrowMenu.matches;
    mast.classList.toggle('open',menu);
    $('#toggle-nav').setAttribute('aria-expanded',String(menu));
    $('#toggle-nav').setAttribute('aria-label',menu?say('Close menu','收起导航'):say('Open menu','打开导航'));
  }
  function contact() {
    footer.innerHTML = `<div class="contact-inner bound">
      <div class="thread-end" aria-hidden="true">
        <svg viewBox="0 0 202 63" fill="none">
          <path d="M1 40c40 3 62-4 74-13 22-18-11-31-10-11 0 30 55 38 66 13 7-17-25-10-23 13 3 25 32 19 28-4-3-15-9 13 29-8" />
          <path d="m140 49 43-34c4-3 6 0 2 3Z" class="pin"/><path d="m177 21 24-9"/>
        </svg>
      </div>
      <h2 tabindex="-1">${say('Contact','联系我')}</h2>
      <p>${say('For exhibitions, collaborations or a conversation about my work.','展览、合作，或是想聊一聊作品，都欢迎写信给我。')}</p>
      <div class="mail-line">
        <a href="mailto:${contactAddress}" class="email">${contactAddress} ${upRight}</a>
        <button type="button" data-copy="email" aria-label="${say('Copy email address','复制邮箱')}" title="${say('Copy email address','复制邮箱')}">
          <svg viewBox="0 0 22 22" fill="none" aria-hidden="true"><rect x="7" y="6" width="12" height="14" rx="1"/><path d="M4 16H2V2h12v2"/></svg>
        </button>
      </div>
      <div class="footline"><span>© ${new Date().getFullYear()} Di Yao <span lang="zh-CN">姚迪</span></span>
        <button type="button" data-top>${say('Back to top','回到顶部')} ${arrow('up')}</button>
      </div></div>`;
  }
  function intro() {
    const alt = say('A paper-cut textile artist sewing a red swatch of organza at her linen worktable.','拼贴画中，艺术家坐在亚麻工作台前，用红线缝一片欧根纱。');
    return `<section class="intro" aria-labelledby="artist">
      <div class="scene">
        <img src="${studio.getAttribute('src')}" width="1962" height="801" alt="${alt}" fetchpriority="high">
        <canvas aria-hidden="true"></canvas>
      </div>
      <div class="intro-copy">
        <h1 id="artist">${say('Di Yao','姚迪')}</h1>
        <p>${say('I’m a textile artist and researcher in Hong&nbsp;Kong.<br class="desktop-break"> I use silk, dye and hand stitching to trace<br class="desktop-break"> the small gestures of everyday care.', '我在香港从事纤维艺术创作与研究。<br>我用丝绸、染料和手缝，<br>记录日常照料中细微的动作。')}</p>
        <a class="thread-down" href="#selected" aria-label="${say('Scroll to portfolio','向下浏览作品')}">
          <svg viewBox="0 0 100 48" fill="none" aria-hidden="true">
            <path pathLength="1" d="M5 12C25 4 38 34 62 17 75 7 61 2 55 11 49 18 58 28 54 41"/>
            <path pathLength="1" d="M46 32Q53 41 54 42L64 34"/>
          </svg>
        </a>
      </div>
      <button type="button" class="motion" hidden><svg aria-hidden="true" viewBox="0 0 20 20"><path class="stop" d="M7 4v12m6-12v12"/><path class="play" d="M6 4v12l10-6Z"/></svg></button>
    </section>`;
  }

  const pairs = [[151,144],[114],[104,105],[50,49],[75,74],[65,62]];
  const workId = work => work.title.toLowerCase().replaceAll('’','').replace(/[^a-z0-9]+/g,'-');
  function ribbon() {
    return `<section class="selection" id="selected" aria-labelledby="selection-title">
      <h2 id="selection-title" tabindex="-1">${say('Portfolio','作品选辑')}</h2>
      <div class="gallery" aria-roledescription="${say('carousel','轮播')}" role="region" aria-label="${say('Featured series','作品系列')}">
        <div class="rail" tabindex="0" aria-label="${say('Use the left and right arrow keys to browse','用左右方向键浏览')}">
          ${projects.map((p,i)=>`<a class="slide" href="#${p.slug}" aria-label="${label(p)}, ${p.year}" draggable="false">
            ${pairs[i].map(id=>`<span class="window">${photo(id, i===0, true)}</span>`).join('')}
            <span class="veil" aria-hidden="true"><span>${label(p)}</span><small>${p.year}</small></span></a>`).join('')}
        </div>
        <div class="rail-tools">
          <button data-dir="-1" aria-label="${say('Previous series','上一个系列')}">${arrow('reverse')}</button>
          <div class="rail-caption" aria-live="polite" aria-atomic="true"></div>
          <button data-dir="1" aria-label="${say('Next series','下一个系列')}">${arrow()}</button>
        </div>
        ${go('portfolio',say('View all work','查看全部作品'))}
      </div></section>`;
  }
  function workGrid() {
    return `<div class="bound page">
      <header class="page-center"><h1>${say('Portfolio','作品集')}</h1>
        <p>${say('Six series made between 2021 and 2025, from wearable textiles to a diary kept in stitches.','从穿在身上的纺织物，到用针脚写下的日记。这里收录了 2021 至 2025 年的六个系列。')}</p>
      </header>
      <div class="projects">${projects.map((p,i)=>`<a class="project" data-reveal href="#${p.slug}" aria-label="${esc(label(p))}, ${p.year}">
        <div class="square">${photo(p.cover,i<3,true)}
          <span class="veil" aria-hidden="true"><span>${label(p)}</span><small>${say('View series','展开系列')} ${upRight}</small></span></div>
        <div class="tile-legend"><h2>${label(p)}</h2><span>${p.year}</span></div>
        ${zh?`<span class="gloss" lang="en">${p.title}</span>`:''}
      </a>`).join('')}</div>
    </div>`;
  }

  function journalCard(pub) {
    const title = zh ? pub.titleZh : pub.title;
    return `<article class="paper-preview" data-reveal>
      <a class="paper-art" href="#${pub.project}" aria-label="${say('View project','查看作品')} ${label(index.get(pub.project))}">${photo(pub.image,false,true)}</a>
      <div><p class="meta">${pub.venue} <span>·</span> ${pub.doi?'2026':tr(pub.status)}</p>
      <h3><a href="#research/${pub.project}">${esc(title)}</a></h3>
      <a class="small-link" href="${pub.doi?'https://doi.org/'+pub.doi:'#research/'+pub.project}" ${pub.doi?external:''}>
        ${emphasis(pub.doi?say('Read article','查看论文'):say('Research notes','研究介绍'))} ${pub.doi?upRight:arrow()}
      </a></div>
    </article>`;
  }

  function homePage() {
    return `${intro()}${ribbon()}
      <section class="home-papers bound">
        <h2 data-reveal>${say('Publications','论文')}</h2>
        <div class="paper-pair">${publications.map(journalCard).join('')}</div>
        ${go('research',say('All research','查看研究'))}
      </section>
      <section class="home-bio bound">
        <a class="portrait" data-reveal href="#about" aria-label="${say('About Di Yao','关于姚迪')}">${photo(6)}</a>
        <div data-reveal>
          <h2>${say('About','关于我')}</h2>
          <p>${say('I’m Di Yao, a textile artist and PhD student at The Hong Kong Polytechnic University. I work with materials that keep a trace of what our hands do to them.','我是姚迪，纤维艺术家，现于香港理工大学攻读博士学位。我喜欢那些能记住动作的材料。即使双手已经离开，布上还留着指间的力度。')}</p>
          <p>${say('My work has taken me from fishing line worn against the skin to a torn palm-leaf fan and the silk I stitched while thinking about my mother’s work at home.','我做过贴着皮肤的鱼线织物，也补过一把裂开的蒲扇。后来，我一边缝着丝绸，一边想起母亲在家里忙碌的双手。')}</p>
          ${go('about',say('About me','教育与展览'))}
        </div>
      </section>`;
  }
  function publication(pub) {
    const work = index.get(pub.project);
    return `<article class="paper" tabindex="-1" id="paper-${pub.project}" data-reveal>
      <div class="paper-where">
        <p class="meta">${tr(pub.status)}</p>
        <p><cite>${pub.venue}</cite>${pub.issue?`<br>${pub.issue}`:''}</p>
        <a href="#${pub.project}" class="paper-related">${photo(pub.image,false,true)}
          <span>${say('Related work','相关作品')}<b>${label(work)} ${arrow()}</b></span>
        </a>
      </div>
      <div>
        <h3 lang="en">${esc(pub.title)}</h3>
        ${zh?`<p class="translation">${pub.titleZh}</p>`:''}
        <p class="byline">Di Yao</p>
        <p>${tr(pub.note)}</p>
        ${pub.doi?`<div class="article-links">
          <a class="small-link" href="https://doi.org/${pub.doi}" ${external}>${emphasis('DOI '+pub.doi)} ${upRight}</a>
          <button type="button" class="small-link copy-ref" data-copy="citation">${emphasis(say('Copy citation','复制引用'))}</button>
        </div>`:''}
      </div>
    </article>`;
  }
  function researchPage() {
    return `<div class="bound page">
      <section class="study split">
        <div>
          <h1>${say('Research','研究')}</h1>
          <p>${say('I study the relationship between materials, emotion and everyday social life through making. A stitched fold can hold the pressure of a hand. A repaired object can tell us who cared enough to keep it.','我在手工制作中研究材料、情感与日常生活的关系。一道缝褶能留下手的力度，一件物品上的补痕也能让人想起，谁曾费心把它留了下来。')}</p>
          <h2>${say('Current doctoral research','博士研究')}</h2>
          <p>${say('At The Hong Kong Polytechnic University, I’m exploring how 3D-printed structures and soft textiles might work together in everyday neck supports. I’m interested in how a support feels against the skin, how it looks, how well it works and whether people want to wear it.','在香港理工大学，我正探索如何将 3D 打印结构与柔性纺织材料结合，用于日常颈部支撑。我关注颈托的支撑效果、贴肤时的舒适感和外观，也想了解什么样的设计让人愿意每天佩戴。')}</p>
        </div>
        <figure><a href="#life-filter" class="image-link">${photo(86,true)}</a>
          <figcaption><a href="#life-filter">${say('Stratum, Life Filter, 2022 · Beading on a 3D-printed form','《层》，《生活滤镜》系列，2022 · 3D 打印结构上的手工串珠')} ${upRight}</a></figcaption>
        </figure>
      </section>
      <section class="publications" id="papers"><h2 data-reveal>${say('Publications','论文')}</h2>
        ${publications.map(publication).join('')}
      </section>
    </div>`;
  }
  function education(s, i) {
    return `<li class="school" data-reveal>
        <div class="tape tape-${i}" aria-hidden="true"><span>${s.mark}</span></div>
        <div><h3><a href="${s.url}" ${external}>${tr(s.name)} ${upRight}</a></h3>
          <p>${tr(s.degree)}</p>
          ${s.tutors?`<p class="faculty">${tr(s.tutors)}</p>`:''}
        </div>
        <p class="date">${tr(s.dates)}</p>
      </li>`;
  }
  function experience(row) {
    const [range,title,body,works] = row;
    return `<li data-reveal>
        <p class="meta">${range}</p>
        <h3>${tr(title)}</h3>
        <p>${tr(body)}</p>
        <div>${works.map(slug=>`<a href="#${slug}">${emphasis(label(index.get(slug)))}</a>`).join('')}</div>
      </li>`;
  }
  function showRow([date,name,situation,location]) {
    return `<li class="show-row" data-reveal>
      <time datetime="${date.replace('.','-')}">${date}</time>
      <div><h3 lang="en">${name}</h3><p>${tr(situation)}</p></div>
      <span>${tr(location)}</span></li>`;
  }
  function biography() {
    return `<div class="bound page about">
      <section class="profile split">
        <figure class="portrait">${photo(6,true)}</figure>
        <div>
          <h1>${say('Di Yao','姚迪')} <small lang="${zh?'en':'zh-CN'}">${say('姚迪','Di Yao')}</small></h1>
          <p>${say('I’m a textile artist and researcher in Hong Kong. I often start with something close at hand. A piece of fishing line, a worn fan, a shirt being folded for the hundredth time.','我在香港从事纤维艺术创作与研究。作品常常从手边的东西开始。一截鱼线、一把磨损的扇子，或是一件被反复叠起的衬衫。')}</p>
          <p>${say('I work slowly, threading beads, mending splits and binding silk before dyeing it. Repeating a gesture over days gives me time to notice how the material changes, and how the work feels in my own hands.','我一粒粒串珠，缝合裂口，把丝绸扎起来再染色。连续几天重复一个动作，我能察觉材料在变，也能感觉到变化发生在自己手上。')}</p>
          <p>${say('After my MA in Textiles at the Royal College of Art in London, I joined the School of Fashion and Textiles at The Hong Kong Polytechnic University, where I am a PhD student.','在伦敦的英国皇家艺术学院完成纺织品设计硕士学业后，我来到香港理工大学时装及纺织学院攻读博士学位。')}</p>
          <a href="#research" class="small-link">${emphasis(say('Research and publications','研究与论文'))} ${arrow()}</a>
        </div>
      </section>
      <section id="education"><h2 data-reveal>${say('Education','教育经历')}</h2>
        <ol class="schools">${schools.map(education).join('')}</ol>
      </section>
      <section id="practice"><h2 data-reveal>${say('Creative practice','创作历程')}</h2>
        <ol class="practice-list">${practice.map(experience).join('')}</ol>
      </section>
      <section id="exhibitions"><h2 data-reveal>${say('Exhibitions','展览')}</h2>
        <ol class="show-list">${exhibitions.map(showRow).join('')}</ol>
      </section>
    </div>`;
  }

  function galleryPhoto(id, work, loadNow=false, extra='') {
    const photoIndex = work.photos.indexOf(id);
    return `<button type="button" class="image-open ${extra}" data-zoom="${id}" aria-label="${say('Enlarge','查看大图')} · ${label(work)} · ${photoIndex+1}">${photo(id,loadNow)}</button>`;
  }
  let openEntry=2;
  const placeMarker = () => `<svg class="place-marker" aria-hidden="true" viewBox="0 0 98 18" style="top:${diary[openEntry][1]}%">
    <path d="M1 12C13 13 32 9 27 4c-4-4-12 6 1 7 11 1 24-4 43-2L92 9" />
    <circle cx="92" cy="9" r="3.2" fill="currentColor"/>
  </svg>`;
  function diaryReader(w) {
    return `<figcaption class="work-caption diary-reader">
      <div>
        <h2>${label(w)}${zh?`<small lang="en">${w.title}</small>`:''}</h2>
        <p class="work-where">${say('Selected entries · June and July 2025','手写日记摘录 · 2025 年 6 月至 7 月')}</p>
      </div>
      <div class="dates" role="group" aria-label="${say('Read an entry','选择日记日期')}">
        ${w.entries.map(([date], i)=>{
          const [m,d]=date.split('.').map(Number);
          const title=say(`${d} ${m===6?'June':'July'}`,`${m} 月 ${d} 日`);
          return `<button type="button" data-entry="${i}" aria-label="${title}" aria-pressed="${i===openEntry}"><time datetime="2025-${date.replace('.','-')}">${date}</time></button>`;
        }).join('')}
      </div>
      <div class="excerpts" aria-live="polite" aria-atomic="true">
        ${w.entries.map((entry,i)=>`<blockquote aria-hidden="${i!==openEntry}">“${esc(tr(entry[2]))}”</blockquote>`).join('')}
      </div>
    </figcaption>`;
  }
  function turnEntry(n, focus=false) {
    openEntry=(n+diary.length)%diary.length;
    const buttons=all('[data-entry]');
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===openEntry)));
    all('.excerpts blockquote').forEach((el,i)=>el.setAttribute('aria-hidden',String(i!==openEntry)));
    $('.place-marker').style.top=diary[openEntry][1]+'%';
    if (focus) buttons[openEntry].focus({preventScroll:true});
  }
  function legend(w) {
    if (w.entries) return diaryReader(w);
    const material = [w.medium,w.technique].filter(Boolean).map(tr);
    return `<figcaption class="work-caption">
      <div><h2>${label(w)}${zh?`<small lang="en">${w.title}</small>`:''}</h2>
        <p class="work-where">${material.join(' · ')}${w.size?`<br><span>${w.size} cm</span>`:''}</p>
      </div>
      ${w.note?(w.date?
        `<blockquote>${tr(w.note)}<cite>${tr(w.date)}</cite></blockquote>`:`<p class="work-note">${tr(w.note)}</p>`):''}
    </figcaption>`;
  }
  function collection(p) {
    const photoEssay=p.slug==='romantic-dimension';
    return `<div class="pieces ${p.slug}">${p.works.map((w,i)=>{
      const n = w.photos.length;
      const trigger = (id,j) => galleryPhoto(id,w,i===0 || (i===1 && photoEssay), 'view-'+j);
      return `<figure class="plate group-${n} ${i%2?'even':'odd'}" id="piece-${workId(w)}" tabindex="-1" data-reveal>
        <div class="print-group">${w.photos.map(trigger).join('')}${w.entries?placeMarker():''}</div>
        ${legend(w)}
      </figure>`;
    }).join('')}</div>`;
  }
  function piecesMenu(p) {
    return `<details class="contents">
      <summary>${say(p.works.length+' works in this series','系列作品 · '+p.works.length+' 件')}<span aria-hidden="true"></span></summary>
      <ol>${p.works.map((work,i)=>`<li><a href="#${p.slug}/${workId(work)}">
        <small>${count(i+1)}</small> ${label(work)}</a></li>`).join('')}</ol>
    </details>`;
  }
  function workPage(p) {
    const next = projects[(projects.indexOf(p)+1)%projects.length];
    const paper = publications.find(x=>x.project===p.slug);
    return `<article class="bound page work-page">
        ${trail('portfolio',say('Portfolio','全部作品'))}
        <div class="work-intro">
          <header><h1>${projectName(p)}</h1>
            <p class="facts">${p.year} <span>·</span> ${tr(p.type)}<br>${tr(p.materials)}</p>${piecesMenu(p)}
          </header>
          <div class="statement">${p.intro.map(pair=>`<p>${tr(pair)}</p>`).join('')}</div>
        </div>
        ${collection(p)}
        ${paper?`<aside class="related" data-reveal><h2>${say('Related research','相关研究')}</h2>
          <a href="#research/${p.slug}"><span>${esc(say(paper.title,paper.titleZh))}</span> ${arrow()}</a>
          <p class="meta">${paper.venue} · ${tr(paper.status)}</p>
        </aside>`:''}
        <a class="next-work" href="#${next.slug}" data-reveal>
          <div><p class="meta">${say('Next series','下一个系列')}</p><h2>${label(next)} ${arrow()}</h2></div>
          <div class="next-art">${photo(next.cover,false,true)}</div>
        </a>
      </article>`;
  }
  // A continuous strip. There is only one copy of each link in the document.
  // Position is measured in slides so resizing never changes the chosen work.
  function mountGallery(root, signal) {
    const rail = $('.rail',root), slides = all('.slide',rail);
    const caption = $('.rail-caption',root), n = slides.length;
    const mod = x => ((x%n)+n)%n;
    let pos = railSlide, goal = pos, step = 1, frame = 0, prev = 0;
    let shown = -1, drag = null, suppress = false, wheel = 0;
    const update = () => {
      const currentIndex = mod(Math.round(pos));
      slides.forEach((a,i)=>{
        const x = mod(i-pos+n/2)-n/2;
        a.style.transform = `translate3d(${(x*step).toFixed(3)}px,0,0)`;
        a.tabIndex = currentIndex===i ? 0 : -1;
        a.toggleAttribute('data-current',currentIndex===i);
      });
      if (shown!==currentIndex) {
        shown = railSlide = currentIndex;
        const p = projects[shown];
        caption.innerHTML = `<a href="#${p.slug}">${label(p)}<small>${p.year}</small></a>`;
      }
    };
    const measure = () => {
      step = slides[0].getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap);
      if (step < 1 || !Number.isFinite(step)) step=1;
      update();
    };
    const run = now => {
      const dt = prev ? Math.min(42,now-prev) : 16;
      prev = now;
      pos += (goal-pos)*(1-Math.exp(-dt/105));
      if (Math.abs(goal-pos)<.0008 || reduced.matches) {
        pos=goal=mod(goal);
        frame=0; prev=0;
      } else frame = requestAnimationFrame(run);
      update();
    };
    function snap(to) {
      goal = Math.round(to);
      if (!frame) frame = requestAnimationFrame(run);
    }
    const size = new ResizeObserver(measure);
    size.observe(rail);
    measure();
    all('[data-dir]',root).forEach(button => button.addEventListener('click',()=>snap(goal+Number(button.dataset.dir)),{signal}));
    rail.addEventListener('keydown', e=>{
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
      e.preventDefault();
      rail.focus({preventScroll:true});
      if (e.key==='Home') snap(0);
      else if (e.key==='End') snap(n-1);
      else snap(goal + (e.key==='ArrowRight' ? 1 : -1));
    },{signal});
    rail.addEventListener('pointerdown', e=>{
      if (!e.isPrimary || e.button!==0) return;
      suppress = false;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,last:e.clientX,time:e.timeStamp,speed:0,origin:pos,moved:false};
    },{signal});
    rail.addEventListener('pointermove', e=>{
      if (!drag || drag.id!==e.pointerId) return;
      const delta=e.clientX-drag.x;
      if (!drag.moved) {
        if (Math.abs(delta)<6 || Math.abs(delta)<Math.abs(e.clientY-drag.y)) return;
        drag.moved = true;
        rail.setPointerCapture(e.pointerId);
        rail.classList.add('dragged');
        cancelAnimationFrame(frame); frame=0; prev=0;
      }
      const dt=Math.max(1,e.timeStamp-drag.time);
      drag.speed=.45*drag.speed+.55*(e.clientX-drag.last)/dt;
      drag.time=e.timeStamp;drag.last=e.clientX;
      pos = drag.origin - delta/step;
      update();
    },{signal});
    function end(e) {
      if (!drag || drag.id!==e.pointerId) return;
      if (drag.moved) {
        rail.classList.remove('dragged');
        if (rail.contains(document.activeElement)) rail.focus({preventScroll:true});
        suppress=true;
        const flick=(e.timeStamp-drag.time<100 && e.type==='pointerup') ? drag.speed : 0;
        const displacement=pos-drag.origin;
        let to=pos-Math.max(-.72, Math.min(.72,flick*210/step));
        if (Math.abs(displacement)>.15 && Math.abs(displacement)<.5 && Math.abs(flick)<.35) {
          to=Math.round(drag.origin)+Math.sign(displacement);
        }
        snap(to);
      }
      drag=null;
    }
    ['pointerup','pointercancel','lostpointercapture'].forEach(type=>rail.addEventListener(type,end,{signal}));
    rail.addEventListener('click',e=>{
      if (suppress && e.detail) {
        e.preventDefault();
        e.stopPropagation();
        suppress=false;
      }
    },{signal,capture:true});
    rail.addEventListener('wheel', e=>{
      if (e.ctrlKey || drag || Math.abs(e.deltaX)<=Math.abs(e.deltaY)) return;
      e.preventDefault();
      cancelAnimationFrame(frame); frame=0; prev=0;
      pos+=e.deltaX*(e.deltaMode===1?17:1)/step;
      update();
      clearTimeout(wheel);
      wheel=setTimeout(()=>snap(pos),110);
    },{signal,passive:false});
    signal.addEventListener('abort',()=>{
      cancelAnimationFrame(frame);
      clearTimeout(wheel);
      size.disconnect();
    },{once:true});
  }

  function showPhoto(id, opener) {
    const project = index.get(current);
    if (!project) return;
    const set = project.works.flatMap(work=>work.photos.map(id=>({id,work})));
    let item = set.findIndex(x=>x.id===id);
    if (item<0) return;
    const handlers = new AbortController();
    const {signal} = handlers;
    let pointer = null, scale = 1, panX = 0, panY = 0;
    dialog.innerHTML = `<div class="viewer-toolbar">
      <span id="viewer-label">${label(project)}</span>
      <span class="counter"></span>
      <button class="magnify" aria-label="${say('Zoom in','放大图片')}">
        <svg viewBox="0 0 26 26"><circle cx="11" cy="11" r="7.5"/><path d="m16.5 16.5 6 6M7 11h8"/><path class="v" d="M11 7v8"/></svg>
      </button>
      <button class="close" aria-label="${say('Close image','关闭大图')}" autofocus><svg viewBox="0 0 26 26"><path d="M4 4 22 22M4 22 22 4"/></svg></button>
    </div>
    <div class="viewer-body">
      <button class="previous" aria-label="${say('Previous image','上一张')}">${arrow('reverse')}</button>
      <div class="viewstage"></div>
      <button class="next" aria-label="${say('Next image','下一张')}">${arrow()}</button>
    </div>
    <div class="viewer-text" aria-live="polite"></div>`;
    const stage = $('.viewstage',dialog);
    function applyZoom() {
      const img = $('img',stage);
      if (!img) return;
      const limitX = Math.max(0, (img.offsetWidth*scale-stage.clientWidth)/2);
      const limitY = Math.max(0, (img.offsetHeight*scale-stage.clientHeight)/2);
      panX = Math.min(limitX, Math.max(-limitX,panX));
      panY = Math.min(limitY, Math.max(-limitY,panY));
      img.style.transform = `translate3d(${panX}px,${panY}px,0) scale(${scale})`;
      stage.classList.toggle('zoomed',scale>1);
      $('.magnify',dialog).classList.toggle('minus',scale>1);
      $('.magnify',dialog).setAttribute('aria-label', scale>1 ? say('Zoom out','缩小图片') : say('Zoom in','放大图片'));
    }
    function zoom(x=0,y=0) {
      scale=scale===1?2.3:1;
      panX=x*(1-scale); panY=y*(1-scale);
      applyZoom();
    }
    function step(by) {
      item = (item+by+set.length)%set.length;
      const {id,work:w}=set[item];
      scale=1; panX=0;panY=0;
      stage.innerHTML=photo(id,true);
      $('.counter',dialog).textContent=`${count(item+1)} / ${count(set.length)}`;
      $('.viewer-text',dialog).innerHTML=`<span>${label(w)}${zh?` <i lang="en">${w.title}</i>`:''}, ${project.year}</span>
        <span>${tr(w.medium)}${w.size?' · '+w.size+' cm':''}</span>`;
      applyZoom();
    }
    function close() {
      handlers.abort();
      if (dialog.open) dialog.close();
      dialog.replaceChildren();
      document.documentElement.classList.remove('viewing');
      if (opener?.isConnected) opener.focus({preventScroll:true});
      releaseViewer = null;
    }
    releaseViewer = close;
    $('.close',dialog).addEventListener('click',close,{signal});
    $('.previous',dialog).addEventListener('click',()=>step(-1),{signal});
    $('.next',dialog).addEventListener('click',()=>step(1),{signal});
    $('.magnify',dialog).addEventListener('click',()=>zoom(),{signal});
    dialog.addEventListener('cancel',e=>{e.preventDefault(); close();},{signal});
    dialog.addEventListener('keydown',e=>{
      if (['ArrowLeft','ArrowRight','+','=','-'].includes(e.key)) {
        e.preventDefault();
        if (e.key==='ArrowLeft') step(-1);
        else if (e.key==='ArrowRight') step(1);
        else if ((e.key==='-' && scale>1) || (e.key!=='-' && scale===1)) zoom();
      }
    },{signal});
    stage.addEventListener('pointerdown',e=>{
      if (e.button!==0 || !e.isPrimary) return;
      pointer = {id:e.pointerId,x:e.clientX,y:e.clientY,ox:panX,oy:panY,onArt:e.target.matches('img')};
      stage.setPointerCapture(e.pointerId);
      stage.classList.add('grabbing');
    },{signal});
    stage.addEventListener('pointermove',e=>{
      if (e.pointerId!==pointer?.id || scale===1) return;
      panX=pointer.ox+e.clientX-pointer.x;
      panY=pointer.oy+e.clientY-pointer.y;
      applyZoom();
    },{signal});
    stage.addEventListener('pointerup',e=>{
      if (e.pointerId!==pointer?.id) return;
      const x=e.clientX-pointer.x, y=e.clientY-pointer.y;
      stage.classList.remove('grabbing');
      if (Math.abs(x)>46 && Math.abs(x)>Math.abs(y) && scale===1) step(x<0?1:-1);
      else if (Math.abs(y)>88 && Math.abs(x)<32 && scale===1) close();
      else if (Math.hypot(x,y)<7) {
        if (pointer.onArt || scale>1) {
          const box=stage.getBoundingClientRect();
          zoom(e.clientX-box.x-box.width/2,e.clientY-box.y-box.height/2);
        } else close();
      }
      pointer=null;
    },{signal});
    stage.addEventListener('pointercancel',()=>{
      stage.classList.remove('grabbing');pointer=null;
    },{signal});
    window.addEventListener('resize',applyZoom,{signal});
    document.documentElement.classList.add('viewing');
    dialog.showModal();
    step(0);
  }
  function reveal(signal) {
    if (reduced.matches || !('IntersectionObserver' in window)) return;
    const watch = new IntersectionObserver(items=>{
      items.forEach(item=>{
        if (!item.isIntersecting) return;
        item.target.classList.remove('waiting');
        watch.unobserve(item.target);
      });
    },{rootMargin:'0px 0px 3% 0px'});
    for (const el of all('[data-reveal]')) {
      if (el.getBoundingClientRect().top < innerHeight*.95) continue;
      el.classList.add('waiting');
      watch.observe(el);
    }
    signal.addEventListener('abort',()=>watch.disconnect(),{once:true});
  }
  async function copyWhat(kind, target) {
    const paper = publications[0];
    const value = kind==='email' ? contactAddress :
      `Yao, D. (2026). ${paper.title}. TEXTILE, 24(4), 998–1008. https://doi.org/${paper.doi}`;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const field = document.createElement('textarea');
      field.className='copy-source';
      field.readOnly=true;
      field.value=value;
      document.body.append(field);
      field.select();
      let done=false;
      try { done=document.execCommand('copy'); } catch {}
      field.remove();target.focus({preventScroll:true});
      if (!done) {
        window.prompt(say('Select and copy the text below','请选中下方文字复制'),value);
        return;
      }
    }
    status(kind==='email'?say('Email address copied','邮箱已复制'):say('Citation copied','引用已复制'));
  }
  const pages = {home:homePage,portfolio:workGrid,research:researchPage,about:biography};
  function render(route) {
    releaseViewer?.();
    page?.abort();
    page = new AbortController();
    const {signal} = page;
    const [base] = route.split('/');
    current = index.has(base) || Object.hasOwn(pages,base) ? base : 'home';
    document.documentElement.lang=zh?'zh-CN':'en';
    document.body.dataset.page=current;
    mast.classList.remove('open');
    topbar();
    contact();
    main.innerHTML=index.has(current)?workPage(index.get(current)):pages[current]();
    if (current==='home') {
      document.title=zh?'姚迪 Di Yao · 纤维艺术与研究':homeTitle;
      mountAtelier($('.scene'),signal,[say('Pause stitching','暂停缝纫动画'),say('Play stitching','播放缝纫动画')]);
      mountGallery($('.gallery'),signal);
    } else {
      const name=index.has(current)?label(index.get(current)):current==='about'?say('About','关于我'):$('h1',main).innerText;
      document.title=`${name} — ${say('Di Yao','姚迪')}`;
    }
  }
  // Use layout coordinates so that reveal and page entrance transitions
  // never shift the final position of a catalogue or research link.
  function layoutTop(el) {
    let y = 0;
    for (let node=el; node; node=node.offsetParent) y+=node.offsetTop;
    return y;
  }
  function scrollToAnchor(to,smooth=true) {
    const el=to==='contact'?footer:to==='selected'?$('#selected'):to==='main'?main:
      to.startsWith('research/') ? document.getElementById('paper-'+to.split('/')[1]) :
      to.includes('/') ? document.getElementById('piece-'+to.split('/')[1]) : null;
    const move = smooth&&!reduced.matches ? 'smooth' : 'instant';
    const gap = to==='selected' ? 0 : to==='contact' ? 0 : 14;
    const destination = el ? layoutTop(el) - mast.offsetHeight - gap : 0;
    const focus = el?.matches('.plate, .paper') ? el : el?.querySelector('h2[tabindex]') || main;
    focus.focus({preventScroll:true});
    window.scrollTo({top:Math.max(0,destination),left:0,behavior:move});
  }
  const routeNow = () => location.hash.slice(1) || 'home';
  function remember() {
    try {history.replaceState({scroll:scrollY,base:current,slide:railSlide,opened:!!$('.contents[open]')},'');} catch {}
  }
  function navigate(route, restore=null) {
    toggleMenu(false);
    const anchor=['selected','contact','main'].includes(route);
    const dest = anchor ? (route==='contact' && restore?.base ? restore.base : route==='selected'?'home':current||'home') : route.split('/')[0];
    const changed = dest!==current;
    if (changed) {
      if (restore?.slide!=null) railSlide=restore.slide;
      render(dest);
      if (!reduced.matches && !restore) {
        main.animate([{opacity:.32,transform:'translateY(7px)'},{opacity:1,transform:'none'}],
          {duration:420,easing:'cubic-bezier(.22,.7,.25,1)'});
      }
    }
    if (restore?.scroll!=null) {
      if ($('.contents')) $('.contents').open=!!restore.opened;
      main.focus({preventScroll:true});
      window.scrollTo({top:restore.scroll,behavior:'instant'});
    } else scrollToAnchor(route,!changed);
    if (changed) reveal(page.signal);
    updateHeader();
  }
  function visit(to) {
    if (to!==routeNow()) {
      remember();
      try { history.pushState({base:current},'','#'+to); }
      catch {location.hash=to;return;}
    }
    navigate(to);
  }
  function translate() {
    // Keep the part being read at the same height as the text reflows.
    const fragments = 'main > section, .page > section, .work-intro, .plate, .paper, .school, .show-row, .project, footer';
    const old = all(fragments);
    const active = old.findLastIndex(el=>el.getBoundingClientRect().top<=mast.offsetHeight+55);
    const delta=old[active]?.getBoundingClientRect().top;
    const original=scrollY;
    const expanded=!!$('.contents[open]');
    zh=!zh;
    try {sessionStorage.setItem('di-language',zh?'zh':'en');} catch {}
    render(current);
    if (expanded && $('.contents')) $('.contents').open=true;
    const height=all(fragments)[active]?.getBoundingClientRect().top;
    const y = original<25 ? 0 : (height!=null ? scrollY+height-delta : original);
    window.scrollTo({top:y,behavior:'instant'});
    $('#language').focus({preventScroll:true});
    reveal(page.signal);
    updateHeader();
  }
  function updateHeader() {
    mast.classList.toggle('scrolled',scrollY>20);
    const bottom = (scrollY+innerHeight>=document.documentElement.scrollHeight-60 && scrollY>100);
    mast.classList.toggle('at-contact',bottom);
    const here = bottom?'contact':index.has(current)?'portfolio':current;
    const active=$('#links [aria-current]');
    if (active?.hash!=='#'+here) {
      active?.removeAttribute('aria-current');
      $('#links a[href="#'+here+'"]')?.setAttribute('aria-current',bottom?'location':'page');
    }
  }
  document.addEventListener('click',e=>{
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button!==0) return;
    const target=e.target.closest('button,a');
    if (!target) {if (menu) toggleMenu(false);return;}
    if (target.id==='toggle-nav') {
      toggleMenu(!menu);
      if (menu && e.detail===0) $('#links a').focus({preventScroll:true});
      return;
    }
    if (menu) toggleMenu(false);
    if (target.id==='language') translate();
    else if (target.hasAttribute('data-top')) scrollToAnchor(current);
    else if (target.hasAttribute('data-entry')) turnEntry(Number(target.dataset.entry));
    else if (target.hasAttribute('data-zoom')) showPhoto(Number(target.dataset.zoom), target);
    else if (target.hasAttribute('data-copy')) copyWhat(target.dataset.copy,target);
    else if (target.getAttribute('href')?.startsWith('#')) {
      e.preventDefault();
      visit(target.hash.slice(1));
    }
  });
  document.addEventListener('keydown',e=>{
    if (e.target.matches?.('[data-entry]') && ['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) {
      e.preventDefault();
      turnEntry(e.key==='Home'?0:e.key==='End'?diary.length-1:openEntry+(e.key==='ArrowRight'?1:-1),true);
    }
    if (menu && e.key==='Escape') {
      toggleMenu(false);
      $('#toggle-nav').focus({preventScroll:true});
    }
  });
  document.addEventListener('focusin',e=>{
    if (menu && !mast.contains(e.target)) toggleMenu(false);
  });
  narrowMenu.addEventListener('change',()=>toggleMenu(false));
  window.addEventListener('scroll',updateHeader,{passive:true});
  window.addEventListener('resize',updateHeader);
  window.addEventListener('popstate',e=>{
    releaseViewer?.();
    navigate(routeNow(),e.state);
  });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  try {zh=sessionStorage.getItem('di-language')==='zh';} catch {}
  const initial=routeNow();
  render(initial==='contact'?history.state?.base||'home':initial);
  if (initial.includes('/') || ['contact','selected'].includes(initial)) {
    scrollToAnchor(initial,false);
    const startY = scrollY;
    document.fonts?.ready.then(()=>{
      if (initial===routeNow() && Math.abs(startY-scrollY)<2 && !dialog.open) {
        scrollToAnchor(initial,false);
      }
    });
  }
  reveal(page.signal);
  updateHeader();
})();
