const inputA = document.getElementById('inputA');
const inputB = document.getElementById('inputB');
const inputC = document.getElementById('inputC');

[inputA, inputB, inputC].forEach(el => el.addEventListener('input', updateEquation));

function fmt(n) {
  if (n === null || n === undefined || isNaN(n)) return '?';
  const r = parseFloat(n.toFixed(6));
  return r === Math.floor(r) ? r.toString() : r.toString();
}

function updateEquation() {
  const a = parseFloat(inputA.value);
  const b = parseFloat(inputB.value);
  const c = parseFloat(inputC.value);
  const eq = document.getElementById('eqText');
  if (isNaN(a) && isNaN(b) && isNaN(c)) {
    eq.innerHTML = 'f(x) = ax² + bx + c';
    return;
  }
  const av = isNaN(a) ? 'a' : a;
  const bv = isNaN(b) ? 'b' : b;
  const cv = isNaN(c) ? 'c' : c;

  let parts = [];
  if (av !== 0) parts.push(`<span>${av}</span>x²`);
  if (bv !== 0) {
    const sign = (typeof bv === 'number' && bv < 0) ? '' : (parts.length ? ' + ' : '');
    parts.push(`${sign}<span>${bv}</span>x`);
  }
  if (cv !== 0 || parts.length === 0) {
    const sign = (typeof cv === 'number' && cv < 0) ? '' : (parts.length ? ' + ' : '');
    parts.push(`${sign}<span>${cv}</span>`);
  }
  eq.innerHTML = 'f(x) = ' + (parts.join('') || '0');
}

function showError(msg) {
  const el = document.getElementById('errorMsg');
  el.textContent = msg;
  el.style.display = 'block';
}

function hideError() {
  document.getElementById('errorMsg').style.display = 'none';
}

function calculate() {
  hideError();
  const a = parseFloat(inputA.value);
  const b = parseFloat(inputB.value);
  const c = parseFloat(inputC.value);

  if (isNaN(a) || isNaN(b) || isNaN(c)) {
    showError('Por favor, preencha todos os coeficientes a, b e c.');
    return;
  }
  if (a === 0) {
    showError('O coeficiente "a" não pode ser zero — isso seria uma função linear, não quadrática.');
    return;
  }

  const delta = b * b - 4 * a * c;
  const vx = -b / (2 * a);
  const vy = -delta / (4 * a);
  const concavidade = a > 0 ? '⌣ Concavidade para cima' : '⌢ Concavidade para baixo';

  let rootsHTML = '';
  let deltaClass = '';
  let deltaStatus = '';
  let roots = [];

  if (delta > 0) {
    const x1 = (-b + Math.sqrt(delta)) / (2 * a);
    const x2 = (-b - Math.sqrt(delta)) / (2 * a);
    roots = [x1, x2];
    deltaClass = 'highlight-green';
    deltaStatus = `<span class="status-badge positive"><span class="dot"></span>Δ > 0 — Duas raízes reais distintas</span>`;
    rootsHTML = `
      <div class="root-item"><span class="root-label">x₁</span><span style="color:var(--green)">${fmt(x1)}</span></div>
      <div class="root-item"><span class="root-label">x₂</span><span style="color:var(--accent2)">${fmt(x2)}</span></div>`;
  } else if (delta === 0) {
    const x1 = -b / (2 * a);
    roots = [x1, x1];
    deltaClass = 'highlight-yellow';
    deltaStatus = `<span class="status-badge zero"><span class="dot"></span>Δ = 0 — Uma raiz real dupla</span>`;
    rootsHTML = `<div class="root-item"><span class="root-label">x</span><span style="color:var(--accent)">${fmt(x1)}</span></div>`;
  } else {
    deltaClass = 'highlight-red';
    deltaStatus = `<span class="status-badge negative"><span class="dot"></span>Δ < 0 — Sem raízes reais</span>`;
    const re = -b / (2 * a);
    const im = Math.sqrt(-delta) / (2 * a);
    rootsHTML = `
      <div class="root-item"><span class="root-label">x₁</span><span style="color:var(--muted)">${fmt(re)} + ${fmt(im)}i</span></div>
      <div class="root-item"><span class="root-label">x₂</span><span style="color:var(--muted)">${fmt(re)} − ${fmt(im)}i</span></div>`;
  }

  document.getElementById('resultsContent').innerHTML = `
    <div class="result-full ${deltaClass} pop">
      <div class="res-label">Discriminante (Δ)</div>
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
        <div class="roots-display" style="font-size:1.6rem">${deltaStatus.includes('green') ? '<span style="color:var(--green)">' : deltaStatus.includes('yellow') ? '<span style="color:var(--accent)">' : '<span style="color:var(--red)">'}Δ = ${fmt(delta)}</span></div>
        ${deltaStatus}
      </div>
    </div>

    <div class="result-full pop" style="animation-delay:0.05s">
      <div class="res-label">Raízes da Equação</div>
      <div class="roots-display">${rootsHTML}</div>
    </div>

    <div class="results-grid">
      <div class="result-block highlight-blue pop" style="animation-delay:0.1s">
        <div class="res-label">Vértice (Xᵥ, Yᵥ)</div>
        <div class="res-value blue">(${fmt(vx)}, ${fmt(vy)})</div>
      </div>
      <div class="result-block highlight-yellow pop" style="animation-delay:0.15s">
        <div class="res-label">Eixo de Simetria</div>
        <div class="res-value yellow">x = ${fmt(vx)}</div>
      </div>
    </div>

    <div class="info-row">
      <div class="info-block pop" style="animation-delay:0.18s">
        <div class="ib-label">Concavidade</div>
        <div class="ib-value" style="font-size:0.9rem;font-family:'DM Mono',monospace">${concavidade}</div>
      </div>
      <div class="info-block pop" style="animation-delay:0.21s">
        <div class="ib-label">Valor Mínimo / Máximo</div>
        <div class="ib-value">${a > 0 ? 'Mín' : 'Máx'} = ${fmt(vy)}</div>
      </div>
      <div class="info-block pop" style="animation-delay:0.24s">
        <div class="ib-label">f(0) = c</div>
        <div class="ib-value">${fmt(c)}</div>
      </div>
    </div>
  `;

  drawGraph(a, b, c, roots, vx, vy, delta);
}

