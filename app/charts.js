// Nusantara Data — charts drawn with plain SVG, no library.
// Every chart is built from the data arrays in data.js.
const NS = 'http://www.w3.org/2000/svg';
const TEAL = '#0b3d3a';
const TEAL_SOFT = '#14655f';
const AMBER = '#e8a13a';
const AMBER_DEEP = '#b97a1c';
const MUTED = '#5c6a66';
const LINE = '#d9d2c2';

function el(tag, attrs, text) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs || {})) node.setAttribute(k, String(v));
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function fmt(n, digits = 1) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

// Vertical bar chart. series: [{year, value}], labelFn formats the value on top.
export function barChart(series, { width = 520, height = 260, unit = '', negative = false } = {}) {
  const padL = 44, padR = 10, padT = 26, padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const svg = el('svg', { class: 'chart', viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': 'Diagram batang' });
  const max = Math.max(...series.map(s => Math.abs(s.value))) * 1.08;
  const min = negative ? -max : 0;
  const zeroY = padT + innerH * (1 - (0 - min) / (max - min));
  const slot = innerW / series.length;
  const bw = Math.min(44, slot * 0.62);
  // gridlines
  for (const frac of [0, 0.5, 1]) {
    const y = padT + innerH * (1 - frac);
    svg.appendChild(el('line', { x1: padL, y1: y, x2: width - padR, y2: y, stroke: LINE, 'stroke-width': 1 }));
    const gridVal = min + (max - min) * frac;
    svg.appendChild(el('text', { x: padL - 6, y: y + 4, 'text-anchor': 'end', 'font-size': 11 }, fmt(gridVal, 0) + unit));
  }
  svg.appendChild(el('line', { x1: padL, y1: zeroY, x2: width - padR, y2: zeroY, stroke: MUTED, 'stroke-width': 1 }));
  series.forEach((s, i) => {
    const cx = padL + slot * i + slot / 2;
    const yTop = padT + innerH * (1 - (s.value - min) / (max - min));
    const y = s.value >= 0 ? yTop : zeroY;
    const h = Math.abs(yTop - zeroY);
    const fill = s.value < 0 ? '#b3372e' : (i === series.length - 1 ? AMBER : TEAL_SOFT);
    svg.appendChild(el('rect', { x: cx - bw / 2, y, width: bw, height: Math.max(h, 1), rx: 3, fill }));
    svg.appendChild(el('text', { x: cx, y: (s.value >= 0 ? yTop - 6 : zeroY + h + 14), 'text-anchor': 'middle', 'font-size': 12, class: 'bar-label' }, fmt(s.value, 2) + unit));
    svg.appendChild(el('text', { x: cx, y: height - 10, 'text-anchor': 'middle', 'font-size': 11 }, String(s.year)));
  });
  return svg;
}

// Line chart with dots and value labels. series: [{year, value}]
export function lineChart(series, { width = 520, height = 260, unit = '', digits = 2 } = {}) {
  const padL = 44, padR = 16, padT = 26, padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const svg = el('svg', { class: 'chart', viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': 'Diagram garis' });
  const vals = series.map(s => s.value);
  const lo = Math.min(...vals), hi = Math.max(...vals);
  const span = (hi - lo) || 1;
  const min = lo - span * 0.15, max = hi + span * 0.15;
  const x = i => padL + innerW * (i / (series.length - 1));
  const y = v => padT + innerH * (1 - (v - min) / (max - min));
  for (const frac of [0, 0.5, 1]) {
    const gy = padT + innerH * (1 - frac);
    svg.appendChild(el('line', { x1: padL, y1: gy, x2: width - padR, y2: gy, stroke: LINE, 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: padL - 6, y: gy + 4, 'text-anchor': 'end', 'font-size': 11 }, fmt(min + (max - min) * frac, 0) + unit));
  }
  const points = series.map((s, i) => `${x(i)},${y(s.value)}`).join(' ');
  svg.appendChild(el('polyline', { points, fill: 'none', stroke: TEAL, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
  series.forEach((s, i) => {
    svg.appendChild(el('circle', { cx: x(i), cy: y(s.value), r: 4.5, fill: AMBER, stroke: TEAL, 'stroke-width': 1.5 }));
    svg.appendChild(el('text', { x: x(i), y: y(s.value) - 10, 'text-anchor': 'middle', 'font-size': 12, class: 'bar-label' }, fmt(s.value, digits) + unit));
    svg.appendChild(el('text', { x: x(i), y: height - 10, 'text-anchor': 'middle', 'font-size': 11 }, String(s.year)));
  });
  return svg;
}

// Donut chart. slices: [{name, share}] shares sum to about 100.
export function donutChart(slices, { size = 260 } = {}) {
  const colors = [TEAL, AMBER, '#3d8f7f', AMBER_DEEP, '#7a9e8f', '#c9b458'];
  const svg = el('svg', { class: 'chart', viewBox: `0 0 ${size} ${size}`, role: 'img', 'aria-label': 'Diagram donat' });
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r * 0.58;
  let angle = -Math.PI / 2;
  slices.forEach((s, i) => {
    const frac = s.share / 100;
    const a2 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(angle), y1 = cy + r * Math.sin(angle);
    const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    const path = `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} L ${cx + inner * Math.cos(a2)} ${cy + inner * Math.sin(a2)} A ${inner} ${inner} 0 ${large} 0 ${cx + inner * Math.cos(angle)} ${cy + inner * Math.sin(angle)} Z`;
    svg.appendChild(el('path', { d: path, fill: colors[i % colors.length] }));
    angle = a2;
  });
  svg.appendChild(el('text', { x: cx, y: cy - 4, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 'bold', fill: TEAL }, '100%'));
  svg.appendChild(el('text', { x: cx, y: cy + 16, 'text-anchor': 'middle', 'font-size': 11 }, 'dari PDB 2024'));
  return svg;
}

// Horizontal bar chart for ranked lists. rows: [{name, value}]
export function hbarChart(rows, { width = 520, unit = '' } = {}) {
  const rowH = 34, padL = 150, padR = 64, padT = 8;
  const height = padT + rows.length * rowH + 8;
  const svg = el('svg', { class: 'chart', viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': 'Diagram batang horizontal' });
  const max = Math.max(...rows.map(r => r.value));
  rows.forEach((r, i) => {
    const y = padT + i * rowH;
    const w = (width - padL - padR) * (r.value / max);
    svg.appendChild(el('text', { x: padL - 8, y: y + 18, 'text-anchor': 'end', 'font-size': 12, fill: '#1c2422' }, r.name));
    svg.appendChild(el('rect', { x: padL, y: y + 4, width: Math.max(w, 2), height: 20, rx: 3, fill: i === 0 ? AMBER : TEAL_SOFT }));
    svg.appendChild(el('text', { x: padL + w + 6, y: y + 19, 'font-size': 12, class: 'bar-label' }, fmt(r.value, 1) + unit));
  });
  return svg;
}
