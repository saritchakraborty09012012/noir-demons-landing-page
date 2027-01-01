import { useMemo, useState, type PointerEvent as ReactPointerEvent } from "react";

/* Solve NCERT Search Console graph, re-coded as SVG (daily clicks + impressions, 30 Sep – 31 Dec).
 * Desktop: hover the chart for the GSC-style day tooltip. Touch: single tap pins/unpins it. */
const CLICKS = [
  6, 1, 1, 7, 15, 10, 6, 13, 4, 9, 16, 4, 9, 2, 4, 3, 2, 5, 3, 5, 3, 2, 5, 4, 2, 5, 17, 5, 3, 3, 3, 2, 4,
  3, 6, 2, 5, 9, 5, 6, 5, 10, 34, 33, 25, 45, 30, 14, 29, 9, 25, 34, 36, 17, 43, 44, 24, 29, 17, 36, 29,
  13, 22, 47, 30, 25, 23, 72, 88, 96, 55, 65, 64, 30, 57, 50, 15, 18, 13, 19, 11, 17, 10, 14, 9, 10, 8,
  9, 12, 6, 9, 6, 8, 2,
];

const IMPRESSIONS = [
  86, 87, 83, 91, 88, 96, 90, 93, 96, 97, 103, 94, 103, 100, 108, 104, 103, 110, 108, 117, 106, 115,
  115, 121, 122, 115, 127, 123, 134, 125, 129, 134, 135, 142, 130, 143, 146, 164, 164, 168, 187, 188,
  210, 197, 218, 224, 246, 263, 260, 300, 303, 348, 341, 370, 404, 421, 462, 437, 500, 504, 554, 543,
  540, 552, 507, 516, 664, 919, 1123, 1429, 929, 993, 1303, 620, 618, 609, 552, 589, 596, 638, 592,
  639, 608, 628, 593, 566, 630, 625, 689, 642, 707, 714, 732, 743,
];

