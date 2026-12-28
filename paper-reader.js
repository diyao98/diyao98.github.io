/* Read the author's PDF on the page. Only import the local PDF.js modules on demand. */
'use strict';
const openPaperReader = (() => {
  const library="vendor/pdfjs/pdf.min.js";
  const worker="vendor/pdfjs/pdf.worker.min.js";
  const glyph=path=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
  const zooms=[.7,.85,1,1.25,1.5,2,2.5,3];
  let active=null;
  return function openPaper(pub, chinese, onDismiss) {
    const dialog=document.getElementById('paper-viewer');
    if (!dialog || dialog.open || !pub.pdf) return;
    if (active) active();
    const say=(en,zh)=>chinese?zh:en;
    const find=q=>dialog.querySelector(q);
    const events=new AbortController();
    const {signal}=events;
    const label=say('Publications','论文');
    const original=say('Open original PDF in a new tab','在新标签页打开 PDF 原件');
    const close=say('Back to Publications','返回论文列表');
    const previous=say('Previous page','上一页'), next=say('Next page','下一页');
    const minus=say('Zoom out','缩小'),plus=say('Zoom in','放大'),fit=say('Fit width','适合宽度');
    const button=(name,title,content)=>`<button type="button" class="${name}" title="${title}" aria-label="${title}">${content}</button>`;
    const open=`<a href="${pub.pdf}" class="original-paper" target="_blank" rel="noopener noreferrer" aria-label="${original}" title="${original}">${glyph('M14 4h6v6m0-6L9 15M10 5H4v15h15v-6')}</a>`;
    let loading,observer,resize,scrollFrame=0,sizeFrame=0,dismissed=false;
    let current=0,zoom=2,pageWidth=0;
    const sheets=[];
    dialog.setAttribute('aria-label',say(pub.title,pub.titleZh)+' · PDF');
    dialog.innerHTML=`<div class="paper-toolbar">
      ${button('leave-paper',close,glyph('M21 12H3m7-7-7 7 7 7')+'<span>'+label+'</span>')}
      <div class="paper-paging">
        ${button('earlier-page',previous,glyph('M15 5l-7 7 7 7'))}
        <output class="paper-counter" aria-atomic="true">– / –</output>
        ${button('later-page',next,glyph('M9 5l7 7-7 7'))}
      </div>
      <div class="paper-scale">
        ${button('scale-down',minus,glyph('M5 12h14'))}
        ${button('fit-page',fit,'100%')}
        ${button('scale-up',plus,glyph('M5 12h14M12 5v14'))}
        ${open}
      </div>
    </div>
    <div class="paper-desk" role="region" aria-label="${say('PDF pages','论文页面')}" tabindex="0">
      <div class="paper-message" role="status">${say('Opening PDF…','正在打开 PDF…')}</div>
      <div class="paper-stack" lang="en"></div>
    </div>`;
    const desk=find('.paper-desk'),stack=find('.paper-stack'),note=find('.paper-message');
    const leave=find('.leave-paper'),prev=find('.earlier-page'),after=find('.later-page');
    const zoomOut=find('.scale-down'),zoomIn=find('.scale-up'),fitButton=find('.fit-page'),counter=find('.paper-counter');
    const fallback=()=>`<a href="${pub.pdf}" target="_blank" rel="noopener noreferrer">${say('Open original PDF','打开 PDF 原件')} ↗</a>`;
    function sync(){
      const value=`${current+1} / ${sheets.length}`;
      if(sheets.length && counter.textContent!==value)counter.textContent=value;
      prev.disabled=!current;
      after.disabled=current+1>=sheets.length;
      zoomOut.disabled=!sheets.length || zoom===0;
      zoomIn.disabled=!sheets.length || zoom===zooms.length-1;
      fitButton.disabled=!sheets.length;
      fitButton.textContent=Math.round(zooms[zoom]*100)+'%';
    }
    function pageAtTop() {
      if(!sheets.length)return 0;
      // A phone can show the complete final page and a few lines of its predecessor.
      if (desk.scrollTop>0 && desk.scrollTop+desk.clientHeight>=desk.scrollHeight-2) return sheets.length-1;
      const short=sheets[0].node.offsetHeight<desk.clientHeight;
      const line=desk.scrollTop+(short?desk.clientHeight/2:Math.min(desk.clientHeight*.32,240));
      for(let i=sheets.length-1;i>0;i--)if(sheets[i].node.offsetTop<=line)return i;
      return 0;
    }
    function onScroll(){
      scrollFrame=0;
      if(signal.aborted || !sheets.length)return;
      const i=pageAtTop();
      if(i!==current){current=i;sync()}
    }
    function go(i) {
      if(!sheets.length)return;
      current=Math.min(sheets.length-1,Math.max(0,i));
      const page=sheets[current].node;
      const inset=current>0 && current<sheets.length-1
        ? Math.max(sheets[0].node.offsetTop,(desk.clientHeight-page.offsetHeight)/2)
        : sheets[0].node.offsetTop;
      desk.scrollTop=Math.max(0,page.offsetTop-inset);
      sync();
    }
    // Cancel pending work when resizing, closing or moving far from a page.
    function release(s) {
      s.ticket++;
      s.render?.cancel();s.text?.cancel();
      s.render=s.text=null;
      const canvas=s.node.querySelector('canvas');
      if(canvas){canvas.width=0;canvas.height=0}
      s.node.replaceChildren();
      s.loaded=0;
    }
    function clear(){
      if(signal.aborted)return;
      events.abort();
      observer?.disconnect();resize?.disconnect();
      cancelAnimationFrame(scrollFrame);cancelAnimationFrame(sizeFrame);
      for(const s of sheets)release(s);
      loading?.destroy().catch(()=>{});
      document.documentElement.classList.remove('reading-paper');
      dialog.replaceChildren();
      active=null;
    }
    active=clear;
    function dismiss(){
      if(dismissed)return;
      dismissed=true;
      dialog.close();
      clear();
      onDismiss();
    }
    async function paint(s,lib) {
      if(signal.aborted || !s.near || s.loaded===pageWidth || !pageWidth)return;
      release(s);
      const ticket=s.ticket;
      s.loaded=pageWidth;
      const scale=pageWidth/s.base.width;
      const view=s.page.getViewport({scale});
      const density=Math.min(Math.max(1.55,devicePixelRatio || 1),3,Math.sqrt(4500000/(view.width*view.height)));
      const canvas=document.createElement('canvas');
      canvas.width=Math.ceil(view.width*density);canvas.height=Math.ceil(view.height*density);
      canvas.setAttribute('aria-hidden','true');
      canvas.style.visibility='hidden';
      const text=document.createElement('div');
      text.className='textLayer';
      text.style.setProperty('--total-scale-factor',scale);
      s.node.append(canvas,text);
      try {
        s.render=s.page.render({canvasContext:canvas.getContext('2d',{alpha:false}),viewport:view,transform:[density,0,0,density,0,0]});
        await s.render.promise;
        if(ticket!==s.ticket || signal.aborted)return;
        canvas.style.visibility='visible';
        s.render=null;
      } catch {
        if(ticket===s.ticket && !signal.aborted)s.node.innerHTML=`<div class="paper-message">${fallback()}</div>`;
        return;
      }
      try {
        s.text=new lib.TextLayer({textContentSource:s.page.streamTextContent(),container:text,viewport:view});
        await s.text.render();
        if(ticket===s.ticket)s.text=null;
      } catch {
        // A text-selection failure should leave the printed page visible.
        if(ticket===s.ticket)text.remove();
      }
    }
    let engine;
    function sizeToView() {
      sizeFrame=0;
      if(signal.aborted || !sheets.length)return;
      const room=desk.clientWidth;
      const nextWidth=Math.round(Math.min(872,room-(room<=600?16:68))*zooms[zoom]);
      if(nextWidth===pageWidth || nextWidth<=0)return;
      const old=sheets[current].node;
      const fraction=pageWidth?(desk.scrollTop-old.offsetTop)/Math.max(old.offsetHeight,1):0;
      const mid=pageWidth?(desk.scrollLeft+room/2-old.offsetLeft)/pageWidth:.5;
      const wasTop=desk.scrollTop===0;
      const wasLast=current===sheets.length-1 && desk.scrollTop+desk.clientHeight>=desk.scrollHeight-2;
      pageWidth=nextWidth;
      stack.style.setProperty('--sheet-width',pageWidth+'px');
      desk.scrollLeft=old.offsetLeft+pageWidth*mid-room/2;
      desk.scrollTop=wasTop?0:wasLast?old.offsetTop-sheets[0].node.offsetTop:old.offsetTop+old.offsetHeight*fraction;
      for(const s of sheets)if(s.near)paint(s,engine);
    }
    function setZoom(i){
      if(!sheets.length)return;
      zoom=Math.min(zooms.length-1,Math.max(0,i));
      sizeToView();sync();
    }
    function key(e) {
      if(e.altKey||e.ctrlKey||e.metaKey)return;
      const actions={ArrowLeft:()=>go(current-1),ArrowRight:()=>go(current+1),
        Home:()=>go(0),End:()=>go(sheets.length-1),
        '+':()=>setZoom(zoom+1),'=':()=>setZoom(zoom+1),'-':()=>setZoom(zoom-1),'0':()=>setZoom(2)};
      if(Object.prototype.hasOwnProperty.call(actions,e.key)){
        e.preventDefault();actions[e.key]();
      }
    }
    sync();
    leave.addEventListener('click',dismiss,{signal});
    dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()},{signal});
    // A close event is queued. Back and Forward can reopen the same dialog first.
    dialog.addEventListener('close',()=>{if(!dialog.open)clear()},{signal});
    dialog.addEventListener('keydown',key,{signal});
    prev.addEventListener('click',()=>go(current-1),{signal});
    after.addEventListener('click',()=>go(current+1),{signal});
    zoomOut.addEventListener('click',()=>setZoom(zoom-1),{signal});
    zoomIn.addEventListener('click',()=>setZoom(zoom+1),{signal});
    fitButton.addEventListener('click',()=>setZoom(2),{signal});
    desk.addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(onScroll)},{passive:true,signal});
    document.documentElement.classList.add('reading-paper');
    dialog.showModal();
    desk.focus({preventScroll:true});
    async function start(){
      try {
        // The separate Mac preview embeds the same three files as local blob URLs.
        engine=await import(library.startsWith('blob:')?library:new URL(library,document.baseURI).href);
        if(signal.aborted)return;
        engine.GlobalWorkerOptions.workerSrc=new URL(worker,document.baseURI).href;
        loading=engine.getDocument({url:new URL(pub.pdf,document.baseURI).href,useWasm:false,isEvalSupported:false});
        const documentPDF=await loading.promise;
        if(signal.aborted)return;
        const pages=await Promise.all(Array.from({length:documentPDF.numPages},(_,i)=>documentPDF.getPage(i+1)));
        if(signal.aborted)return;
        for(const [index,page] of pages.entries()){
          const base=page.getViewport({scale:1});
          const node=document.createElement('section');
          node.className='paper-sheet';
          node.style.aspectRatio=base.width+'/'+base.height;
          node.setAttribute('aria-label', say('Page '+(index+1),'第 '+(index+1)+' 页'));
          node.dataset.sheet=String(index);
          stack.append(node);
          sheets.push({page,node,base,loaded:0,near:false,ticket:0});
        }
        note.hidden=true;
        desk.scrollTop=0;sizeToView();sync();
        observer=new IntersectionObserver(entries=>{
          for(const entry of entries){
            const s=sheets[Number(entry.target.dataset.sheet)];
            s.near=entry.isIntersecting;
            if(s.near)paint(s,engine);
            else if(s.loaded)release(s);
          }
        },{root:desk,rootMargin:'85% 0px'});
        sheets.forEach(s=>observer.observe(s.node));
        resize=new ResizeObserver(()=>{if(!sizeFrame)sizeFrame=requestAnimationFrame(sizeToView)});
        resize.observe(desk);
      } catch {
        if(signal.aborted)return;
        note.hidden=false;
        note.innerHTML=`${say('Unable to preview this document here.','此处无法预览。')} ${fallback()}`;
      }
    }
    start();
  };
})();

