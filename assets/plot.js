// SVG plots for the lessons: smooth curves over the real numbers (for intuition)
// and dot plots over a small finite field (what the prover actually works with).

const NS = "http://www.w3.org/2000/svg";
export const COLORS = { blue: "#1d4ed8", orange: "#c2410c", green: "#15803d", red: "#b91c1c", ink: "#1d1b18", muted: "#6b665e", line: "#e3dfd6" };

function el(tag, attrs = {}, text) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (text !== undefined) e.textContent = text;
  return e;
}

// Lagrange interpolation over the reals: returns a function x -> y.
export function realInterpolate(points) {
  return x => points.reduce((sum, [xi, yi], i) => {
    let term = yi;
    points.forEach(([xj], j) => { if (i !== j) term *= (x - xj) / (xi - xj); });
    return sum + term;
  }, 0);
}

/**
 * A plot over the reals.
 * opts: { xRange: [a, b], yRange: [c, d], width, height,
 *         curves: [{ fn, color, dash, label }],
 *         points: [{ x, y, color, drag: (y) => void, label, hollow }],
 *         vlines: [{ x, color, label }], xTicks: [..], yTicks: [..] }
 */
function watch(svg, draw, opts) {
  svg._opts = opts;
  if (svg._ro) return;
  svg._w = Math.round(svg.clientWidth);
  svg._ro = new ResizeObserver(() => {
    const w = Math.round(svg.clientWidth);
    if (w && w !== svg._w) { svg._w = w; draw(svg, svg._opts); }
  });
  svg._ro.observe(svg);
}

export function realPlot(svg, opts) {
  watch(svg, realPlot, opts);
  const W = Math.max(280, svg.clientWidth || opts.width || 640);
  const H = W < 480 ? Math.round((opts.height || 300) * 0.85) : (opts.height || 300);
  const M = { l: 36, r: 12, t: 16, b: 30 };
  const [x0, x1] = opts.xRange, [y0, y1] = opts.yRange;
  const sx = x => M.l + ((x - x0) / (x1 - x0)) * (W - M.l - M.r);
  const sy = y => H - M.b - ((y - y0) / (y1 - y0)) * (H - M.t - M.b);
  const inv = py => y0 + ((H - M.b - py) / (H - M.t - M.b)) * (y1 - y0);
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.replaceChildren();

  const clip = el("clipPath", { id: svg.id + "-clip" });
  clip.append(el("rect", { x: M.l, y: M.t, width: W - M.l - M.r, height: H - M.t - M.b }));
  svg.append(clip);

  for (const t of opts.yTicks || []) {
    svg.append(el("line", { x1: M.l, x2: W - M.r, y1: sy(t), y2: sy(t), stroke: t === 0 ? "#cfc9bd" : "#f0ede6" }));
    svg.append(el("text", { x: M.l - 8, y: sy(t) + 4, "text-anchor": "end", class: "tick" }, t));
  }
  for (const t of opts.xTicks || []) {
    svg.append(el("line", { x1: sx(t), x2: sx(t), y1: M.t, y2: H - M.b, stroke: t === 0 ? "#cfc9bd" : "#f0ede6" }));
    svg.append(el("text", { x: sx(t), y: H - M.b + 18, "text-anchor": "middle", class: "tick" }, t));
  }
  for (const v of opts.vlines || []) {
    svg.append(el("line", { x1: sx(v.x), x2: sx(v.x), y1: M.t, y2: H - M.b, stroke: v.color, "stroke-dasharray": "4 4", "stroke-width": 1.5 }));
    if (v.label) svg.append(el("text", { x: sx(v.x) + 5, y: M.t + 12, class: "lbl", fill: v.color }, v.label));
  }

  const g = el("g", { "clip-path": `url(#${svg.id}-clip)` });
  for (const c of opts.curves || []) {
    let d = "", pen = false;
    const steps = 400;
    for (let i = 0; i <= steps; i++) {
      const x = x0 + ((x1 - x0) * i) / steps, y = c.fn(x);
      if (!isFinite(y) || Math.abs(y) > 1e6) { pen = false; continue; }
      d += `${pen ? "L" : "M"}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`;
      pen = true;
    }
    g.append(el("path", { d, fill: "none", stroke: c.color, "stroke-width": 2.5, "stroke-dasharray": c.dash || "", "stroke-linecap": "round" }));
  }
  svg.append(g);

  for (const p of opts.points || []) {
    const cx = sx(p.x), cy = sy(p.y);
    if (p.drag) svg.append(el("circle", { cx, cy, r: 16, fill: p.color, "fill-opacity": 0.12 }));
    const dot = el("circle", { cx, cy, r: p.drag ? 7 : 5.5, fill: p.hollow ? "#fff" : p.color, stroke: p.color, "stroke-width": 2.5 });
    if (p.label) svg.append(el("text", { x: cx + 10, y: cy - 10, class: "lbl", fill: p.color }, p.label));
    if (p.drag) {
      dot.style.cursor = "ns-resize";
      dot.addEventListener("pointerdown", e => {
        e.preventDefault();
        const move = ev => {
          const r = svg.getBoundingClientRect();
          const py = ((ev.clientY - r.top) / r.height) * H;
          p.drag(Math.max(y0, Math.min(y1, Math.round(inv(py) * 4) / 4)));
        };
        const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", up);
      });
    }
    svg.append(dot);
  }
}