const X_LABELS = [
  "9/30/26",
  "10/13/26",
  "10/26/26",
  "11/8/26",
  "11/21/26",
  "12/4/26",
  "12/17/26",
  "12/30/26",
];
const W = 1000;
const H = 300;
const PAD_L = 40;
const PAD_R = 50;
const PAD_T = 12;
const PAD_B = 26;
const MAX_CLICKS = 120;
const MAX_IMPR = 1800;
const PURPLE = "#8430ce";
const DAY_ONE = Date.UTC(2026, 8, 30);
const DATE_FMT = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export default function SolveGraph() {
  const [hover, setHover] = useState<number | null>(null);

  const { clicks, impressions } = useMemo(() => {
    const iw = W - PAD_L - PAD_R;
    const ih = H - PAD_T - PAD_B;
    const toPts = (data: number[], max: number) =>
      data.map((v, i) => ({
        x: PAD_L + (i / (data.length - 1)) * iw,
        y: PAD_T + (1 - v / max) * ih,
      }));
    const path = (pts: { x: number; y: number }[]) =>
      pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    return {
      clicks: { pts: toPts(CLICKS, MAX_CLICKS), path: path(toPts(CLICKS, MAX_CLICKS)) },
      impressions: { pts: toPts(IMPRESSIONS, MAX_IMPR), path: path(toPts(IMPRESSIONS, MAX_IMPR)) },
    };
  }, []);

  const idxFromEvent = (e: ReactPointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0) return 0;
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const iw = W - PAD_L - PAD_R;
    return Math.max(0, Math.min(CLICKS.length - 1, Math.round(((x - PAD_L) / iw) * (CLICKS.length - 1))));
  };

  const ticks = [0, 40, 80, 120];
  const tip = hover == null ? null : { c: clicks.pts[hover], i: impressions.pts[hover], idx: hover };
  const tipX = tip ? (tip.c.x / W) * 100 : 0;
  const tipShift = tipX < 20 ? "0%" : tipX > 80 ? "-100%" : "-50%";

  return (
    <section className="gsc" id="dive-growth" aria-label="Solve NCERT search growth">
      <div className="gsc__head">
        <h3>
          Solve NCERT <em>— growth with zero promotion within 3 months</em>
        </h3>
        <span>GOOGLE SEARCH CONSOLE / DAILY</span>
      </div>

      <div className="gsc__kpis">
        <div className="gsc__kpi gsc__kpi--on">
          <span>
            <i aria-hidden="true">✓</i> Total clicks
          </span>
          <b>1.72K</b>
        </div>
        <div className="gsc__kpi gsc__kpi--imp">
          <span>
            <i aria-hidden="true">✓</i> Total impressions
          </span>
          <b>34.9K</b>
        </div>
        <div className="gsc__kpi">
          <span>
            <i aria-hidden="true">□</i> Average CTR
          </span>
          <b>4.9%</b>
        </div>
        <div className="gsc__kpi">
          <span>
            <i aria-hidden="true">□</i> Average position
          </span>
          <b>9.2</b>
        </div>
        <span className="gsc__range" aria-hidden="true">
          Daily ▾
        </span>
      </div>

      <div className="gsc__chart">
        <span className="gsc__axis-label gsc__axis-label--top">Clicks</span>
        <span className="gsc__axis-label gsc__axis-label--top gsc__axis-label--right">Impressions</span>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label="Line chart of daily clicks and impressions from 30 September to 31 December 2026"
          onPointerMove={(e) => {
            if (e.pointerType !== "touch") setHover(idxFromEvent(e));
          }}
          onPointerDown={(e) => {
            const i = idxFromEvent(e);
            setHover((prev) => (e.pointerType === "touch" ? (prev === i ? null : i) : i));
          }}
          onPointerLeave={(e) => {
            if (e.pointerType !== "touch") setHover(null);
          }}
        >
          {ticks.map((v) => {
            const y = PAD_T + (1 - v / MAX_CLICKS) * (H - PAD_T - PAD_B);
            return (
              <g key={v}>
                <line x1={PAD_L} x2={W - PAD_R} y1={y} y2={y} stroke="rgba(0,0,0,0.12)" />
                <text x={PAD_L - 8} y={y + 4} textAnchor="end" fontSize="13" fill="#5f6368">
                  {v}
                </text>
                <text x={W - PAD_R + 8} y={y + 4} fontSize="13" fill="#5f6368">
                  {(v / MAX_CLICKS) * MAX_IMPR}
                </text>
              </g>
            );
          })}
          {tip ? (
            <line
              x1={tip.c.x}
              x2={tip.c.x}
              y1={PAD_T}
              y2={H - PAD_B}
              stroke="#9aa0a6"
              strokeDasharray="4 4"
            />
          ) : null}
          <path
            d={impressions.path}
            fill="none"
            stroke={PURPLE}
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {impressions.pts.map((p, i) => (
            <circle
              key={`i${i}`}
              cx={p.x.toFixed(1)}
              cy={p.y.toFixed(1)}
              r={hover === i ? 4.2 : 2.2}
              fill={PURPLE}
            />
          ))}
          <path
            d={clicks.path}
            fill="none"
            stroke="#1a73e8"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {clicks.pts.map((p, i) => (
            <circle
              key={`c${i}`}
              cx={p.x.toFixed(1)}
              cy={p.y.toFixed(1)}
              r={hover === i ? 4.2 : 2.2}
              fill="#1a73e8"
            />
          ))}
          {X_LABELS.map((label, i) => {
            const last = i === X_LABELS.length - 1;
            return (
              <text
                key={label}
                x={last ? W - PAD_R : PAD_L + (i / (X_LABELS.length - 1)) * (W - PAD_L - PAD_R)}
                y={H - 6}
                textAnchor={last ? "end" : "middle"}
                fontSize="13"
                fill="#5f6368"
              >
                {label}
              </text>
            );
          })}
        </svg>
        {tip ? (
          <div
            className="gsc__tip"
            style={{ left: `${tipX}%`, transform: `translateX(${tipShift})` }}
            role="status"
          >
            <b>{DATE_FMT.format(new Date(DAY_ONE + tip.idx * 86400000))}</b>
            <div className="gsc__tip-row">
              <i style={{ background: "#1a73e8" }} aria-hidden="true" />
              Clicks
              <b>{Math.round(CLICKS[tip.idx])}</b>
            </div>
            <div className="gsc__tip-row">
              <i style={{ background: PURPLE }} aria-hidden="true" />
              Impressions
              <b>{IMPRESSIONS[tip.idx]}</b>
            </div>
          </div>
        ) : null}
      </div>

      <p className="gsc__story">
        No advertisements. No social media. No promotions. Within 3 months, with 0 promotion, SolveNCERT
        grew the way genuinely useful things grow — shared once with a single struggling student who liked it,
        and soon every Class 9 student in his school started liking it.
      </p>
    </section>
  );
}
