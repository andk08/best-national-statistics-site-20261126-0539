// NusaStat charts: small SVG chart builders, no libraries, no network.
// Every function returns an SVG string with a <title> for accessibility.
const NS = "http://www.w3.org/2000/svg";

function svgEl(tag, attrs, inner = "") {
  const a = Object.entries(attrs)
    .map(([k, v]) => `${k}="${v}"`)
    .join(" ");
  return `<${tag} ${a}>${inner}</${tag}>`;
}

function niceMax(values) {
  const m = Math.max(...values.map(Math.abs));
  if (m <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(m));
  return Math.ceil(m / p) * p;
}

// Line chart with dots, value labels on hover via <title>, and a zero line.
export function lineChart({ labels, values, unit = "", color = "#0e7a6d", height = 220, min = null }) {
  const w = 640;
  const h = height;
  const padL = 44;
  const padB = 26;
  const padT = 14;
  const lo = min === null ? Math.min(0, ...values) : min;
  const hi = niceMax(values);
  const span = hi - lo || 1;
  const x = (i) => padL + (i * (w - padL - 12)) / (values.length - 1);
  const y = (v) => padT + ((hi - v) / span) * (h - padT - padB);
  const grid = [];
  for (let g = 0; g <= 4; g++) {
    const v = lo + ((hi - lo) * g) / 4;
    const gy = y(v);
    grid.push(svgEl("line", { x1: padL, x2: w - 12, y1: gy, y2: gy, stroke: "#e3e8e6", "stroke-width": 1 }));
    grid.push(
      svgEl("text", { x: padL - 6, y: gy + 4, "text-anchor": "end", "font-size": 11, fill: "#6b7a76" }, String(Math.round(v * 10) / 10)),
    );
  }
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `${padL},${y(lo)} ` + pts + ` ${x(values.length - 1).toFixed(1)},${y(lo)}`;
  const dots = values
    .map(
      (v, i) =>
        svgEl("circle", { cx: x(i), cy: y(v), r: 4, fill: "#fff", stroke: color, "stroke-width": 2 }) +
        svgEl("title", {}, `${labels[i]}: ${v}${unit}`),
    )
    .join("");
  const xlabels = labels
    .map((l, i) => (i % 2 === 0 ? svgEl("text", { x: x(i), y: h - 8, "text-anchor": "middle", "font-size": 11, fill: "#6b7a76" }, String(l)) : ""))
    .join("");
  return svgEl(
    "svg",
    { viewBox: `0 0 ${w} ${h}`, width: "100%", role: "img", "aria-label": "Line chart" },
    grid.join("") +
      svgEl("polygon", { points: area, fill: color, opacity: 0.08 }) +
      svgEl("polyline", { points: pts, fill: "none", stroke: color, "stroke-width": 2.5, "stroke-linejoin": "round" }) +
      dots +
      xlabels,
  );
}

// Vertical bars with a value label on top of each bar.
export function barChart({ labels, values, unit = "", color = "#c98a1b", height = 220 }) {
  const w = 640;
  const h = height;
  const padL = 44;
  const padB = 26;
  const padT = 20;
  const hi = niceMax(values);
  const slot = (w - padL - 12) / values.length;
  const bw = Math.min(42, slot * 0.62);
  const y = (v) => padT + ((hi - v) / hi) * (h - padT - padB);
  const grid = [];
  for (let g = 0; g <= 4; g++) {
    const v = (hi * g) / 4;
    const gy = y(v);
    grid.push(svgEl("line", { x1: padL, x2: w - 12, y1: gy, y2: gy, stroke: "#e3e8e6", "stroke-width": 1 }));
    grid.push(svgEl("text", { x: padL - 6, y: gy + 4, "text-anchor": "end", "font-size": 11, fill: "#6b7a76" }, String(Math.round(v))));
  }
  const bars = values
    .map((v, i) => {
      const bx = padL + slot * i + (slot - bw) / 2;
      return (
        svgEl("rect", { x: bx.toFixed(1), y: y(v).toFixed(1), width: bw.toFixed(1), height: (y(0) - y(v)).toFixed(1), rx: 3, fill: color }) +
        svgEl("text", { x: (bx + bw / 2).toFixed(1), y: (y(v) - 5).toFixed(1), "text-anchor": "middle", "font-size": 11, fill: "#33423e", "font-weight": 600 }, `${v}${unit}`) +
        svgEl("text", { x: (padL + slot * i + slot / 2).toFixed(1), y: h - 8, "text-anchor": "middle", "font-size": 11, fill: "#6b7a76" }, String(labels[i]))
      );
    })
    .join("");
  return svgEl("svg", { viewBox: `0 0 ${w} ${h}`, width: "100%", role: "img", "aria-label": "Bar chart" }, grid.join("") + bars);
}

