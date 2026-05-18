// Sanrio Crane Game — game.js

const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const W = cv.width, H = cv.height;
const RAIL = 46, FLOOR = H - 34, DROP_SPD = 5, RISE_SPD = 7;

let credits = 3, score = 0;
let clawX = W / 2, clawY = RAIL;
let open = true, gripped = null;
let phase = 'idle', dropTgt = FLOOR - 20;

// --- Draw Hello Kitty ---
function hk(ctx, cx, cy, s) {
  const w = s, h = s * 1.1;
  // body
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.ellipse(cx, cy + h * .1, w * .55, h * .52, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#222'; ctx.lineWidth = 1.2; ctx.stroke();
  // ears
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.ellipse(cx - w * .3, cy - h * .36, w * .18, h * .24, -.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx + w * .3, cy - h * .36, w * .18, h * .24, .2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // inner ears
  ctx.fillStyle = '#f9b';
  ctx.beginPath(); ctx.ellipse(cx - w * .28, cy - h * .38, w * .09, h * .13, -.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx + w * .28, cy - h * .38, w * .09, h * .13, .2, 0, Math.PI * 2); ctx.fill();
  // eyes
  ctx.fillStyle = '#111';
  ctx.beginPath(); ctx.arc(cx - w * .16, cy + h * .02, w * .04, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + w * .16, cy + h * .02, w * .04, 0, Math.PI * 2); ctx.fill();
  // nose
  ctx.fillStyle = '#f88';
  ctx.beginPath(); ctx.arc(cx, cy + h * .12, w * .055, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#f66'; ctx.lineWidth = .8; ctx.stroke();
  // smile
  ctx.strokeStyle = '#222'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(cx - w * .09, cy + h * .2); ctx.quadraticCurveTo(cx, cy + h * .25, cx + w * .09, cy + h * .2); ctx.stroke();
  // bow
  ctx.fillStyle = '#f33';
  const bx = cx + w * .38, by = cy - h * .42;
  ctx.beginPath();
  ctx.moveTo(bx, by);
  ctx.bezierCurveTo(bx - w * .12, by - h * .1, bx - w * .18, by + h * .08, bx, by + h * .06);
  ctx.bezierCurveTo(bx + w * .18, by + h * .08, bx + w * .12, by - h * .1, bx, by);
  ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(bx, by + h * .02, w * .04, 0, Math.PI * 2); ctx.fill();
}

// --- Draw Kuromi ---
function kuromi(ctx, cx, cy, s) {
  const w = s, h = s * 1.1;
  // white body base
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.ellipse(cx, cy + h * .1, w * .54, h * .5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#222'; ctx.lineWidth = 1.2; ctx.stroke();
  // dark ears
  ctx.fillStyle = '#2a2a2a';
  ctx.beginPath(); ctx.ellipse(cx - w * .28, cy - h * .3, w * .22, h * .3, -.15, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx + w * .28, cy - h * .3, w * .22, h * .3, .15, 0, Math.PI * 2); ctx.fill();
  // white inner ears
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.ellipse(cx - w * .28, cy - h * .3, w * .1, h * .15, -.15, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx + w * .28, cy - h * .3, w * .1, h * .15, .15, 0, Math.PI * 2); ctx.fill();
  // dark hood face
  ctx.fillStyle = '#2a2a2a';
  ctx.beginPath(); ctx.ellipse(cx, cy, w * .52, h * .42, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#444'; ctx.lineWidth = 1; ctx.stroke();
  // purple skull on hood
  ctx.fillStyle = '#c060d0';
  ctx.beginPath(); ctx.arc(cx, cy - h * .08, w * .09, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#222'; ctx.lineWidth = .8; ctx.stroke();
  // pink blush
  ctx.fillStyle = '#ff4488';
  ctx.beginPath(); ctx.arc(cx - w * .2, cy + h * .05, w * .09, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + w * .2, cy + h * .05, w * .09, 0, Math.PI * 2); ctx.fill();
  // eyes (white + pupil)
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(cx - w * .14, cy - h * .04, w * .07, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + w * .14, cy - h * .04, w * .07, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#111';
  ctx.beginPath(); ctx.arc(cx - w * .14, cy - h * .03, w * .04, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + w * .14, cy - h * .03, w * .04, 0, Math.PI * 2); ctx.fill();
  // fang smile
  ctx.strokeStyle = '#fff'; ctx.lineWidth = .9;
  ctx.beginPath(); ctx.moveTo(cx - w * .08, cy + h * .15); ctx.lineTo(cx, cy + h * .18); ctx.lineTo(cx + w * .08, cy + h * .15); ctx.stroke();
  // purple bow
  ctx.fillStyle = '#800080';
  const bx = cx + w * .4, by = cy - h * .38;
  ctx.beginPath();
  ctx.moveTo(bx, by);
  ctx.bezierCurveTo(bx - w * .12, by - h * .1, bx - w * .18, by + h * .08, bx, by + h * .06);
  ctx.bezierCurveTo(bx + w * .18, by + h * .08, bx + w * .12, by - h * .1, bx, by);
  ctx.fill();
  ctx.fillStyle = '#cc88ff'; ctx.beginPath(); ctx.arc(bx, by + h * .02, w * .04, 0, Math.PI * 2); ctx.fill();
}

// --- Plushie types ---
const TYPES = [
  { name: 'Hello Kitty', draw: hk,     bc: '#ffccdd' },
  { name: 'Kuromi',      draw: kuromi, bc: '#e8d0ff' },
];

// --- Spawn plushies ---
function makePlushies() {
  const arr = [];
  const cols = 6;
  for (let i = 0; i < 12; i++) {
    const t = TYPES[i % 2];
    arr.push({
      ...t,
      x: 44 + (i % cols) * 68 + Math.random() * 14 - 7,
      y: FLOOR - 28 - Math.floor(i / cols) * 64 - Math.random() * 8,
      r: 26,
      alive: true,
    });
  }
  return arr;
}

let plushies = makePlushies();

// --- Draw background ---
function drawBg() {
  ctx.fillStyle = '#160830'; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) {
    const sx = (i * 139) % W, sy = 8 + (i * 61) % (FLOOR - 60);
    ctx.fillStyle = `rgba(255,255,255,${.08 + .12 * (i % 3)})`;
    ctx.beginPath(); ctx.arc(sx, sy, 1, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#b07fd4'; ctx.fillRect(0, RAIL - 5, W, 7);
  ctx.fillStyle = '#21083e'; ctx.fillRect(0, FLOOR, W, H - FLOOR);
  ctx.strokeStyle = '#b07fd4'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, FLOOR); ctx.lineTo(W, FLOOR); ctx.stroke();
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = 'rgba(176,127,212,.12)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(i * 90, RAIL); ctx.lineTo(i * 90, FLOOR); ctx.stroke();
  }
}

// --- Draw a plushie ---
function drawPlushie(p) {
  if (!p.alive) return;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 4;
  ctx.fillStyle = p.bc;
  ctx.beginPath(); ctx.ellipse(p.x, p.y + p.r - 4, p.r * 1.1, p.r * .5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  p.draw(ctx, p.x, p.y, p.r);
  ctx.restore();
}

// --- Draw claw ---
function drawClaw() {
  const cx = clawX, cy = clawY;
  ctx.strokeStyle = '#c9a0dcaa'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(cx, RAIL); ctx.lineTo(cx, cy - 16); ctx.stroke();
  ctx.fillStyle = '#d4c0f0';
  ctx.beginPath(); ctx.roundRect(cx - 16, cy - 16, 32, 16, 4); ctx.fill();
  ctx.strokeStyle = '#9060c0'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#c0a0e0';
  ctx.beginPath(); ctx.rect(cx - 3, cy - 16, 6, 6); ctx.fill();
  const sp = open ? 20 : 7;
  ctx.strokeStyle = '#b07fd4'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx - 9, cy); ctx.quadraticCurveTo(cx - sp, cy + 10, cx - sp + 4, cy + 22); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + 9, cy); ctx.quadraticCurveTo(cx + sp, cy + 10, cx + sp - 4, cy + 22); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy + 22); ctx.stroke();
  if (gripped) { gripped.x = cx; gripped.y = cy + 32; drawPlushie(gripped); }
}

function draw() {
  ctx.clearRect(0, 0, W, H);
  drawBg();
  plushies.forEach(drawPlushie);
  drawClaw();
}

// --- Game loop ---
function tick() {
  if (phase === 'dropping') {
    clawY += DROP_SPD;
    const hit = plushies.find(p => p.alive && Math.abs(p.x - clawX) < 34 && Math.abs(p.y - clawY) < 38);
    if (hit || clawY >= dropTgt) {
      open = false;
      if (hit && Math.random() < .65) {
        gripped = hit; hit.alive = false;
        setMsg('Got ' + hit.name + '! Rising!');
      } else {
        setMsg('Missed! Try again...');
      }
      phase = 'rising';
    }
  } else if (phase === 'rising') {
    clawY -= RISE_SPD;
    if (clawY <= RAIL) {
      clawY = RAIL;
      if (gripped) {
        score++;
        addTray(gripped);
        setMsg('You caught ' + gripped.name + '! Score: ' + score);
        gripped = null;
      } else {
        setMsg('No grab this time. Try again!');
      }
      open = true; phase = 'idle';
      setBtns(true);
    }
  }
  draw();
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// --- Helpers ---
function setMsg(t) { document.getElementById('msgbox').textContent = t; }
function updCred()  { document.getElementById('cred').textContent = 'Credits: ' + credits; }
function setBtns(e) { ['bleft','bright','bdrop'].forEach(id => { document.getElementById(id).disabled = !e; }); }
function addTray(p) {
  const d = document.createElement('div');
  d.className = 'pill';
  d.textContent = p.name;
  document.getElementById('tray').appendChild(d);
}

// --- Controls ---
document.getElementById('bcoin').addEventListener('click', () => {
  credits++; updCred(); setMsg('Coin in! Move claw, then drop!'); setBtns(true);
});
document.getElementById('bleft').addEventListener('click', () => {
  if (phase !== 'idle') return; clawX = Math.max(28, clawX - 32);
});
document.getElementById('bright').addEventListener('click', () => {
  if (phase !== 'idle') return; clawX = Math.min(W - 28, clawX + 32);
});
document.getElementById('bdrop').addEventListener('click', () => {
  if (phase !== 'idle') return;
  if (credits <= 0) { setMsg('No credits! Press +Coin first.'); return; }
  credits--; updCred(); phase = 'dropping'; open = true;
  const near = plushies.filter(p => p.alive && Math.abs(p.x - clawX) < 52);
  dropTgt = near.length ? Math.min(...near.map(p => p.y + p.r)) : FLOOR - 22;
  setBtns(false); setMsg('Dropping...');
});

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft')  document.getElementById('bleft').click();
  if (e.key === 'ArrowRight') document.getElementById('bright').click();
  if (e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); document.getElementById('bdrop').click(); }
});

setBtns(true);