function drawGraph(a, b, c, roots, vx, vy, delta) {
  const canvas = document.getElementById('graphCanvas');
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.offsetWidth;
  const H = 340;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.scale(dpr, dpr);

  const C = {
    bg: '#13161e',
    grid: '#1d2130',
    axis: '#252a38',
    text: '#6b7080',
    curve: '#e8e4d8',
    roots: '#6ae8a4',
    vertex: '#6a9ee8',
    zero: '#e86a9e',
  };

  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);

  const rangeX = Math.max(6, Math.abs(vx) + 5, ...roots.filter(r => isFinite(r)).map(r => Math.abs(r) + 3));
  const xMin = vx - rangeX;
  const xMax = vx + rangeX;

  const samples = 200;
  const yVals = [];
  for (let i = 0; i <= samples; i++) {
    const x = xMin + (xMax - xMin) * (i / samples);
    yVals.push(a * x * x + b * x + c);
  }
  const yMin = Math.min(...yVals) - 2;
  const yMax = Math.max(...yVals) + 2;

  const mx = 48, my = 24;
  const pw = W - mx * 2;
  const ph = H - my * 2;

  function toCanvas(x, y) {
    return {
      cx: mx + ((x - xMin) / (xMax - xMin)) * pw,
      cy: my + ((yMax - y) / (yMax - yMin)) * ph,
    };
  }

  // Grid
  const gridStep = Math.ceil((xMax - xMin) / 10);
  ctx.strokeStyle = C.grid;
  ctx.lineWidth = 1;
  for (let gx = Math.ceil(xMin); gx <= xMax; gx += gridStep) {
    const { cx } = toCanvas(gx, 0);
    ctx.beginPath(); ctx.moveTo(cx, my); ctx.lineTo(cx, H - my); ctx.stroke();
  }
  const gridStepY = Math.ceil((yMax - yMin) / 8);
  for (let gy = Math.ceil(yMin); gy <= yMax; gy += gridStepY) {
    const { cy } = toCanvas(0, gy);
    ctx.beginPath(); ctx.moveTo(mx, cy); ctx.lineTo(W - mx, cy); ctx.stroke();
  }

  // Axes
  ctx.strokeStyle = C.axis;
  ctx.lineWidth = 1.5;
  const { cy: yCy } = toCanvas(0, 0);
  const { cx: xCx } = toCanvas(0, 0);
  if (yCy >= my && yCy <= H - my) {
    ctx.beginPath(); ctx.moveTo(mx, yCy); ctx.lineTo(W - mx, yCy); ctx.stroke();
  }
  if (xCx >= mx && xCx <= W - mx) {
    ctx.beginPath(); ctx.moveTo(xCx, my); ctx.lineTo(xCx, H - my); ctx.stroke();
  }

  // Axis labels
  ctx.fillStyle = C.text;
  ctx.font = '10px DM Mono, monospace';
  ctx.textAlign = 'center';
  for (let gx = Math.ceil(xMin); gx <= xMax; gx += gridStep) {
    if (gx === 0) continue;
    const { cx, cy: yy } = toCanvas(gx, 0);
    const ly = (yy >= my && yy <= H - my) ? yy + 14 : H - my + 14;
    ctx.fillText(gx, cx, ly);
  }
  ctx.textAlign = 'right';
  for (let gy = Math.ceil(yMin); gy <= yMax; gy += gridStepY) {
    if (gy === 0) continue;
    const { cy, cx: xx } = toCanvas(0, gy);
    if (cy >= my && cy <= H - my) {
      const lx = (xx >= mx && xx <= W - mx) ? xx - 6 : mx - 6;
      ctx.fillText(gy, lx, cy + 4);
    }
  }

  // Curve
  const grad = ctx.createLinearGradient(mx, 0, W - mx, 0);
  grad.addColorStop(0, 'rgba(255,255,255,0.2)');
  grad.addColorStop(0.5, '#e8e4d8');
  grad.addColorStop(1, 'rgba(255,255,255,0.2)');

  ctx.strokeStyle = grad;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  let first = true;
  for (let i = 0; i <= samples; i++) {
    const x = xMin + (xMax - xMin) * (i / samples);
    const y = a * x * x + b * x + c;
    const { cx, cy } = toCanvas(x, y);
    if (cy < my - 40 || cy > H - my + 40) { first = true; continue; }
    first ? ctx.moveTo(cx, cy) : ctx.lineTo(cx, cy);
    first = false;
  }
  ctx.stroke();

  // Roots
  if (delta >= 0) {
    roots.forEach(r => {
      if (!isFinite(r)) return;
      const { cx, cy } = toCanvas(r, 0);
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#6ae8a4';
      ctx.fill();
      ctx.strokeStyle = C.bg;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#6ae8a4';
      ctx.font = 'bold 10px DM Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(fmt(r), cx, cy - 10);
    });
  }

  // Vertex
  const { cx: vcx, cy: vcy } = toCanvas(vx, vy);
  if (vcx >= mx && vcx <= W - mx && vcy >= my && vcy <= H - my) {
    ctx.beginPath();
    ctx.arc(vcx, vcy, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#6a9ee8';
    ctx.fill();
    ctx.strokeStyle = C.bg;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#6a9ee8';
    ctx.font = 'bold 10px DM Mono, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`V(${fmt(vx)}, ${fmt(vy)})`, vcx + 10, vcy + 4);
  }

  // f(0) point
  const { cx: zcx, cy: zcy } = toCanvas(0, c);
  if (zcx >= mx && zcx <= W - mx && zcy >= my && zcy <= H - my) {
    ctx.beginPath();
    ctx.arc(zcx, zcy, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#e86a9e';
    ctx.fill();
    ctx.strokeStyle = C.bg;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

// Draw empty graph on load
window.addEventListener('load', () => {
  const canvas = document.getElementById('graphCanvas');
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.offsetWidth;
  const H = 340;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.scale(dpr, dpr);
  ctx.fillStyle = '#13161e';
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = '#1d2130';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 10; i++) {
    const x = 48 + (W - 96) * (i / 10);
    ctx.beginPath(); ctx.moveTo(x, 24); ctx.lineTo(x, H - 24); ctx.stroke();
  }
  for (let i = 0; i <= 8; i++) {
    const y = 24 + (H - 48) * (i / 8);
    ctx.beginPath(); ctx.moveTo(48, y); ctx.lineTo(W - 48, y); ctx.stroke();
  }
  ctx.strokeStyle = '#252a38';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(48, H / 2); ctx.lineTo(W - 48, H / 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(W / 2, 24); ctx.lineTo(W / 2, H - 24); ctx.stroke();

  ctx.fillStyle = '#3a3f50';
  ctx.font = '13px DM Serif Display, serif';
  ctx.textAlign = 'center';
  ctx.fillText('insira os coeficientes para ver o gráfico', W / 2, H / 2 - 10);
  ctx.font = '11px DM Mono, monospace';
  ctx.fillStyle = '#2d3140';
  ctx.fillText('f(x) = ax² + bx + c', W / 2, H / 2 + 14);
});

window.addEventListener('resize', () => {
  const a = parseFloat(inputA.value);
  const b = parseFloat(inputB.value);
  const c = parseFloat(inputC.value);
  if (!isNaN(a) && !isNaN(b) && !isNaN(c) && a !== 0) {
    const delta = b * b - 4 * a * c;
    const vx = -b / (2 * a);
    const vy = -delta / (4 * a);
    let roots = [];
    if (delta >= 0) {
      roots = [(-b + Math.sqrt(delta)) / (2 * a), (-b - Math.sqrt(delta)) / (2 * a)];
    }
    drawGraph(a, b, c, roots, vx, vy, delta);
  }
});
