import { useMemo, useState, type PointerEvent as ReactPointerEvent } from "react";

/* Solve NCERT Search Console graph, re-coded as SVG (daily clicks + impressions, 31 Aug – 30 Nov).
 * Desktop: hover the chart for the GSC-style day tooltip. Touch: single tap pins/unpins it. */
const CLICKS = [
  3.1, 2, 0.8, 3.1, 4.4, 4, 1.7, 4.1, 6.8, 4.8, 3.3, 1.5, 1, 4.4, 9.8, 6, 3.3, 7.1, 9, 8.5, 3.9, 3.4,
  1.9, 5.1, 8.1, 4.3, 3.1, 10.5, 23.7, 11.7, 6.3, 4.9, 2.9, 13.6, 16.5, 15.9, 8, 7.1, 3.7, 4.1, 6.2,
  3.6, 2.3, 8.1, 18.5, 11.7, 6.1, 4.1, 1.5, 6.3, 8.8, 7.8, 3.3, 12.6, 23.9, 15.7, 9.8, 4.5, 3.1, 3.6,
  5.4, 3.2, 1.6, 4.2, 5.4, 5, 2.3, 5.4, 7.6, 6.6, 5.1, 8.4, 17.9, 10.2, 6.7, 3.8, 2.7, 4, 4.7, 7, 5.9,
  19.6, 27.4, 45.4, 50.7, 49, 39.9, 27.1, 11.1, 21.5, 39, 48.3,
];

const IMPRESSIONS = [
  41, 42, 41, 47, 46, 53, 49, 52, 56, 57, 62, 57, 65, 63, 71, 68, 68, 75, 73, 82, 74, 84, 88, 96, 101,
  97, 112, 110, 126, 118, 126, 134, 138, 150, 137, 149, 139, 146, 135, 127, 134, 125, 132, 113, 119,
  122, 129, 133, 125, 143, 138, 155, 143, 151, 160, 152, 153, 129, 138, 126, 128, 115, 105, 108, 97,
  107, 96, 107, 108, 113, 116, 108, 123, 120, 136, 127, 135, 146, 147, 207, 227, 305, 340, 488, 584,
  636, 460, 368, 125, 275, 497, 671,
];

const X_LABELS = [
  "8/31/26",
  "9/13/26",
  "9/26/26",
  "10/9/26",
  "10/22/26",
  "11/4/26",
  "11/17/26",
  "11/30/26",
];
const W = 1000;
const H = 300;
const PAD_L = 34;
const PAD_R = 44;
const PAD_T = 12;
const PAD_B = 26;
const MAX_CLICKS = 60;
const MAX_IMPR = 900;
const PURPLE = "#8430ce";
const DAY_ONE = Date.UTC(2026, 7, 31);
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

  const ticks = [0, 20, 40, 60];
  const tip = hover == null ? null : { c: clicks.pts[hover], i: impressions.pts[hover], idx: hover };
  const tipX = tip ? (tip.c.x / W) * 100 : 0;
  const tipShift = tipX < 20 ? "0%" : tipX > 80 ? "-100%" : "-50%";

  return (
    <section className="gsc" id="dive-growth" aria-label="Solve NCERT search growth">
      <div className="gsc__head">
        <h3>
          Solve NCERT <em>— growth with zero promotion in less than 3 months</em>
        </h3>
        <span>GOOGLE SEARCH CONSOLE / DAILY</span>
      </div>

      <div className="gsc__kpis">
        <div className="gsc__kpi gsc__kpi--on">
          <span>
            <i aria-hidden="true">✓</i> Total clicks
          </span>
          <b>911</b>
        </div>
        <div className="gsc__kpi gsc__kpi--imp">
          <span>
            <i aria-hidden="true">✓</i> Total impressions
          </span>
          <b>13.7K</b>
        </div>
        <div className="gsc__kpi">
          <span>
            <i aria-hidden="true">□</i> Average CTR
          </span>
          <b>6.6%</b>
        </div>
        <div className="gsc__kpi">
          <span>
            <i aria-hidden="true">□</i> Average position
          </span>
          <b>9.5</b>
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
          aria-label="Line chart of daily clicks and impressions from 31 August to 30 November 2026"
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
        No advertisements. No social media. No promotions. In less than 3 months, with 0 promotion, SolveNCERT
        grew the way genuinely useful things grow — shared once with a single struggling student who liked it,
        and soon every Class 9 student in his school started liking it.
      </p>
    </section>
  );
}
