(function() {
'use strict';

const wrap = document.querySelector('.canvas-wrap'), canvas = document.getElementById('mixCanvas');
if (!wrap || !canvas) return;

const css = document.createElement('style');
css.textContent = `
  .canvas-wrap{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
  .stir-fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
  .canvas-wrap .knife{z-index:2}
  .canvas-wrap .knife.following{animation:none!important;opacity:.96!important;left:var(--x)!important;top:var(--y)!important;right:auto!important;transform:translate(-25%,-50%) rotate(var(--a))!important}
  .image-stage canvas{touch-action:manipulation}
  @media(min-width:1001px){.canvas-wrap{height:clamp(340px,52vh,460px)}}
  @media(max-width:740px){.canvas-wrap{width:min(92vw,58vh,560px)}}
`;
document.head.appendChild(css);

const fx = document.createElement('canvas');
fx.className = 'stir-fx';
fx.setAttribute('aria-hidden', 'true');
wrap.insertBefore(fx, canvas);

const ctx = fx.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

let id = null, last = null, travel = 0, raf = 0, idle = 0, rect = null, buzzed = false;
const hasPaint = () => parseFloat(document.getElementById('dropCount').textContent) > 0;
const combine = (e) => canvas.dispatchEvent(new PointerEvent(e.type, { pointerId: e.pointerId, clientX: e.clientX, clientY: e.clientY, isPrimary: true, bubbles: true }));

['pointerdown', 'pointermove', 'pointerup'].forEach(type => wrap.addEventListener(type, e => { if (!e.isPrimary) e.stopPropagation(); }, true));

function fade() {
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = 'rgba(0,0,0,.05)';
  ctx.fillRect(0, 0, rect.width, rect.height);
  ctx.globalCompositeOperation = 'source-over';
  if (id !== null || ++idle < 70) raf = requestAnimationFrame(fade);
  else {
    ctx.clearRect(0, 0, rect.width, rect.height);
    raf = 0;
  }
}

function place(e, angle) {
  const lift = e.pointerType === 'touch' ? 44 : 0;
  knife.style.setProperty('--x', (e.clientX - rect.left) + 'px');
  knife.style.setProperty('--y', (e.clientY - rect.top - lift) + 'px');
  knife.style.setProperty('--a', angle + 'deg');
}

canvas.addEventListener('pointerdown', e => {
  if (!e.isTrusted || !e.isPrimary || !hasPaint()) return;
  id = e.pointerId;
  last = { x: e.clientX, y: e.clientY };
  travel = 0;
  buzzed = parseInt(blend.textContent, 10) >= 80;
  rect = canvas.getBoundingClientRect();
  const dpr = Math.min(devicePixelRatio || 1, 2);
  fx.width = rect.width * dpr;
  fx.height = rect.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  place(e, 20);
  knife.classList.add('following');
});

canvas.addEventListener('pointermove', e => {
  if (!e.isTrusted || e.pointerId !== id) return;
  const dx = e.clientX - last.x;
  const dy = e.clientY - last.y;
  const d = Math.hypot(dx, dy);
  if (d < 2) return;
  place(e, Math.max(-35, Math.min(35, dx * 3)));

  if (!calm) {
    const w = rect.width, h = rect.height;
    ctx.save();
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, Math.min(w, h) * .39, 0, Math.PI * 2);
    ctx.clip();
    ctx.lineCap = 'round';
    ctx.strokeStyle = document.getElementById('hexLabel').textContent;
    ctx.globalAlpha = .55;
    ctx.lineWidth = Math.max(24, w * .09);
    ctx.beginPath();
    ctx.moveTo(last.x - rect.left, last.y - rect.top);
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
    ctx.restore();
    idle = 0;
    if (!raf) raf = requestAnimationFrame(fade);
  }

  last = { x: e.clientX, y: e.clientY };
  travel += d;

  if (travel >= 40) {
    travel = 0;
    combine('pointerup');
    combine('pointerdown');
    if (!buzzed && parseInt(blend.textContent, 10) >= 80) {
      buzzed = true;
      if (navigator.vibrate) navigator.vibrate(30);
    }
  }
});

function end(e) {
  if (!e.isTrusted || e.pointerId !== id) return;
  id = null;
  idle = 0;
  knife.classList.remove('following', 'active');
  if (e.type === 'pointercancel') combine('pointerup');
}

canvas.addEventListener('pointerup', end);
canvas.addEventListener('pointercancel', end);

const picker = document.getElementById('imageCanvas');
if (picker) picker.ontouchend = null;

// gavin logic
const get = (k) => { try { return localStorage.getItem(k) } catch { return null } },
  put = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v) } catch { } },
  say = (ar, en) => {
    const el = document.getElementById('toast');
    el.textContent = document.documentElement.lang === 'ar' ? ar : en;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 2600);
  };

document.addEventListener('click', e => {
  const hit = s => e.target.closest(s);
  if (hit('#autoBtn')) put('cb-assisted', '1');
  if (hit('#clearBtn,#newChallenge,#startEndless,[data-endhex]')) put('cb-assisted', null);
  if (hit('#newChallenge,.nav-item[data-view="challenge"]')) put('cb-scored', null);
  if (hit('#scoreBtn')) {
    const key = new Date().toISOString().slice(0, 10) + document.getElementById('targetHex').textContent,
      daily = get('cb-mode') === 'daily';
    if (get('cb-assisted')) {
      e.stopPropagation();
      say('المطابقة التلقائية لا تُقيَّم. أفرغ الطبق وامزج بنفسك.', 'Auto-matched mixes are not scored. Clear and mix it yourself.');
    }
    else if (daily && get('cb-scored') === key) {
      e.stopPropagation();
      say('قيّمت هذا الهدف. اضغط "تحدٍ جديد".', 'Already scored. Press New challenge.');
    }
    else if (daily) put('cb-scored', key);
  }
}, true);

const showLab = () => {
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-lab'));
  document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === 'lab'));
  scrollTo({ top: 0 });
  dispatchEvent(new Event('resize'));
};

document.addEventListener('click', e => {
  if (e.target.closest('.nav-item[data-view="lab"]')) {
    e.stopPropagation();
    showLab();
  }
}, true);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !document.querySelector('dialog[open]')) {
    e.stopPropagation();
    showLab();
  }
}, true);

})();