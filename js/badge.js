const stage = document.querySelector('.lanyard');
const card = stage.querySelector('.badge');
const strap = stage.querySelector('#strap');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const limit = (value, max) => Math.max(-max, Math.min(max, value));

let x = 0, y = 0, vx = 0, vy = 0;
let twist = 0, spin = 0;
let drag = null;
let frame = 0, lastTime = 0;

function paint() {
  const scale = stage.clientWidth / 440;
  const swing = -x * .085;
  const angle = limit(twist, 71) - 9;
  const bend = limit(-vx * .05 + y * .48, 72);
  const end = 125 + y;
  strap.setAttribute('d', `M220 -8 C${200 + bend} ${end * .42} ${220 + x + bend} ${end * .75} ${220 + x} ${end}`);
  card.style.transform = `translate3d(${x * scale}px,${y * scale}px,0) perspective(900px) rotateZ(${swing - 3}deg) rotateY(${angle}deg) rotateX(${limit(-vy * .025, 19)}deg)`;
  card.style.setProperty('--shine', (50 + angle * .83) + '%');
  card.style.boxShadow = `${-x * .12}px 6cqw 10cqw -3cqw #0004, 0 1px 3px #0003`;
}

function swingFrame(now) {
  const dt = Math.min((now - lastTime) / 1000, .032);
  lastTime = now;
  const rise = -x * x / 430;
  vx -= (28 * x + 2.65 * vx) * dt;
  vy -= (96 * (y - rise) + 9 * vy) * dt;
  spin += (vx * .95 - 39 * twist - 3.6 * spin) * dt;
  x += vx * dt;
  y += vy * dt;
  twist += spin * dt;
  if (Math.abs(x) > 124) {
    x = limit(x, 124);
    vx *= -.42;
  }
  paint();
  if (Math.hypot(x, y, vx, vy, twist, spin) < .1) reset();
  else frame = requestAnimationFrame(swingFrame);
}

function reset() {
  cancelAnimationFrame(frame);
  drag = null;
  x = y = vx = vy = twist = spin = 0;
  paint();
}

function release() {
  cancelAnimationFrame(frame);
  drag = null;
  lastTime = performance.now();
  frame = requestAnimationFrame(swingFrame);
}

function toss() {
  if (reduced.matches || drag) return;
  vx = -430;
  vy = -220;
  spin = 285;
  release();
}

card.addEventListener('pointerdown', event => {
  if (reduced.matches || drag || event.button !== 0) return;
  cancelAnimationFrame(frame);
  card.setPointerCapture(event.pointerId);
  drag = {id:event.pointerId, left:event.clientX, top:event.clientY, x, y, time:event.timeStamp};
  vx = vy = spin = 0;
});

card.addEventListener('pointermove', event => {
  if (drag?.id !== event.pointerId) return;
  const scale = 440 / stage.clientWidth;
  const dt = Math.max(.012, (event.timeStamp - drag.time) / 1000);
  const nextX = limit(drag.x + (event.clientX - drag.left) * scale, 120);
  const nextY = Math.max(-100, Math.min(36 - nextX * nextX / 360, drag.y + (event.clientY - drag.top) * scale));
  vx = .45 * vx + .55 * limit((nextX - x) / dt, 780);
  vy = .45 * vy + .55 * limit((nextY - y) / dt, 600);
  x = nextX;
  y = nextY;
  twist = x * .26 + vx * .018;
  drag.time = event.timeStamp;
  paint();
});

card.addEventListener('lostpointercapture', event => {
  if (drag?.id !== event.pointerId) return;
  if (event.timeStamp - drag.time > 90) vx = vy = 0;
  spin = vx * .55;
  release();
});

card.addEventListener('click', event => {
  if (!event.detail) toss();
});

reduced.addEventListener('change', reset);
new ResizeObserver(paint).observe(stage);
toss();
