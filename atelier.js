/* Di Yao — the worktable
   A paper joint turns inside the cuff. The needle and slack thread are drawn
   for each pose. Only the small area around the stitch needs a paint pass. */
'use strict';

function mountAtelier(scene, signal, labels) {
  const img = scene.querySelector('img');
  const canvas = scene.querySelector('canvas');
  const control = scene.parentElement.querySelector('.motion');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let stopped = reduce.matches || document.documentElement.dataset.motion === 'off';
  let inView = false, previous = 0, elapsed = 0, frame = 0, lastPaint = -1;
  let ctx;
  const setLabel = () => {
    control.setAttribute('aria-label', stopped ? labels[1] : labels[0]);
    control.title = control.getAttribute('aria-label');
    control.classList.toggle('paused', stopped);
  };
  setLabel();

  // Local coordinates are three units per pixel on the scanned artwork.
  const path = s => new Path2D(s);
  const arm = path(`M217 977 Q226 942 225 887 Q223 860 230 841
    L383 431 L420 222 Q423 194 454 178 L550 112 Q564 102 590 107
    L669 123 Q686 126 705 146 L741 176 Q766 182 761 196
    Q754 215 742 224 L722 207 L701 192 L664 163 L576 150 L535 176
    L575 163 Q590 159 602 163 L677 184 Q700 190 721 210 L754 238
    Q766 251 750 257 Q735 261 718 253 L666 223 L721 261
    Q735 281 711 281 L642 257 L591 236 L546 259 Q566 252 594 255
    L639 260 L688 282 Q693 301 663 299 L652 298 L631 320 L595 380
    Q577 409 540 434 L480 479 L427 810 Q300 911 217 977Z`);
  const back = path(`M265 710 L327 511 400 155 565 77 722 96 811 196 826 300
    745 385 654 493 560 600 452 678 Q389 709 265 710Z`);
  const tunnel = path(`M169 987 Q226 785 271 709 C341 701 379 677 449 672
    Q521 747 565 819 L390 978 L179 997Z`);
  const cuff = path(`M135 966 Q171 1009 214 977 Q391 840 462 788
    Q511 765 502 737 Q560 734 571 842 Q575 923 505 962 L347 1023
    Q248 1060 171 1056 Q127 1049 135 966Z`);
  const mouth = path(`M-480 -980 L-480 660 150 830 160 983 181 1012
    331 960 494 853 647 819 1650 1422 2120 -1060Z`);
  const threadPatch = path(`M706 246 L729 242 820 404 950 596 1019 692
    1110 811 1160 872 1144 883 1089 819 1000 698 931 602 799 410Z`);
  const cut = (g, shape, draw) => {
    g.save();
    g.clip(shape);
    draw();
    g.restore();
  };
  const study = (g, x=0, y=0) => {
    g.drawImage(img, 800,220,420,380, x,y,1260,1140);
  };
  const layer = () => {
    const sheet = document.createElement('canvas');
    sheet.width = canvas.width;
    sheet.height = canvas.height;
    const g = sheet.getContext('2d');
    g.setTransform(sheet.width/1260,0,0,sheet.height/1140,0,0);
    g.imageSmoothingQuality = 'high';
    return sheet;
  };
  let ground, paper, sleeve;

  function prepare() {
    // All parts use the same local source. No reads of the browser canvas
    // are required, so the animation also works when opened directly on disk.
    const k = Math.min(2, Math.max(1, devicePixelRatio || 1));
    canvas.width = Math.round(420*k);
    canvas.height = Math.round(380*k);
    ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(canvas.width/1260,0,0,canvas.height/1140,0,0);
    ground = layer();
    const g = ground.getContext('2d');
    cut(g, threadPatch, () => {
      study(g, -29, 3);
      g.save();
      g.beginPath();
      g.rect(898,554,265,321);
      g.clip();
      study(g, 27, 0);
      g.restore();
      g.beginPath();
      g.rect(660,200,192,238);
      g.clip();
      study(g, -34, 23);
    });
    cut(g, back, () => {
      g.drawImage(img, 470,30,225,230, 235,35,605,685);
    });
    cut(g, tunnel, () => {
      g.drawImage(img, 1000,434,34,41, 154,657,426,346);
      const shade = g.createLinearGradient(360,680,359,875);
      shade.addColorStop(0,'rgba(44,57,78,.2)');
      shade.addColorStop(1,'rgba(12,21,39,.93)');
      g.fillStyle = shade;
      g.fillRect(150,650,425,395);
    });
    paper = layer();
    const p = paper.getContext('2d');
    const innerArm = path('M201 1040 L226 859 L257 799 424 785 379 1030Z');
    cut(p,innerArm, () => {
      p.drawImage(img, 908,422,28,47, 176,772,270,334);
    });
    cut(p, arm, () => study(p));
    sleeve = layer();
    const s = sleeve.getContext('2d');
    cut(s, cuff, () => study(s));
    control.hidden = false;
    paint(0);
    start();
  }

  const ease = v => v*v*v*(10+v*(-15+6*v));
  const sweep = (v,from,to) => ease(Math.min(1, Math.max(0, (v-from)/(to-from))));
  function paint(time) {
    // A long return and a short pull, followed by a rest. Consecutive
    // stitches vary in speed and in the amount of thread left hanging.
    const t = time % 7840;
    const first = t < 3410;
    const f = first ? t/3410 : (t-3410)/4430;
    const close = sweep(f,.045,.477) - sweep(f,.52,.849);
    const dip = sweep(f,.37,.49) - sweep(f,.5,.616);
    const pull = sweep(f,.63,.835)-sweep(f,.835,.983);
    const turn = (53.5*close + 1.7*dip - 2*pull) * Math.PI/180;
    const ex = 319 + 25*close + 8*dip, ey = 891 - 4*close;
    const cos = Math.cos(turn), sin = Math.sin(turn);
    const hx = ex + 399*cos + 638*sin, hy = ey + 399*sin - 638*cos;
    const endX = 1153, endY = 875;
    const dx = endX-hx, dy = endY-hy;
    const arc = Math.max(0, Math.sin(Math.PI*close*.92));
    const slack = (first ? 140 : 112) * arc;
    const sag = 42 + (first ? 87 : 101)*arc;
    const cx = hx + dx*.33 - slack - 14;
    const cy = hy + dy*.35 + sag*.16;
    ctx.clearRect(0,0,1260,1140);
    ctx.drawImage(ground,0,0,1260,1140);

    // Silk loop. Gravity bends the return strand as tension is released.
    ctx.save();
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx,hy);
    ctx.bezierCurveTo(cx,cy,hx+dx*.7-slack*.36-6,hy+dy*.68+sag*arc,endX,endY);
    ctx.lineWidth = 9;
    ctx.strokeStyle = '#aa2019';
    ctx.stroke();
    ctx.strokeStyle = '#ed4d35';
    ctx.lineWidth = 4;
    ctx.stroke();
    // The needle points into the fabric when the wrist comes down.
    const a = Math.atan2(dy,dx) - (1-close)*1.57;
    const reach = 58 - dip*7;
    ctx.translate(hx,hy);
    ctx.rotate(a);
    ctx.fillStyle = '#4f4b46';
    ctx.beginPath();
    ctx.moveTo(-5,-3); ctx.lineTo(reach,0); ctx.lineTo(-5,3);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d9d9cf';
    ctx.beginPath(); ctx.moveTo(-5,-2); ctx.lineTo(reach,0); ctx.lineTo(-5,0);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(319,891);
    ctx.rotate(turn*.49);
    ctx.translate(-319,-891);
    ctx.clip(mouth);
    ctx.translate(319,891);
    ctx.rotate(-turn*.49);
    ctx.translate(-319,-891);
    ctx.translate(ex,ey);
    ctx.rotate(turn);
    ctx.translate(-319,-891);
    ctx.drawImage(paper,0,0,1260,1140);
    ctx.restore();
    ctx.save();
    ctx.translate(319,891);
    ctx.rotate(turn*.49);
    ctx.translate(-319,-891);
    ctx.drawImage(sleeve,0,0,1260,1140);
    ctx.restore();
  }
  function tick(now) {
    frame = 0;
    if (stopped || !inView || document.hidden || signal.aborted) return;
    if (previous) elapsed += Math.min(68,now-previous);
    previous = now;
    if (now-lastPaint>33) {
      paint(elapsed);
      lastPaint = now;
    }
    frame = requestAnimationFrame(tick);
  }
  function halt() {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
  }
  function start() {
    if (!ctx || !inView || document.hidden || stopped || signal.aborted) return halt();
    if (!frame) frame = requestAnimationFrame(tick);
  }
  const watched = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    start();
  });
  watched.observe(scene);
  document.addEventListener('visibilitychange', start, {signal});
  control.addEventListener('click', () => {
    stopped = !stopped;
    document.documentElement.dataset.motion = stopped ? 'off' : 'on';
    setLabel();
    start();
  },{signal});
  reduce.addEventListener('change', () => {
    stopped = reduce.matches;
    setLabel();
    start();
  },{signal});
  signal.addEventListener('abort', () => {
    halt();
    watched.disconnect();
  },{once:true});
  if (img.complete && img.naturalWidth) prepare();
  else img.addEventListener('load', prepare, {once:true,signal});
}
