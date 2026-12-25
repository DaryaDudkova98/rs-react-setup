interface LaceAcc {
  edge: string;
  arcs: string;
  inner: string;
  stitch: string;
  eyelets: string;
  rings: string;
  picos: string;
  fleurs: string;
}

function getBezierPoint(
  x1: number,
  sw: number,
  edge: number,
  c: number,
  t: number,
): [number, number] {
  const mt = 1 - t;
  const bx = mt ** 3 * x1 + 3 * mt ** 2 * t * x1 + 3 * mt * t ** 2 * (x1 + sw) + t ** 3 * (x1 + sw);
  const by = mt ** 3 * edge + 3 * (mt ** 2 * t + mt * t ** 2) * (edge + c) + t ** 3 * edge;
  return [bx, by];
}

function createHolePath(cx: number, cy: number, re: number): string {
  const x = (cx - re).toFixed(1);
  const y = cy.toFixed(1);
  const r = re.toFixed(1);
  const d = (2 * re).toFixed(1);
  return ` M${x},${y} a${r},${r} 0 1 0 ${d},0 a${r},${r} 0 1 0 -${d},0 Z`;
}

function appendScallop(acc: LaceAcc, i: number, sw: number, edge: number, c: number) {
  const x1 = i * sw;
  const x2 = x1 + sw;
  const r = sw / 2;
  const arc = ` C${x1},${edge + c} ${x2},${edge + c} ${x2},${edge}`;
  const iy = edge + 0.9 * (0.62 * r) + 3;
  const sy = edge + 0.45 * r + 5;

  acc.edge += arc;
  acc.arcs += arc;
  acc.inner += ` M${(x1 + 0.19 * sw).toFixed(1)},${edge + 3} C${(x1 + 0.19 * sw).toFixed(1)},${iy.toFixed(1)} ${(x2 - 0.19 * sw).toFixed(1)},${iy.toFixed(1)} ${(x2 - 0.19 * sw).toFixed(1)},${edge + 3}`;
  acc.stitch += ` M${(x1 + 0.34 * sw).toFixed(1)},${edge + 5} C${(x1 + 0.34 * sw).toFixed(1)},${sy.toFixed(1)} ${(x2 - 0.34 * sw).toFixed(1)},${sy.toFixed(1)} ${(x2 - 0.34 * sw).toFixed(1)},${edge + 5}`;
  acc.fleurs += `<path d="M${x1.toFixed(1)},${edge - 11} l4.2,5 l-4.2,5 l-4.2,-5 Z"/>`;

  [0.3, 0.5, 0.7].forEach((t, k) => {
    const [ex, py] = getBezierPoint(x1, sw, edge, c, t);
    const re = k === 1 ? 0.12 * r : 0.075 * r;
    const ey = py + re + 2;
    acc.eyelets += createHolePath(ex, ey, re);
    acc.rings += `<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="${(re + 2.2).toFixed(1)}"/>`;
  });

  const [px, py] = getBezierPoint(x1, sw, edge, c, 0.5);
  acc.picos += `<circle cx="${x1.toFixed(1)}" cy="${edge}" r="2.6"/><circle cx="${px.toFixed(1)}" cy="${(py - 1.5).toFixed(1)}" r="1.9"/>`;
}

export function renderLacePaths(svg: SVGSVGElement) {
  const W = svg.clientWidth || 1440;
  const H = svg.clientHeight || 96;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  const edge = Math.max(18, Math.round(H * 0.28));
  const n = Math.max(5, Math.round(W / 88));
  const sw = W / n;
  const acc: LaceAcc = {
    edge: `M0,${edge}`,
    arcs: '',
    inner: '',
    stitch: '',
    eyelets: '',
    rings: '',
    picos: '',
    fleurs: '',
  };

  for (let i = 0; i < n; i++) appendScallop(acc, i, sw, edge, 0.9 * (sw / 2));

  acc.picos += `<circle cx="${W}" cy="${edge}" r="2.6"/>`;
  acc.edge += ` L${W},${H} L0,${H} Z`;

  svg.querySelector('.lace-fill')?.setAttribute('d', acc.edge + acc.eyelets);
  svg.querySelector('.lace-inner')?.setAttribute('d', acc.inner);
  svg.querySelector('.lace-stitch')?.setAttribute('d', acc.stitch);
  svg.querySelector('.lace-outline')?.setAttribute('d', `M0,${edge}${acc.arcs}`);
  const setHtml = (sel: string, html: string) => {
    const el = svg.querySelector(sel);
    if (el) el.innerHTML = html;
  };
  setHtml('.lace-ring', acc.rings);
  setHtml('.lace-pico', acc.picos);
  setHtml('.lace-fleur', acc.fleurs);
}