/**
 * A dot plot over the field with p elements: x from 0 to p−1, y from 0 to p−1.
 * series: [{ points: [[x, y]], color, r, hollow, label }], columns: [x] to tint.
 */
export function fieldPlot(svg, opts) {
  watch(svg, fieldPlot, opts);
  const { p, series, columns = [], pairs = [] } = opts;
  const size = Math.max(280, Math.min(svg.clientWidth || 420, 520));
  const M = 32, cell = (size - 2 * M) / (p - 1);
  const sx = x => M + x * cell, sy = y => size - M - y * cell;
  svg.setAttribute("viewBox", `0 0 ${size} ${size}`);
  svg.replaceChildren();
  for (const x of columns) svg.append(el("rect", { x: sx(x) - cell / 2, y: M - cell / 2, width: cell, height: size - 2 * M + cell, fill: "#dbe6fd", rx: 4 }));
  for (let i = 0; i < p; i++) {
    svg.append(el("line", { x1: sx(i), x2: sx(i), y1: sy(0), y2: sy(p - 1), stroke: "#f0ede6" }));
    svg.append(el("line", { x1: sx(0), x2: sx(p - 1), y1: sy(i), y2: sy(i), stroke: "#f0ede6" }));
    // On narrow screens two-digit labels collide, so keep the domain columns and spaced-out even numbers.
    const dom = columns.includes(i);
    const show = cell >= 26 || dom || (i % 2 === 0 && !columns.includes(i - 1) && !columns.includes(i + 1));
    if (show) svg.append(el("text", { x: sx(i), y: size - M + 20, "text-anchor": "middle", class: "tick" + (dom ? " tick-dom" : "") }, i));
    if (i % 2 === 0) svg.append(el("text", { x: M - 10, y: sy(i) + 4, "text-anchor": "end", class: "tick" }, i));
  }
  // Thin connectors between two values at the same x, so it is clear which dots belong together.
  for (const [x, a, b] of pairs)
    svg.append(el("line", { x1: sx(x), x2: sx(x), y1: sy(a), y2: sy(b), stroke: "#cfc9bd", "stroke-width": 2 }));
  const scale = Math.min(1, size / 420);
  for (const s of series) for (const [x, y] of s.points)
    svg.append(el("circle", { cx: sx(x), cy: sy(y), r: (s.r || 6) * Math.max(0.8, scale), fill: s.hollow ? "#fff" : s.color, stroke: s.color, "stroke-width": 2.5 }));
}