// Donut: shares as slices with a legend beside it (legend is HTML, built by the caller).
export function donutChart(segments, { size = 220, colors = ["#0e7a6d", "#c98a1b", "#3a6ea5", "#7a4a9e", "#b3543f", "#5a8a3c", "#8a6d3b", "#4a7a8c", "#9e9e9e"] } = {}) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r * 0.62;
  const total = segments.reduce((s, x) => s + x.share, 0);
  let a0 = -Math.PI / 2;
  const paths = segments.map((seg, i) => {
    const a1 = a0 + (seg.share / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    const d = `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z`;
    a0 = a1;
    return svgEl("path", { d, fill: colors[i % colors.length] }) + svgEl("title", {}, `${seg.name}: ${seg.share}%`);
  });
  const center = svgEl("text", { x: cx, y: cy - 4, "text-anchor": "middle", "font-size": 22, "font-weight": 700, fill: "#1d2b28" }, "100%") +
    svgEl("text", { x: cx, y: cy + 16, "text-anchor": "middle", "font-size": 11, fill: "#6b7a76" }, "of GDP, 2024");
  return svgEl("svg", { viewBox: `0 0 ${size} ${size}`, width: size, height: size, role: "img", "aria-label": "Donut chart" }, paths.join("") + center);
}

// Age pyramid: horizontal bars left (male) and right (female) of a centre axis.
export function pyramid(bands) {
  const w = 640;
  const rowH = 44;
  const h = bands.length * rowH + 34;
  const mid = w / 2;
  const maxV = Math.max(...bands.flatMap((b) => [b.male, b.female]));
  const scale = (mid - 70) / maxV;
  const rows = bands
    .map((b, i) => {
      const y = 14 + i * rowH;
      const ml = b.male * scale;
      const fl = b.female * scale;
      return (
        svgEl("rect", { x: mid - ml, y, width: ml, height: 26, rx: 3, fill: "#3a6ea5" }) +
        svgEl("rect", { x: mid, y, width: fl, height: 26, rx: 3, fill: "#c98a1b" }) +
        svgEl("text", { x: mid - ml - 6, y: y + 17, "text-anchor": "end", "font-size": 12, fill: "#33423e" }, `${b.male}%`) +
        svgEl("text", { x: mid + fl + 6, y: y + 17, "font-size": 12, fill: "#33423e" }, `${b.female}%`) +
        svgEl("text", { x: mid, y: y + 40, "text-anchor": "middle", "font-size": 12, fill: "#6b7a76" }, b.band)
      );
    })
    .join("");
  const head =
    svgEl("text", { x: mid - 60, y: 12, "text-anchor": "end", "font-size": 12, "font-weight": 700, fill: "#3a6ea5" }, "Male") +
    svgEl("text", { x: mid + 60, y: 12, "font-size": 12, "font-weight": 700, fill: "#c98a1b" }, "Female");
  return svgEl("svg", { viewBox: `0 0 ${w} ${h}`, width: "100%", role: "img", "aria-label": "Age pyramid" }, head + rows);
}
