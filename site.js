/* Di Yao · bilingual portfolio. All photographs and typefaces are local. */
'use strict';
(() => {
  /* Shared language and picture helpers */
  const $ = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const main = $('#main'), mast = $('#site-header'), footer = $('#contact');
  const dialog = $('#viewer');
  const index = new Map(projects.map(p => [p.slug, p]));
  const homeTitle = document.title;
  let zh = false, current = '', listView = false, releaseViewer = null, statusTime;
  const say = (en, cn) => zh ? cn : en;
  const tr = value => value[zh ? 1 : 0];
  const count = n => String(n).padStart(2, '0');
  const label = work => zh ? work.zh : work.title;
  const esc = text => String(text).replaceAll('&', '&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const external = 'target="_blank" rel="noopener noreferrer"';
  const upRight = '<svg class="diagonal" aria-hidden="true" viewBox="0 0 20 20"><path d="M4 16 16 4M5 4h11v11"/></svg>';
  const arrow = (direction = '') => `<svg class="arrow ${direction}" viewBox="0 0 28 16" aria-hidden="true"><path d="M0 8h26m-7-7 7 7-7 7"/></svg>`;
  const plus = '<svg class="sign" aria-hidden="true" viewBox="0 0 20 20"><path d="M2 10h16"/><path class="v" d="M10 2v16"/></svg>';
  const go = (to,text) => `<a class="text-link" href="#${to}">${text} ${arrow()}</a>`;
  const back = (to,text) => `<a class="back" href="#${to}">${arrow('reverse')} ${text}</a>`;
  const workId = work => work.title.toLowerCase().replaceAll('’','').replace(/[^a-z0-9]+/g,'-');
  const minor = obj => zh ? `<span class="also" lang="en">${obj.title}</span>` : '';
  function photo(id, priority = false, decorative = false) {
    const [url,w,h,en,cn] = photographs[id];
    return `<img src="${url}" width="${w}" height="${h}" alt="${decorative ? '' : esc(say(en,cn))}" draggable="false" ${priority ? 'loading="eager" fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
  }
  function status(message) {
    const el = $('#status');
    clearTimeout(statusTime);
    el.textContent = message;
    statusTime = setTimeout(()=>el.textContent = '',2300);
  }
  function header() {
    const links = [['about','About','关于我'], ['portfolio','Work','作品'], ['research','Research','研究'], ['contact','Contact','联系']];
    mast.innerHTML = `<div class="bound mast">
      <a class="wordmark" aria-label="${say('Di Yao, home','姚迪，返回首页')}" href="#home">
        <span lang="en">Di <i>Yao</i></span><span lang="zh-CN">姚迪</span>
      </a>
      <nav id="links" aria-label="${say('Main','主导航')}">
      ${links.map(([route, en, cn])=>`<a href="#${route}">${say(en,cn)}</a>`).join('')}
      </nav>
      <button id="language" type="button" lang="${zh?'en':'zh-CN'}" aria-label="${zh?'Switch to English':'切换到中文'}">${say('中文','EN')}</button>
    </div>`;
    $('.skip').textContent = say('Skip to content','跳到正文');
  }
  function contact() {
    footer.innerHTML = `<div class="bound closing">
      <div class="end-mail"><a class="email" href="mailto:${contactAddress}">${contactAddress} ${upRight}</a>
        <button type="button" data-copy="email" aria-label="${say('Copy email address','复制邮箱')}" title="${say('Copy email address','复制邮箱')}">
          <svg viewBox="0 0 22 22" aria-hidden="true"><rect x="7" y="6" width="12" height="14" rx="1"/><path d="M4 16H2V2h12v2"/></svg>
        </button>
      </div>
      <small lang="en">© ${new Date().getFullYear()} Di Yao</small>
      <button type="button" data-top>${say('Back to top','回到顶部')} ${arrow('up')}</button>
    </div>`;
  }

  /* Frontispiece and catalogue */
  // Keep the images and both versions of the short biography in index.html.
  const entrance=$('.opening');
  function opening() {
    const cover=entrance.cloneNode(true);
    all('[data-text]',cover).filter(x=>x.dataset.text!==(zh?'zh':'en')).forEach(x=>x.remove());
    $('.frontispiece',cover).setAttribute('aria-label',say('Traces, 2025. View the series','痕迹，2025 年。浏览整个系列'));
    if(zh) $('.triptych',cover).setAttribute('aria-label','《84 小时》《36 小时》与《内化》。手缝、染色的丝绸。');
    return cover.outerHTML;
  }
  const shortLink = p => `<a href="#${p.slug}">${label(p)}</a>`;
  function holdings() {
    return `<section id="selected" class="selected" aria-labelledby="works-title" data-place="selected">
      <div class="section-bar">
        <h2 tabindex="-1" id="works-title">${say('Selected work','作品选辑')}</h2>
        <div class="mode" role="group" aria-label="${say('View work as','浏览方式')}">
          <button type="button" aria-pressed="${!listView}" data-mode="gallery">${say('Gallery','图览')}</button>
          <button type="button" aria-pressed="${listView}" data-mode="index">${say('Index','目录')}</button>
        </div>
      </div>
      <ol class="catalogue${listView?' as-list':''}">
        ${projects.map((p,i)=>`<li data-place="cover-${p.slug}" class="entry entry-${p.slug}">
          <a class="tile" href="#${p.slug}" aria-label="${label(p)}, ${p.year}">
            <figure>
              <div class="cover">${photo(p.cover, false, true)}</div>
              <figcaption>
                <h3>${label(p)}</h3>
                <span class="entry-medium">${tr(p.type)}</span>
                <time datetime="${p.year}">${p.year}</time>
                ${upRight}
              </figcaption>
            </figure>
          </a>
        </li>`).join('')}
      </ol>
    </section>`;
  }
  function homePage() {
    return `<div class="bound front">
      ${opening()}${holdings()}
      <section class="reading" data-place="writing" aria-labelledby="reading-title">
        <div>
          <h2 id="reading-title"><a href="#research">${say('Research','研究')} ${arrow()}</a></h2>
        </div>
        <ul class="reading-list">
          <li><a href="#research/doctoral"><span>${say('Textiles for neck support','织物与颈部支撑')}</span><small>${say('Doctoral research','博士研究')}</small>${upRight}</a></li>
          ${publications.map(p=>`<li><a href="#research/${p.project}"><span>${tr(p.short)}</span><small>${p.doi?`${p.venue}, 2026`:tr(p.status)}</small>${upRight}</a></li>`).join('')}
        </ul>
      </section>
    </div>`;
  }

  /* Personal and academic pages. Long text stays behind native disclosures. */
  function school(s) {
    return `<li class="cv-row">
      <span class="years">${tr(s.dates)}</span>
      <div>
        <h3><a href="${s.url}" ${external}>${tr(s.name)} ${upRight}</a></h3>
        <p>${tr(s.degree)}</p>
        ${s.tutors ? `<p class="faculty">${tr(s.tutors)}</p>` : ''}
      </div>
    </li>`;
  }
  function show([date,name,situation,location]) {
    return `<li class="cv-row shows">
      <time datetime="${date.replace('.','-')}">${date}</time>
      <div><h3 lang="en">${name}</h3><p>${tr(situation)}</p></div>
      <span>${tr(location)}</span>
    </li>`;
  }
  function experience([range,title,body,works]) {
    return `<li class="cv-row">
      <span class="years">${range}</span>
      <div><h3>${tr(title)}</h3><p>${tr(body)}</p><div class="practice-links">${works.map(slug=>shortLink(index.get(slug))).join('')}</div></div>
    </li>`;
  }
  const cvBlock = (key,en,cn,rows) => `<details class="fold cv-fold" id="cv-${key}" data-place="${key}">
      <summary><span>${say(en,cn)}</span>${plus}</summary>
      <ol class="cv-table">${rows.join('')}</ol>
    </details>`;
  function biography() {
    return `<div class="bound about inset">
      <section class="about-top" data-place="about-top">
        <figure class="portrait">${photo(6,true)}</figure>
        <div class="bio">
          <h1>${say('Di <i>Yao</i>','姚迪')} <span class="also" lang="${zh?'en':'zh-CN'}">${say('姚迪','Di Yao')}</span></h1>
          <p class="lead">${say('I’m a textile artist and researcher in Hong Kong.','我在香港从事纤维艺术创作，<br>也研究织物与身体的关系。')}</p>
          <p>${say('I often start with something close at hand. A worn palm-leaf fan, a length of fishing line, a shirt my mother folds. I mend, stitch and dye to see what the hands leave behind.',
            '我常从手边的东西开始。一把用旧的蒲扇，一截鱼线，母亲叠起的一件衣服。我缝、补、染，想看清手离开之后，布上还留着什么。')}</p>
          <p>${say('I studied Textiles at the Royal College of Art in London. I’m now a PhD student at The Hong Kong Polytechnic University, where I study how textiles can support the body.',
            '我在英国皇家艺术学院读了纺织品设计硕士。现在，我在香港理工大学攻读博士学位，探索怎样用柔软的织物支撑颈部。')}</p>
          ${go('research',say('Research and publications','研究与论文'))}
        </div>
      </section>
      <section class="curriculum" aria-label="${say('Curriculum vitae','个人履历')}">
        ${cvBlock('education','Education','教育经历',schools.map(school))}
        ${cvBlock('exhibitions','Exhibitions','展览',exhibitions.map(show))}
        ${cvBlock('practice','Artistic practice','创作历程',practice.map(experience))}
      </section>
    </div>`;
  }
  function articleRow(pub) {
    const work=index.get(pub.project);
    return `<details class="fold paper" id="paper-${pub.project}" data-place="paper-${pub.project}">
      <summary>
        <span>${tr(pub.short)}</span>
        <small>${pub.venue} <span>·</span> ${pub.doi?'2026':tr(pub.status)}</small>
        ${plus}
      </summary>
      <div class="study-body">
        <a class="reference-photo" href="#${work.slug}">
          ${photo(pub.image,false,true)}
          <span>${say('Related work','相关作品')}<em>${label(work)} ${upRight}</em></span>
        </a>
        <div>
          <h3 lang="en">${esc(pub.title)}</h3>
          ${zh?`<p class="paper-zh">${esc(pub.titleZh)}</p>`:''}
          <p class="metadata"><span lang="en">Di Yao</span> · <cite>${pub.venue}</cite>${pub.doi?`, ${pub.issue}`:` · ${tr(pub.status)}`}</p>
          <p class="paper-note">${tr(pub.note)}</p>
          <div class="paper-links">
            ${pub.doi?`<a href="https://doi.org/${pub.doi}" class="under" ${external}>DOI ${pub.doi} ${upRight}</a>
             <button type="button" class="under" data-copy="citation">${say('Copy citation','复制引用')}</button>`:go(pub.project,say('View Life Filter','查看《生活滤镜》'))}
          </div>
        </div>
      </div>
    </details>`;
  }
  function researchPage() {
    return `<div class="bound research inset">
      <div class="research-head" data-place="research-head">
        <h1>${say('Research','研究')}</h1>
        <p class="lead">${say('What can a stitch record?<br><i>How can cloth support the body?</i>','针脚能记下什么？<br><i>一块布，能怎样托住身体？</i>')}</p>
      </div>
      <section class="study-group">
        <h2>${say('Doctoral research','博士研究')}</h2>
        <details class="fold paper" id="paper-doctoral" data-place="paper-doctoral">
          <summary><span>${say('Textiles for neck support','织物与颈部支撑')}</span><small>${say('PolyU · Ongoing','香港理工大学 · 进行中')}</small>${plus}</summary>
          <div class="study-body doctor">
            <p class="metadata">${say('School of Fashion and Textiles<br>The Hong Kong Polytechnic University','香港理工大学<br>时装及纺织学院')}</p>
            <div>
              <p class="paper-note">${say('I’m exploring how 3D-printed structures and soft textiles can work together in an everyday neck support. I study how it feels against the skin, how well it supports the neck and how it looks. What would make someone want to wear it every day?',
              '我在研究怎样把 3D 打印结构和柔软的织物结合起来，做成日常使用的颈托。除了支撑力，我也关心织物贴着皮肤时的触感和佩戴时的外观。什么样的颈托会让人愿意天天戴？')}</p>
              <p class="metadata">${tr(schools[0].tutors)}</p>
            </div>
          </div>
        </details>
      </section>
      <section class="study-group">
        <h2>${say('Papers','论文')}</h2>
        ${publications.map(articleRow).join('')}
      </section>
    </div>`;
  }

  /* A continuous, dated reading alongside the original manuscript. */
  function imageButton(id, work, priority = false) {
    return `<button type="button" class="view-photo" data-zoom="${id}" aria-label="${say('Enlarge','查看大图')} · ${label(work)} · ${work.photos.indexOf(id)+1}">${photo(id,priority)}</button>`;
  }
  function stanza([date,en,cn,emphasis=[]],i) {
    const day = date.split('.').map(Number);
    const lines = say(en,cn).map((text,j)=>`<span${emphasis.includes(j+1)?' class="refrain"':''}>${esc(text)}</span>`).join('\n');
    return `<li class="stanza" id="entry-${i+1}" data-place="entry-${i+1}">
      <time datetime="2025-${date.replace('.','-')}" aria-label="${say(`${day[1]} ${day[0]===6?'June':'July'}`,`${day[0]} 月 ${day[1]} 日`)}">${date}</time>
      <p>${lines}</p>
    </li>`;
  }
  function diaryReader(w) {
    return `<section class="diary" id="piece-stitching-diary" tabindex="-1" aria-labelledby="diary-title" data-place="diary">
      <div class="diary-intro">
        <h2 id="diary-title">${label(w)}${minor(w)}</h2>
        <div class="months">
          <a href="#traces/stitching-diary">${say('June','六月')}</a>
          <span aria-hidden="true">/</span>
          <a href="#traces/stitching-diary/july">${say('July','七月')}</a>
          <span>2025</span>
        </div>
      </div>
      <div class="folio">
        <figure class="manuscript" data-place="sheet">
          ${imageButton(w.photos[0],w,routeNow().includes("stitching-diary"))}
          <figcaption>${say('Handwritten diary','手写原稿')}<span>${say('12 June – 5 July 2025','2025 年 6 月 12 日至 7 月 5 日')}</span></figcaption>
        </figure>
        <ol class="poem" aria-label="${say('Stitching Diary, June and July 2025','缝纫日记，2025 年六月与七月')}">
          ${w.entries.map(stanza).join('')}
        </ol>
      </div>
      <div class="return-link"><a href="#traces">${arrow('up')} ${say('Back to Traces','返回《痕迹》')}</a></div>
    </section>`;
  }
  function plate(w,i) {
    const info = `${tr(w.medium)}${w.size?' · '+w.size+' cm':''}`;
    const id = workId(w);
    const landscape = photographs[w.photos[0]][1]>photographs[w.photos[0]][2];
    return `<figure id="piece-${id}" tabindex="-1" data-place="${id}" class="plate group-${w.photos.length} ${landscape?'wide':'tall'}">
        <div class="photographs">${w.photos.map(num=>imageButton(num,w,i===0)).join('')}</div>
        <figcaption>
          <h2>${label(w)}${minor(w)}</h2>
          <details class="piece-note" id="notes-${id}">
            <summary><span>${say('Details','作品信息')}</span>${plus}</summary>
            <div class="piece-copy">
              <p class="metadata">${info}${w.technique?`<br>${tr(w.technique)}`:''}</p>
              ${w.note?`<p>${tr(w.note)}${w.date?` <small>${tr(w.date)}</small>`:''}</p>`:''}
            </div>
          </details>
        </figcaption>
      </figure>`;
  }
  function sideNote(p) {
    return `<aside class="guide" data-place="guide">
      ${back('portfolio',say('All work','全部作品'))}
      <header>
        <h1>${label(p)}${minor(p)}</h1>
        <p class="metadata">${p.year} <span>·</span> ${tr(p.type)}</p>
      </header>
      <details class="statement" id="statement-${p.slug}">
        <summary>${say('About the series','系列介绍')}${plus}</summary>
        <div><p class="metadata">${tr(p.materials)}</p>${p.intro.map(t=>`<p>${tr(t)}</p>`).join('')}</div>
      </details>
      <nav class="contents" aria-label="${say('Works in this series','系列目录')}">
        ${p.works.map(w=>`<a href="#${p.slug}/${workId(w)}">${label(w)}</a>`).join('')}
      </nav>
    </aside>`;
  }
  function workPage(p) {
    const next = projects[(projects.indexOf(p)+1)%projects.length];
    const paper = publications.find(x=>x.project===p.slug);
    const journal = p.works.find(w=>w.entries);
    return `<article class="bound series ${p.slug}">
      <div class="showcase">
        ${sideNote(p)}
        <div class="plates">${p.works.filter(w=>!w.entries).map(plate).join('')}</div>
      </div>
      ${journal?diaryReader(journal):''}
      ${paper?`<aside class="connection" data-place="related">
        <h2>${say('Related research','相关研究')}</h2>
        <a href="#research/${p.slug}">${tr(paper.short)} ${upRight}</a></aside>`:''}
      <nav class="series-next" aria-label="${say('Other work','浏览其他作品')}" data-place="next">
        ${back('portfolio',say('All work','全部作品'))}
        <a href="#${next.slug}"><small>${say('Next series','下一个系列')}</small><span>${label(next)} ${arrow()}</span></a>
      </nav>
    </article>`;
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
      scale=scale===1?(set[item].work.entries?3:2.35):1;
      panX=x*(1-scale); panY=y*(1-scale);
      applyZoom();
    }
    function step(by) {
      pointer=null;
      item = (item+by+set.length)%set.length;
      const {id,work:w}=set[item];
      scale=1; panX=0;panY=0;
      stage.innerHTML=photo(id,true);
      $('.counter',dialog).textContent=`${count(item+1)} / ${count(set.length)}`;
      $('.viewer-text',dialog).innerHTML=`<span>${label(w)}${zh?` <i lang="en">${w.title}</i>`:''}, ${project.year}</span>
        <span>${tr(w.medium)}${w.size?' · '+w.size+' cm':''}</span>`;
      applyZoom();
      $('img',stage).addEventListener('load',applyZoom,{once:true,signal});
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
      if (scale>1 && ['ArrowDown','ArrowUp'].includes(e.key)) {
        e.preventDefault(); panY+=e.key==='ArrowDown'?-64:64; applyZoom();
      }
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
    if (!dialog.contains(document.activeElement)) $('.close',dialog).focus();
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

  /* Preserve deep links from the previous edition, including the individual works.
     Everything operates with relative files, even when opened locally in Finder. */
  const pages = {home:homePage,about:biography,research:researchPage};
  const routeNow = () => location.hash.slice(1) || 'home';
  const baseOf = (route,state) => {
    const base=route.split('/')[0];
    const dest = ['contact','main'].includes(base) ? state?.base || current : base;
    return index.has(dest) || Object.hasOwn(pages,dest) ? dest : 'home';
  };
  function render(base) {
    releaseViewer?.();
    current=base;
    const project=index.get(base);
    document.documentElement.lang=zh?'zh-CN':'en';
    document.body.dataset.page=base;
    header();
    main.innerHTML=project?workPage(project):pages[base]();
    contact();
    if(base==='home') document.title=zh?'姚迪 Di Yao · 纤维艺术与研究':homeTitle;
    else {
      const title=project?label(project):base==='about'?say('About','关于我'):say('Research','研究');
      document.title=`${title} — ${say('Di Yao','姚迪')}`;
    }
  }
  function destination(to) {
    const [page,part,month]=to.split('/');
    const find=id=>document.getElementById(id);
    if(page==='main') return main;
    if(page==='contact') return footer;
    if(['selected','portfolio','work','works'].includes(page)) return find('selected');
    if(page==='research' && part) return find('paper-'+part);
    if(page==='about' && part) return find('cv-'+part);
    if(index.has(page) && part) {
      if(part==='stitching-diary' && month==='july') return find('entry-'+(diary.findIndex(e=>e[0].startsWith('07'))+1));
      return find('piece-'+part);
    }
    return null;
  }
  const barHeight = () => getComputedStyle(mast).position==='static'?0:mast.offsetHeight;
  function goTo(route, focus=true) {
    const el=destination(route);
    if(el?.matches('details')) el.open=true;
    const target=el?.matches('details') ? $('summary',el) :
      el?.id==='selected'?$('#works-title'):el||main;
    if(focus && target) {
      if(!target.matches('summary,[tabindex]'))target.tabIndex=-1;
      target.focus({preventScroll:true});
    }
    const offset=barHeight()+Math.min(innerWidth*.025,32);
    const top=el ? Math.max(0,el.getBoundingClientRect().top+scrollY-offset) : 0;
    window.scrollTo({top,behavior:'instant'});
    updateHeader();
  }
  // Use a work, text block or dated stanza to keep the reader's place.
  // A fixed folio or contents column can sit next to many different stanzas.
  function readingPosition() {
    const top=barHeight();
    const visible=all('[data-place], footer').filter(el=>{
      const r=el.getBoundingClientRect();
      return r.bottom>top+4 && r.top<innerHeight && getComputedStyle(el).position!=='sticky';
    });
    const distance=el=>Math.abs(el.getBoundingClientRect().top-top);
    const anchor=visible.sort((a,b)=>distance(a)-distance(b))[0];
    const y=window.scrollY;
    return {
      y,ref:anchor===footer?'footer':anchor?.dataset.place,offset:anchor?.getBoundingClientRect().top-top,
      end:y>10 && y+innerHeight>=document.documentElement.scrollHeight-4,
      open:all('main details[open]').map(x=>x.id)
    };
  }
  function returnTo(pos) {
    for(const id of pos.open||[]) {
      const d=document.getElementById(id);
      if(d?.matches('details'))d.open=true;
    }
    const el=pos.ref==='footer'?footer:pos.ref?all('[data-place]').find(x=>x.dataset.place===pos.ref):null;
    const restore=()=>{
      const y=pos.y<8?0:pos.end?document.documentElement.scrollHeight:
        el?window.scrollY+el.getBoundingClientRect().top-barHeight()-pos.offset:pos.y;
      window.scrollTo({top:y,behavior:'instant'});
      updateHeader();
    };
    restore();
    const after=window.scrollY;
    if(document.fonts?.status==='loading')document.fonts.ready.then(()=>{
      if(el?.isConnected && Math.abs(window.scrollY-after)<2 && !dialog.open)restore();
    });
  }
  function remember() {
    try {history.replaceState({base:current,...readingPosition(),list:listView},'');} catch {}
  }
  function visit(to, restored=null) {
    releaseViewer?.();
    const base=baseOf(to,restored);
    if(restored?.list!=null)listView=restored.list;
    if(base!==current || restored?.y!=null)render(base);
    if(restored?.y!=null) {
      returnTo(restored);
      main.focus({preventScroll:true});
      updateHeader();
    } else goTo(to);
  }
  function follow(to) {
    if(routeNow()!==to) {
      remember();
      try {history.pushState({base:baseOf(to)},'','#'+to);} catch {location.hash=to;return;}
    }
    visit(to);
  }
  function translate() {
    const pos=readingPosition();
    zh=!zh;
    try{sessionStorage.setItem('di-language',zh?'zh':'en');}catch{}
    try{
      const url=new URL(location.href);
      if(url.searchParams.has('lang')){
        url.searchParams.set('lang',zh?'zh':'en');
        history.replaceState(history.state,'',url);
      }
    }catch{}
    render(current);
    returnTo(pos);
    $('#language').focus({preventScroll:true});
    updateHeader();
  }
  function setMode(button) {
    listView = button.dataset.mode==='index';
    $('.catalogue').classList.toggle('as-list',listView);
    all('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
    goTo('portfolio',false);
  }
  function mark(links,id) {
    for(const a of links) {
      const active=a.hash==='#'+id;
      if(active && !a.hasAttribute('aria-current'))a.setAttribute('aria-current','location');
      else if(!active && a.hasAttribute('aria-current'))a.removeAttribute('aria-current');
    }
  }
  function updateHeader() {
    mast.classList.toggle('scrolled',scrollY>4);
    const bottom=scrollY>10 && scrollY+innerHeight>=document.documentElement.scrollHeight-4;
    const pos=barHeight()+innerHeight*.28;
    const inWork=index.has(current)||current==='home'&&$('#selected')?.getBoundingClientRect().top<pos;
    const here=(bottom || (routeNow()==='contact' && document.documentElement.scrollHeight<=innerHeight+1))?'contact':inWork?'portfolio':current;
    mark(all('#links a'),here);
    if(index.has(current)) {
      const seen=all('.plate,.diary').filter(el=>el.getBoundingClientRect().top<pos);
      const item=seen[seen.length-1]||$('.plate');
      if(item)mark(all('.contents a'),current+'/'+item.id.slice(6));
    }
  }
  document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
    const el=e.target.closest('a,button');
    if(!el)return;
    if(el.id==='language')translate();
    else if(el.hasAttribute('data-mode'))setMode(el);
    else if(el.hasAttribute('data-top'))follow(current);
    else if(el.hasAttribute('data-zoom'))showPhoto(Number(el.dataset.zoom),el);
    else if(el.hasAttribute('data-copy'))copyWhat(el.dataset.copy,el);
    else if(el.getAttribute('href')?.startsWith('#')) {
      e.preventDefault();
      follow(el.hash.slice(1));
    }
  });
  document.addEventListener('toggle',e=>{
    if(!e.target.matches('details'))return;
    if(e.target.matches('.statement')&&!e.target.open&&e.target.getBoundingClientRect().bottom<barHeight()){
      goTo(current,false);
    }
    updateHeader();
  },true);
  window.addEventListener('popstate',e=>visit(routeNow(),e.state));
  let ticking=false;
  function refresh(){
    if(!ticking)requestAnimationFrame(()=>{updateHeader();ticking=false;});
    ticking=true;
  }
  window.addEventListener('scroll',refresh,{passive:true});
  window.addEventListener('resize',refresh);
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  zh=document.documentElement.lang.startsWith('zh');
  const first=routeNow();
  render(baseOf(first,history.state));
  goTo(first,false);
  const position=scrollY;
  document.fonts?.ready.then(()=>{
    if(first===routeNow()&&Math.abs(position-scrollY)<2&&!dialog.open)goTo(first,false);
  });
})();
