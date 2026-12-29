/* Di Yao · bilingual portfolio. Everything loads from this folder, including
   the type and photographs. It runs from Finder or a static web server. */
'use strict';
(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const main = $('#main'), mast = $('#site-header'), footer = $('#contact');
  const dialog = $('#viewer');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let railSlide = 0, galleryController;
  const narrowMenu = matchMedia('(max-width: 760px)');
  const index = new Map(projects.map(p => [p.slug, p]));
  const homeTitle = document.title;
  let zh = false, current = '', menu = false;
  let releaseViewer = null, statusTime;
  const say = (en, cn) => zh ? cn : en;
  const tr = value => value[zh ? 1 : 0];
  const count = n => String(n).padStart(2, '0');
  const label = work => zh ? work.zh : work.title;
  const esc = text => String(text).replaceAll('&', '&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const external = 'target="_blank" rel="noopener noreferrer"';
  const upRight = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M5 5h14v14"/></svg>';
  const arrow = (direction = '') => `<svg class="arrow ${direction}" viewBox="0 0 42 20" fill="none" aria-hidden="true"><path d="M1 10h38m-9-9 10 9-10 9"/></svg>`;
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
    const items = [['about',say('About','关于我')],['education',say('Education','教育经历')],['research',say('Publications','论文')],['portfolio',say('Portfolio','作品')],['exhibitions',say('Exhibitions','展览')],['contact',say('Contact','联系')]];
    const selected = index.has(current) ? 'portfolio' : 'about';
    mast.innerHTML = `<div class="mast-inner">
      <a class="signature" aria-label="${say('Di Yao, home','姚迪，返回首页')}" href="#home"><img src="needle.svg" width="70" height="45" alt=""></a>
      <nav id="links" aria-label="${say('Main','主导航')}">
      ${items.map(([name, text])=>`<a href="#${name}" ${selected===name?'aria-current="location"':''}>${text}</a>`).join('')}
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
    return `<section class="intro bound" id="about" aria-labelledby="artist">
      <div class="opening">
        <div class="intro-copy">
          <h1 id="artist">${say('Di Yao','姚迪')}</h1>
          <p class="role">${say('Textile artist and PhD researcher at<br> The Hong Kong Polytechnic University.', '纤维艺术家，现于香港理工大学<br>时装及纺织学院攻读博士学位。')}</p>
          <p class="focus">${say('I study how textiles can support the neck.<br> In silk, I trace the work of my mother’s hands.', '我研究织物怎样托住颈部，<br>也用丝绸记录母亲双手的劳作。')}</p>
          <button type="button" class="more-profile small-link" aria-expanded="false" aria-controls="profile-notes">${say('More about me','更多介绍')}</button>
        </div>
        <figure class="portrait">${photo(6,true)}</figure>
      </div>
      <div class="profile-notes" id="profile-notes" hidden>
        <section id="doctoral">
          <h2 tabindex="-1">${say('Research &amp; practice','研究与创作')}</h2>
          <p>${say('What would make someone want to wear a neck support every morning? At PolyU, I study how soft textiles and 3D-printed structures fit against the skin, how they look when worn and how much support they give.', '怎样的颈托，让人每天早上都愿意戴上？在香港理工大学，我研究柔性织物与 3D 打印结构贴着皮肤时的触感、戴上后的样子，以及它们能提供多少支撑。')}</p>
          <p>${say('At the Royal College of Art, I began with objects people could not bear to throw away. I stitched along the splits in a palm-leaf fan. Later, I repeated a gesture I knew from watching my mother wring out a towel, twisting lengths of silk before dipping them in dye.', '在英国皇家艺术学院，我从那些让人舍不得扔掉的物件开始。我沿着一把旧蒲扇的裂缝缝补。后来，我想起母亲拧毛巾的手势，也照着那样把丝绸绞紧，再浸入染液。')}</p>
        </section>
        <details class="fold" id="practice"><summary>${say('Creative practice','创作历程')}</summary>
          <ol class="practice-list">${practice.map(experience).join('')}</ol>
        </details>
        <button type="button" class="small-link close-profile">${say('Back to introduction','返回简介')} ${arrow('up')}</button>
      </div>
    </section>`;
  }
  function education(s) {
    return `<li class="school">
      <span class="school-emblem" aria-hidden="true">
        <span class="mark-${s.mark.toLowerCase()}"><img src="${s.logo}" alt="" loading="lazy" decoding="async"></span>
      </span>
      <p class="date">${tr(s.dates)}</p>
      <div>
        <h3><a href="${s.url}" ${external}>${tr(s.name)} ${upRight}</a></h3>
        <p>${tr(s.degree)}</p>
        ${s.tutors?`<p class="faculty">${tr(s.tutors)}</p>`:''}
      </div>
    </li>`;
  }
  function experience([range,title,body,works]) {
    return `<li><p class="date">${range}</p><h3>${tr(title)}</h3><p>${tr(body)}</p>
      <div>${works.map(slug=>`<a href="#${slug}">${emphasis(label(index.get(slug)))}</a>`).join('')}</div>
    </li>`;
  }
  function journalCard(pub) {
    const title = esc(say(pub.title,pub.titleZh));
    const doi = pub.doi && 'https://doi.org/'+pub.doi;
    const work = index.get(pub.project);
    const status = doi?say('Published 2026','2026 年发表'):tr(pub.status);
    const destination = pub.pdf || doi || '#'+pub.project;
    const action = pub.pdf?say('Read PDF','阅读 PDF'):doi?say('Read article','阅读论文'):say('View Life Filter','查看《生活滤镜》');
    const reader = pub.pdf ? 'data-read-paper="'+pub.project+'" aria-haspopup="dialog"' : '';
    return `<article class="paper-preview" id="paper-${pub.project}" tabindex="-1">
      <a class="paper-art" href="${destination}" ${reader} ${doi?external:''} tabindex="-1" aria-label="${action}">${photo(pub.image)}</a>
      <div class="paper-copy">
        <p class="meta"><cite lang="en">${pub.venue}</cite> <span>·</span> <span class="paper-status">${status}</span></p>
        <h3>${doi?`<a href="${destination}" ${reader} ${external}>${title.replace('Resist-Dyeing','<span class="together">Resist-Dyeing</span>')}</a>`:title}</h3>
        <div class="paper-links">
          <a class="small-link" href="${destination}" ${reader} ${doi?external:''}>${emphasis(action)} ${doi&&!pub.pdf?upRight:arrow()}</a>
          <button type="button" class="paper-toggle" aria-label="${say('Details for','论文详情 ·')} ${title}" aria-expanded="false" aria-controls="details-${pub.project}">${say('Details','详情')}</button>
        </div>
        <div class="paper-note" id="details-${pub.project}" hidden>
          ${zh?`<p lang="en" class="original-title">${esc(pub.title)}</p>`:''}
          <p class="byline">Di Yao · ${pub.venue} · ${doi?pub.issue:tr(pub.status)}</p>
          <p>${tr(pub.note)}</p>
          ${doi?`<div class="article-links">
            <a class="small-link" href="${doi}" ${external}>${emphasis('DOI '+pub.doi)} ${upRight}</a>
            <button type="button" class="small-link copy-ref" data-copy="citation">${emphasis(say('Copy citation','复制引用'))}</button>
            <a class="small-link" href="#${pub.project}">${emphasis(say('View ','查看作品 · ')+label(work))} ${arrow()}</a>
          </div>`:''}
        </div>
      </div>
    </article>`;
  }
  function showRow([date,name,city]) {
    return `<li class="show-row">
      <time datetime="${date.replace('.','-')}">${date}</time>
      <h3>${tr(name)}</h3>
      <span>${tr(city)}</span>
    </li>`;
  }
  function ribbon() {
    return `<section class="selection" id="portfolio" aria-labelledby="selection-title">
      <h2 id="selection-title" tabindex="-1">${say('Portfolio','作品集')}</h2>
      <div class="gallery" aria-roledescription="${say('carousel','轮播')}" role="region" aria-label="${say('Featured series','作品系列')}">
        <div class="rail" tabindex="0" role="group" aria-label="${say('Use the left and right arrow keys to browse','用左右方向键浏览')}">
          ${projects.map((p,i)=>`<a class="slide" href="#${p.slug}" aria-label="${label(p)}, ${p.year}" draggable="false">
            ${p.covers.map(id=>`<span class="window">${photo(id,location.hash==='#portfolio' && i===railSlide,true)}</span>`).join('')}
            <span class="veil" aria-hidden="true"><span>${label(p)}</span><small>${p.year}</small></span></a>`).join('')}
        </div>
        <div class="rail-tools">
          <button type="button" data-dir="-1" aria-label="${say('Previous series','上一个系列')}">${arrow('reverse')}</button>
          <div class="rail-caption" aria-live="polite" aria-atomic="true"></div>
          <button type="button" data-dir="1" aria-label="${say('Next series','下一个系列')}">${arrow()}</button>
        </div>
        <button type="button" class="ink work-toggle" aria-expanded="false" aria-controls="work-index">${say('View all work','查看全部作品')}</button>
      </div>
      <ol class="bound work-index" id="work-index" hidden>
        ${projects.map(p=>`<li><a href="#${p.slug}"><span>${label(p)}</span><small>${p.year}</small>${arrow()}</a></li>`).join('')}
      </ol>
    </section>`;
  }
  function homePage() {
    return `${intro()}
      <section id="education" class="bound" aria-labelledby="education-title">
        <h2 tabindex="-1" id="education-title">${say('Education','教育经历')}</h2>
        <ol class="schools">${schools.map(education).join('')}</ol>
      </section>
      <section id="research" class="bound" aria-labelledby="research-title">
        <h2 tabindex="-1" id="research-title">${say('Publications','论文')}</h2>
        <div id="publications">${publications.map(journalCard).join('')}</div>
      </section>
      ${ribbon()}
      <section id="exhibitions" class="bound" aria-labelledby="shows-title">
        <h2 tabindex="-1" id="shows-title">${say('Exhibitions','展览')}</h2>
        <ol class="show-list" id="show-list">${exhibitions.map(showRow).join('')}</ol>
      </section>`;
  }

  const workId = work => work.title.toLowerCase().replaceAll('’','').replace(/[^a-z0-9]+/g,'-');
  function galleryPhoto(id, work, loadNow=false, extra='') {
    const photoIndex = work.photos.indexOf(id);
    return `<button type="button" class="image-open ${extra}" data-zoom="${id}" aria-label="${say('Enlarge','查看大图')} · ${label(work)} · ${photoIndex+1}">${photo(id,loadNow)}</button>`;
  }
  // A date on the sheet locates an entry. Repeated dates get separate
  // anchors in manuscript order, e.g. 07.05-2.
  const diaryBase = 'traces/stitching-diary';
  const dates = diary.map(([date])=>date);
  const dateKeys = dates.map((date,i)=>{
    const first=dates.indexOf(date);
    return first===dates.lastIndexOf(date) ? date : date+'-'+(i-first+1);
  });
  let reading = dateKeys.indexOf('06.18');
  const inkPosition = i => (diaryInkY[i]*100/diaryInkHeight).toFixed(3)+'%';

  function dateButton([date], i) {
    const [month,day]=date.split('.').map(Number);
    const sameDay=dateKeys[i].split('-')[1];
    const total=dates.lastIndexOf(date)-dates.indexOf(date)+1;
    const part=sameDay ? say(`, entry ${sameDay} of ${total}`,`，第 ${sameDay} 则，共 ${total} 则`) : '';
    const full=say(`${day} ${month===6?'June':'July'}`,`${month} 月 ${day} 日`)+part;
    return `<button type="button" data-entry="${i}" aria-label="${full}"
      aria-pressed="${reading===i}" tabindex="${reading===i?0:-1}" aria-controls="diary-text">
      <time datetime="2025-${date.replace('.','-')}">${date}${sameDay?`<sup>${sameDay}</sup>`:''}</time>
    </button>`;
  }
  function entryText([date,en,cn,indent=[]],i) {
    const lines=say(en,cn).map((text,j,arr)=>
      `<span${indent.includes(j+1)?' class="refrain"':''}>${j===0?'“':''}${esc(text)}${j===arr.length-1?'”':''}</span>`
    ).join('\n');
    return `<blockquote id="entry-${i+1}" aria-hidden="${i!==reading}">${lines}</blockquote>`;
  }
  function diaryReader(w) {
    const sheetHeight=diaryInkHeight;
    // Tapping a line is an alternative to the larger date buttons.
    // The rest of the sheet remains the original zoom button.
    const ink=diaryInkY.map((y,i)=>{
      const start=y-10, end=(diaryInkY[i+1]??(y+40))-10;
      return `<span data-ink="${i}" style="top:${100*start/sheetHeight}%;height:${100*(end-start)/sheetHeight}%"></span>`;
    }).join('');
    const direction = step => `<button type="button" class="turn-date" data-turn="${step}" aria-label="${step<0?say('Previous entry','上一则'):say('Next entry','下一则')}">
       <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
    </button>`;
    return `<section class="plate diary" tabindex="-1" id="piece-stitching-diary" aria-labelledby="diary-title">
      <div class="diary-sheet">
        ${galleryPhoto(w.photos[0],w,location.hash.includes('stitching-diary'))}
        <div class="ink-targets" aria-hidden="true">${ink}</div>
        <svg class="place-marker" aria-hidden="true" viewBox="0 0 98 18" style="top:${inkPosition(reading)}">
          <path d="M1 12C13 13 32 9 27 4c-4-4-12 6 1 7 11 1 24-4 43-2L92 9"/>
          <circle cx="92" cy="9" r="3.2" fill="currentColor"/>
        </svg>
      </div>
      <div class="diary-reader">
        <h2 id="diary-title">${label(w)}${zh?`<small lang="en">${w.title}</small>`:''}</h2>
        <div class="diary-meta">
          <p>${say('12 June – 5 July 2025','2025 年 6 月 12 日至 7 月 5 日')}</p>
          <button type="button" class="dates-toggle" aria-expanded="false" aria-controls="diary-dates">${say('All dates','全部日期')}</button>
        </div>
        <div class="date-strip">
          ${direction(-1)}
          <div class="dates" id="diary-dates" role="group" aria-label="${say('Choose a diary entry','选择日记日期')}">
            ${w.entries.map(dateButton).join('')}
          </div>
          ${direction(1)}
        </div>
        <div class="excerpts" id="diary-text" aria-live="polite" aria-atomic="true">
          ${w.entries.map(entryText).join('')}
        </div>
      </div>
    </section>`;
  }
  function bindDiary() {
    const row=$('#diary-dates');
    if (!row) return;
    revealDate();
    // Keep an explicit selection until a swipe takes it out of view.
    // Once the strip stops, follow the middle visible date, not every
    // date passed during the gesture.
    function settle() {
      if (!row.isConnected || row.scrollWidth<=row.clientWidth) return;
      const active=row.children[reading];
      const x=active.offsetLeft+active.offsetWidth/2-row.scrollLeft;
      if (x>=0 && x<=row.clientWidth) return;
      const mid=row.scrollLeft+row.clientWidth/2;
      const i=Array.from(row.children).findIndex(b=>b.offsetLeft+b.offsetWidth>mid);
      if (i>=0) selectEntry(i,{focus:row.contains(document.activeElement)});
    }
    if ('onscrollend' in row) row.addEventListener('scrollend',settle);
    else {
      let timer;
      row.addEventListener('scroll',()=>{
        clearTimeout(timer);
        timer=setTimeout(settle,160);
      },{passive:true});
    }
  }
  function revealDate() {
    const row=$('#diary-dates');
    if (!row || row.scrollWidth<=row.clientWidth) return;
    const selected=row.children[reading];
    const x=selected.offsetLeft, width=selected.offsetWidth;
    // Scroll this strip only. The photograph should stay still.
    if (x<row.scrollLeft-1 || x+width>row.scrollLeft+row.clientWidth+1) {
      row.scrollLeft=x-(row.clientWidth-width)/2;
    }
  }
  function selectEntry(i,{focus=false,link=true}={}) {
    const row=$('#diary-dates');
    if (!row) return;
    reading=(i+diary.length)%diary.length;
    Array.from(row.children).forEach((btn,k)=>{
      btn.setAttribute('aria-pressed',String(k===reading));
      btn.tabIndex=k===reading?0:-1;
    });
    all('#diary-text blockquote').forEach((note,k)=>note.setAttribute('aria-hidden',String(k!==reading)));
    $('.place-marker').style.top=inkPosition(reading);
    if (focus) row.children[reading].focus({preventScroll:true});
    revealDate();
    // Refreshes and shared links reopen this exact entry without adding
    // a browser history step for every line of the diary.
    if (link) {
      try {history.replaceState(history.state,'','#'+diaryBase+'/'+dateKeys[reading]);} catch {}
    }
  }
  function datedRoute(route) {
    const [base,part,key]=route.split('/');
    if (base+'/'+part!==diaryBase || !key) return -1;
    const date=({june:'06.12',july:'07.01','07.05':'07.05-1'})[key]||key;
    return dateKeys.indexOf(date);
  }
  function dateKeydown(event) {
    const key=event.key;
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const expanded=$('.dates-toggle').getAttribute('aria-expanded')==='true';
    const row=$('#diary-dates');
    const columns=expanded ? Math.round(row.clientWidth/row.firstElementChild.offsetWidth) : 0;
    const destinations={ArrowLeft:reading-1, ArrowRight:reading+1, Home:0, End:diary.length-1};
    if (expanded) {
      destinations.ArrowUp=reading-columns;
      destinations.ArrowDown=reading+columns;
    }
    if (Number.isInteger(destinations[key])) {
      event.preventDefault();
      selectEntry(destinations[key],{focus:true});
    } else if (expanded && key==='Escape') {
      event.preventDefault();
      panel($('.dates-toggle'),false);
      row.children[reading].focus({preventScroll:true});
    }
  }

  function filmPlate(w) {
    const {poster,duration,description}=w.film;
    return `<figure class="plate film" id="piece-${workId(w)}" tabindex="-1">
      <div class="film-stage">
        <video playsinline preload="none" width="1920" height="1080" poster="${poster}"
          aria-label="${say('Traces, 2025','痕迹，2025 年')}" aria-describedby="film-description"></video>
        <button class="film-play" type="button" aria-label="${say('Play film','播放影像')}" aria-describedby="film-description">
          <svg aria-hidden="true" viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M22 18l13 8-13 8z"/></svg>
        </button>
      </div>
      <span id="film-description" hidden>${tr(description)}</span>
      <figcaption class="plate-key">
        <span>${label(w)}</span>
        <a class="film-link" hidden ${external}>${say('Open video','打开视频')}</a>
        <time datetime="PT1M52S">${duration}</time>
      </figcaption>
    </figure>`;
  }

  // Fetch the movie only on a deliberate play. Keep native controls for
  // seeking, fullscreen and keyboard operation, including on iOS.
  function bindFilm(existing,resume) {
    const frame=$('.film',main);
    if (!frame) return;
    const play=$('.film-play',frame);
    const link=$('.film-link',frame);
    let video=$('video',frame);
    if (existing?.hasAttribute('src')) {
      // Retain the playhead and the user's volume on a language change.
      existing.setAttribute('aria-label',video.getAttribute('aria-label'));
      video.replaceWith(existing);
      video=existing;
      play.hidden=true;
    }
    const showLink=()=>{
      link.href=video.src;
      link.hidden=false;
    };
    video.onerror=showLink;
    if (video.error) showLink();
    // Only resume a film the visitor was already watching before switching languages.
    if (resume) video.play()?.catch(()=>{});
    if (play.hidden) return;
    play.addEventListener('click',()=>{
      play.hidden=true;
      video.controls=true;
      video.src=index.get(current).works.find(w=>w.film).film.src;
      video.focus({preventScroll:true});
      video.play()?.catch(err=>{
        if (err.name!=='AbortError' && err.name!=='NotAllowedError') showLink();
      });
    },{once:true});
  }


  function collection(p) {
    return `<div class="pieces ${p.slug}">${p.works.map((w,i)=>{
      if (w.entries) return diaryReader(w);
      if (w.film) return filmPlate(w);
      if (w.panorama) return `<figure class="plate panorama" id="piece-${workId(w)}" tabindex="-1">
        ${galleryPhoto(w.photos[0],w,routeNow().endsWith('/'+workId(w)))}
        <figcaption class="plate-key"><span>${label(w)}</span><span>${label(p)}, ${p.year}</span></figcaption>
      </figure>`;
      const lead = i===0 || routeNow().split('/')[1]===workId(w);
      const layout = w.photos.length === 4 ? 'quartet'
        : w.photos.length > 2 ? 'trio' : w.photos.length === 2 ? 'pair' : 'single';
      const prints = w.photos.map((id,j)=>galleryPhoto(id,w,lead && j===0,'view-'+j));
      const views = layout==='trio'
        ? `${prints[0]}<div class="other-views">${prints.slice(1).join('')}</div>`
        : `<div class="print-group">${prints.join('')}</div>`;
      const title = p.works.length>1 ? `<h2>${label(w)}${zh?`<small lang="en">${w.title}</small>`:''}</h2>` : '';
      const caption = [w.medium,w.technique].filter(Boolean).map(tr).join(' · ');
      return `<figure class="plate ${layout}" id="piece-${workId(w)}" tabindex="-1">
        ${views}
        <figcaption class="work-caption">
          ${title}<p class="work-where">${caption}${w.size?` <span>· ${w.size} cm</span>`:''}</p>
        </figcaption>
      </figure>`;
    }).join('')}</div>`;
  }
  function workPage(p) {
    const next = projects[(projects.indexOf(p)+1)%projects.length];
    const paper = publications.find(x=>x.project===p.slug);
    return `<article class="bound page work-page">
        ${trail('portfolio',say('Portfolio','作品集'))}
        <div class="work-intro">
          <header><h1>${projectName(p)}</h1>
            <p class="facts">${p.year} <span>·</span> ${tr(p.type)}</p>
          </header>
          <div class="statement">
            <p>${tr(p.lead)}</p>
            <div class="project-actions">
              <details id="project-note" class="fold">
                <summary>${say('Read more','阅读全文')}</summary>
                <p>${tr(p.note)}</p>
                <p class="project-medium">${tr(p.materials)}</p>
                ${paper?`<a class="small-link" href="#research/${p.slug}">${emphasis(say('Related research','相关研究')+' · '+paper.venue)} ${arrow()}</a>`:''}
              </details>
              ${p.slug==='traces'?`<a href="#traces/stitching-diary" class="small-link">${emphasis(say('Stitching Diary','缝纫日记'))} ${arrow()}</a>
              <a href="#traces/film" class="small-link">${emphasis(say('Film','影像'))} ${arrow()}</a>`:''}
            </div>
          </div>
        </div>
        ${collection(p)}
        <nav class="series-end" aria-label="${say('Browse projects','浏览作品')}">
          ${trail('portfolio',say('Portfolio','作品集'))}
          <a class="next-work" href="#${next.slug}">
            <span class="meta">${say('Next series','下一个系列')}</span>
            <span class="next-title">${label(next)} ${arrow()}</span>
          </a>
        </nav>
      </article>`;
  }

  function mountGallery(root, signal) {
    const rail = $('.rail',root), slides = all('.slide',rail);
    const caption = $('.rail-caption',root), n = slides.length;
    const mod = x => ((x%n)+n)%n;
    let pos = railSlide, goal = pos, step = 1, frame = 0, prev = 0;
    let shown = -1, drag = null, suppress = false, wheel = 0, wheelStart = pos;
    let onDeck = false;
    const warmSlides = () => {
      // Warm the next pair of covers without loading the entire archive on entry.
      all('.slide:not([data-side="off"]) img[loading="lazy"]',rail).forEach(img=>img.loading='eager');
    };
    const nearby = new IntersectionObserver(([entry])=>{
      onDeck=entry.isIntersecting;
      if(onDeck) warmSlides();
    },{rootMargin:'75% 0px'});
    nearby.observe(root);
    const update = () => {
      const currentIndex = mod(Math.round(pos));
      const changed = shown!==currentIndex;
      slides.forEach((a,i)=>{
        const x = mod(i-pos+n/2)-n/2;
        a.style.transform = `translate3d(${(x*step).toFixed(3)}px,0,0)`;
        // At the edges show a single detail. Reveal its partner continuously as it slides to centre.
        if (projects[i].covers.length===2) {
          a.style.setProperty('--shift',Math.max(-1,Math.min(1,x)).toFixed(4));
        }
        if (!changed) return;
        a.tabIndex = currentIndex===i ? 0 : -1;
        const side = i===currentIndex ? 'center' : i===mod(currentIndex-1) ? 'left' : i===mod(currentIndex+1) ? 'right' : 'off';
        if (a.dataset.side!==side) a.dataset.side=side;
      });
      if (shown!==currentIndex) {
        if (onDeck) warmSlides();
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
      clearTimeout(wheel);
      goal = Math.round(to);
      wheel=0;
      if (!frame) frame = requestAnimationFrame(run);
    }
    const size = new ResizeObserver(measure);
    size.observe(rail);
    measure();
    all('[data-dir]',root).forEach(button => button.addEventListener('click',()=>snap(goal+Number(button.dataset.dir)),{signal}));
    root.addEventListener('keydown', e=>{
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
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
        clearTimeout(wheel);wheel=0;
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
        // On wide screens a short, deliberate swipe can end shy of the midpoint.
        const shortSwipe=Math.abs(displacement)>.15 && Math.abs(displacement)<.5;
        const continuing=flick*displacement<0 && Math.round(to)===Math.round(drag.origin);
        if (shortSwipe && (Math.abs(flick)<.35 || continuing)) {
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
      if (!wheel) wheelStart=Math.round(pos);
      const unit = e.deltaMode===1 ? 17 : e.deltaMode===2 ? step : 1;
      pos+=e.deltaX*unit/step;
      goal=pos;
      update();
      clearTimeout(wheel);
      wheel=setTimeout(()=>{
        const distance=pos-wheelStart;
        const shortStep=Math.abs(distance)>.18 && Math.abs(distance)<.5;
        snap(shortStep ? wheelStart+Math.sign(distance) : pos);
      },145);
    },{signal,passive:false});
    signal.addEventListener('abort',()=>{
      cancelAnimationFrame(frame);
      clearTimeout(wheel);
      size.disconnect();
      nearby.disconnect();
    },{once:true});
  }

  function showPhoto(id, opener) {
    const project = index.get(current);
    if (!project) return;
    const set = project.works.flatMap(work=>work.photos.map(id=>({id,work})));
    let item = set.findIndex(x=>x.id===id);
    if (item<0) return;
    $('.film video',main)?.pause();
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
      stage.dataset.view=id;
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
  // About, education, publications, portfolio and exhibitions share a page.
  // Existing shared links also lead to their original sections.
  const routeNow = () => location.hash.slice(1) || 'home';
  const pageFor = (to,restore) => {
    const [base] = to.split('/');
    const name = ['main','contact'].includes(base) ? restore?.base||current : base;
    return index.has(name) ? name : 'home';
  };
  function render(base) {
    releaseViewer?.();
    galleryController?.abort();
    galleryController=null;
    const movie=$('.film video',main);
    const resume=base===current && movie && !movie.paused && !movie.ended;
    if (base!==current) movie?.pause();
    current = base;
    document.documentElement.lang=zh?'zh-CN':'en';
    document.body.dataset.page=current;
    mast.classList.remove('open');
    topbar();
    contact();
    main.innerHTML=index.has(current)?workPage(index.get(current)):homePage();
    if (current==='traces') { bindDiary(); bindFilm(movie,resume); }
    if (current==='home') {
      galleryController=new AbortController();
      mountGallery($('.gallery'),galleryController.signal);
      document.title=zh?'姚迪 Di Yao · 纤维艺术与研究':homeTitle;
    } else {
      document.title=`${label(index.get(current))} — ${say('Di Yao','姚迪')}`;
    }
  }
  function panel(button,open) {
    if(!button) return;
    button.setAttribute('aria-expanded',String(open));
    const el = document.getElementById(button.getAttribute('aria-controls'));
    if(el.id==='diary-dates') {
      el.closest('.date-strip').classList.toggle('expanded',open);
      button.textContent=open?say('Collapse','收起日期'):say('All dates','全部日期');
      if(!open) revealDate();
    } else {
      el.hidden=!open;
      if(el.id==='work-index') button.textContent=open?say('Close index','收起目录'):say('View all work','查看全部作品');
    }
  }
  function expanded() {
    return [
      ...all('details[open]',main).map(el=>el.id).filter(Boolean),
      ...all('button[aria-expanded=true]',main).map(el=>el.getAttribute('aria-controls'))
    ];
  }
  function openNotes(ids) {
    all('details',main).forEach(item=>{item.open=ids.includes(item.id)});
    all('button[aria-expanded]',main).forEach(button=>panel(button,ids.includes(button.getAttribute('aria-controls'))));
  }
  function anchorElement(to) {
    const [base,part]=to.split('/');
    const find=id=>document.getElementById(id);
    if(base==='contact')return footer;
    if(base==='selected' || base==='portfolio')return find('portfolio');
    if(base==='research' || base==='publications') {
      if(part && find('paper-'+part))return find('paper-'+part);
      return find('research');
    }
    if(base==='education' || base==='exhibitions')return find(base);
    if(base==='about' && ['education','exhibitions','practice','doctoral'].includes(part))return find(part);
    if(index.has(base) && part) {
      return find('piece-'+part);
    }
    return null;
  }
  function scrollToAnchor(to) {
    const el=anchorElement(to);
    if (el?.classList.contains('plate')) {
      all('img[loading="lazy"]',el).forEach(img=>img.loading='eager');
    }
    const gap = el?.matches('.film,.panorama')
      ? Math.max(12,Math.min(narrowMenu.matches ? 50 : 128,(innerHeight-mast.offsetHeight-el.offsetHeight)/2))
      : el?.classList.contains('diary')
      ? Math.max(16, Math.min(narrowMenu.matches?32:64,(innerHeight-mast.offsetHeight-el.offsetHeight)/2))
      : ['education','research','portfolio','exhibitions'].includes(el?.id) && !narrowMenu.matches
      ? Math.min(58,Math.max(14,(innerHeight-mast.offsetHeight-el.offsetHeight)/2))
      : el ? (innerWidth>760 ? 28 : 18) : 0;
    const destination=el ? scrollY+el.getBoundingClientRect().top-mast.offsetHeight-gap : 0;
    const focus=el?.matches('[tabindex]')?el:el?.querySelector('h2[tabindex], summary')||main;
    focus.focus({preventScroll:true});
    window.scrollTo({top:Math.max(0,destination),left:0,behavior:'instant'});
  }
  let paperSource=null;
  function returnToPaper(source) {
    if(!source?.isConnected || current!=='home')return;
    // Re-anchor after closing, even if a phone changed orientation while reading.
    scrollToAnchor('research');
    const rect=source.getBoundingClientRect();
    const over=rect.bottom-innerHeight+16;
    if(over>0 && rect.height<innerHeight-mast.offsetHeight-36){
      window.scrollBy({top:over,behavior:'instant'});
    }
    source.focus({preventScroll:true});
    updateHeader();
  }
  function showPaper(pub,source,pushed) {
    paperSource=source;
    openPaperReader(pub,zh,()=>{
      if(pushed && history.state?.reader) {
        history.back();
      } else {
        paperSource=null;
        try{history.replaceState(null,'','#research')}catch{}
        returnToPaper(source);
      }
    });
  }
  function remember() {
    try {history.replaceState({scroll:scrollY,base:current,slide:railSlide,opened:expanded()},'');} catch {}
  }
  function navigate(route, restore=null) {
    const paper=route.startsWith('read/') && publications.find(p=>p.pdf && 'read/'+p.project===route);
    if(paper)route='research';
    const dest=pageFor(route,restore);
    if(current)toggleMenu(false);
    const requested=datedRoute(route);
    const changed=dest!==current;
    if (requested>=0) reading=requested;
    if (changed) {
      if (dest!=='home') railSlide=projects.indexOf(index.get(dest));
      else if (restore?.slide!=null) railSlide=restore.slide;
      render(dest);
    }
    if (requested>=0 && !changed) selectEntry(requested,{link:false});
    if (restore?.scroll!=null) {
      openNotes(restore.opened||[]);
      main.focus({preventScroll:true});
      window.scrollTo({top:restore.scroll,behavior:'instant'});
    } else {
      const [base,part]=route.split('/');
      if(['research','publications'].includes(base) && part){
        const note=document.getElementById('details-'+part);
        if(note)panel(note.closest('article').querySelector('.paper-toggle'),true);
      }
      if(base==='about' && ['doctoral','practice'].includes(part)) {
        panel($('.more-profile'),true);
        if(part==='practice')$('#practice').open=true;
      }
      scrollToAnchor(route);
    }
    updateHeader();
    if (paper && typeof openPaperReader==='function') {
      const opener=$('#paper-'+paper.project+' .paper-links [data-read-paper]');
      showPaper(paper,opener,!!restore?.reader);
    }
  }
  function visit(to) {
    if (to!==routeNow()) {
      remember();
      try {history.pushState({base:current},'','#'+to);}
      catch {location.hash=to;return;}
    }
    navigate(to);
  }
  function translate() {
    // Match the visible caption or dated line after the language reflows.
    const fragments = '.intro, #doctoral, #education, .work-intro, .plate, .diary-reader, .school, #research, #portfolio, .work-index, #exhibitions, .show-row, .paper-preview, .practice-list li, footer';
    const old = all(fragments);
    const edge=mast.offsetHeight+64;
    const active = old.reduce((best,el,i)=>{
      if (!el.getClientRects().length) return best;
      const y=el.getBoundingClientRect().top;
      return y<=edge && (best<0 || y>old[best].getBoundingClientRect().top) ? i : best;
    },-1);
    const delta=old[active]?.getBoundingClientRect().top;
    const original=scrollY;
    const opened=expanded();
    zh=!zh;
    try {
      sessionStorage.setItem('di-language',zh?'zh':'en');
      const url=new URL(location.href);
      if(url.searchParams.has('lang')){
        url.searchParams.set('lang',zh?'zh':'en');
        history.replaceState(history.state,'',url);
      }
    } catch {}
    render(current);
    openNotes(opened);
    const height=all(fragments)[active]?.getBoundingClientRect().top;
    const y = original<25 ? 0 : (height!=null ? scrollY+height-delta : original);
    window.scrollTo({top:y,behavior:'instant'});
    $('#language').focus({preventScroll:true});
    updateHeader();
  }
  function updateHeader() {
    mast.classList.toggle('scrolled',scrollY>20);
    const bottom=scrollY>100 && scrollY+innerHeight>=document.documentElement.scrollHeight-2;

    let here='portfolio';
    if(current==='home'){
      const line=mast.offsetHeight+Math.min(132,innerHeight*.19);
      const research=$('#research').getBoundingClientRect().top;
      const shows=$('#exhibitions').getBoundingClientRect().top;
      if(shows<=line)here='exhibitions';
      else if($('#portfolio').getBoundingClientRect().top<=line)here='portfolio';
      else if(research<=line)here='research';
      else if($('#education').getBoundingClientRect().top<=line)here='education';
      else here='about';
    }
    if (bottom) {
      // On tall screens the last two links can lead to the same scroll position.
      const showList=current==='home' && ['exhibitions','about/exhibitions'].includes(routeNow()) &&
        $('#exhibitions').getBoundingClientRect().top>=mast.offsetHeight-1;
      here=showList ? 'exhibitions' : 'contact';
    }
    mast.classList.toggle('at-contact',here==='contact');
    const active=$('#links [aria-current]');
    if (active?.hash!=='#'+here) {
      active?.removeAttribute('aria-current');
      $('#links a[href="#'+here+'"]')?.setAttribute('aria-current','location');
    }
  }

  document.addEventListener('click',e=>{
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button!==0) return;
    const target=e.target.closest('button,a,[data-ink]');
    if (!target) {if (menu) toggleMenu(false);return;}
    if (target.id==='toggle-nav') {
      toggleMenu(!menu);
      if (menu && e.detail===0) $('#links a').focus({preventScroll:true});
      return;
    }
    if (menu) toggleMenu(false);
    if (target.hasAttribute('data-read-paper')) {
      const pub=publications.find(p=>p.project===target.dataset.readPaper && p.pdf);
      if (!pub || typeof openPaperReader!=='function' || typeof HTMLDialogElement==='undefined') return;
      e.preventDefault();
      remember();
      const slug='read/'+pub.project;
      let pushed=false;
      try {history.pushState({reader:true},'','#'+slug); pushed=true;} catch {}
      showPaper(pub,target,pushed);
      return;
    }
    if (target.id==='language') translate();
    else if (target.hasAttribute('data-top')) scrollToAnchor(current);
    else if (target.hasAttribute('data-entry')) selectEntry(Number(target.dataset.entry));
    else if (target.hasAttribute('data-ink')) selectEntry(Number(target.dataset.ink));
    else if (target.hasAttribute('data-turn')) selectEntry(reading+Number(target.dataset.turn));
    else if (target.matches('.close-profile')) {
      panel($('.more-profile'),false);
      scrollToAnchor('about');
      $('.more-profile').focus({preventScroll:true});
    }
    else if (target.matches('.paper-toggle,.more-profile,.dates-toggle,.work-toggle')) {
      const open=target.getAttribute('aria-expanded')!=='true';
      panel(target,open);
      if(target.matches('.more-profile')){
        if(open) {
          const notes=$('#profile-notes');
          $('#doctoral h2').focus({preventScroll:true});
          window.scrollBy({top:notes.getBoundingClientRect().top-mast.offsetHeight-25,behavior:'instant'});
        } else scrollToAnchor('about');
      }
      if(target.matches('.work-toggle') && !open) {
        scrollToAnchor('portfolio');
        target.focus({preventScroll:true});
      }
      if(target.matches('.work-toggle') && open){
        const top=target.getBoundingClientRect().top;
        const end=$('#work-index').getBoundingClientRect().bottom+24;
        if(end>innerHeight)window.scrollBy({top:Math.min(end-innerHeight,Math.max(0,top-mast.offsetHeight-28)),behavior:'instant'});
      }
      if(target.matches('.paper-toggle') && open){
        const card=target.closest('.paper-preview');
        const rect=card.getBoundingClientRect();
        if(rect.bottom>innerHeight-26)window.scrollBy({top:Math.min(rect.bottom-innerHeight+26,Math.max(0,rect.top-mast.offsetHeight-26)),behavior:'instant'});
      }
      updateHeader();
    }
    else if (target.hasAttribute('data-zoom')) showPhoto(Number(target.dataset.zoom), target);
    else if (target.hasAttribute('data-copy')) copyWhat(target.dataset.copy,target);
    else if (target.getAttribute('href')?.startsWith('#')) {
      e.preventDefault();
      visit(target.hash.slice(1));
    }
  });
  document.addEventListener('keydown',e=>{
    if (e.target.matches?.('[data-entry]')) dateKeydown(e);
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
  window.addEventListener('resize',()=>{updateHeader();if(current==='traces')revealDate()});
  window.addEventListener('popstate',e=>{
    releaseViewer?.();
    const returning=paperSource;
    paperSource=null;
    document.getElementById('paper-viewer')?.close();
    navigate(routeNow(),e.state);
    if(returning && !paperSource) returnToPaper(returning);
  });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  zh=document.documentElement.lang.startsWith('zh');
  const initial=routeNow();
  navigate(initial);
  const startY=scrollY;
  document.fonts?.ready.then(()=>{
    if (initial===routeNow() && Math.abs(scrollY-startY)<2 && !dialog.open && initial!=='home') {
      scrollToAnchor(initial.startsWith('read/')?'research':initial);
    }
    updateHeader();
  });
})();
