import type { BreakdownItem } from '../types/sleep';
import { getRadarPoint, getStatusColor } from '../utils/radarGeometry';

interface RadarChartProps {
  breakdown: BreakdownItem[];
}

const GRID_LEVELS = [20, 15, 10, 5];
const SCALE_LEVELS = [5, 10, 15, 20];

const LABEL_PLACEMENTS: {
  x: number;
  nameY: number;
  scoreY: number;
  anchor: 'middle' | 'start' | 'end';
}[] = [
  { x: 180, nameY: 30, scoreY: 48, anchor: 'middle' },
  { x: 274, nameY: 126, scoreY: 144, anchor: 'start' },
  { x: 252, nameY: 258, scoreY: 276, anchor: 'middle' },
  { x: 108, nameY: 258, scoreY: 276, anchor: 'middle' },
  { x: 86, nameY: 126, scoreY: 144, anchor: 'end' },
];

export function RadarChart({ breakdown }: RadarChartProps) {
  const cx = 180;
  const cy = 160;
  const maxR = 84;

  const dataCoords = breakdown.map((item, i) =>
    getRadarPoint(cx, cy, (item.score / item.maxScore) * maxR, i)
  );
  const dataPointsStr = dataCoords
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(' ');
  const summaryLabel = breakdown.map((b) => `${b.shortName} ${b.score}점`).join(', ');

  return (
    <>
      <div
        className="radar-wrap"
        id="res-radar-wrap"
        role="img"
        aria-label={`5가지 수면 습관 레이더 차트: ${summaryLabel}`}
      >
        <svg viewBox="0 0 360 310" className="radar-svg" aria-hidden="true">
          <defs>
            <linearGradient id="radarFillGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A688EE" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#F5A9C0" stopOpacity="0.30" />
            </linearGradient>
          </defs>

          {GRID_LEVELS.map((lvl, idx) => {
            const r = (lvl / 20) * maxR;
            const pts = breakdown
              .map((_, i) => {
                const p = getRadarPoint(cx, cy, r, i);
                return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
              })
              .join(' ');
            return (
              <polygon
                key={lvl}
                points={pts}
                className="radar-grid-poly"
                fill={idx % 2 === 0 ? '#FAF7FF' : '#FFFFFF'}
              />
            );
          })}

          {breakdown.map((item, i) => {
            const p = getRadarPoint(cx, cy, maxR, i);
            return (
              <line
                key={item.id}
                x1={cx}
                y1={cy}
                x2={p.x.toFixed(1)}
                y2={p.y.toFixed(1)}
                className="radar-axis-line"
              />
            );
          })}

          {SCALE_LEVELS.map((lvl) => {
            const y = cy - (lvl / 20) * maxR + 3;
            return (
              <text
                key={lvl}
                x={cx + 5}
                y={y.toFixed(1)}
                className="radar-scale-text"
              >
                {lvl}
              </text>
            );
          })}

          <g className="radar-data-group">
            <polygon points={dataPointsStr} className="radar-data-poly" />
            {dataCoords.map((pt, i) => {
              const colors = getStatusColor(breakdown[i]);
              return (
                <g key={breakdown[i].id}>
                  <circle
                    cx={pt.x.toFixed(1)}
                    cy={pt.y.toFixed(1)}
                    r="8.5"
                    fill={colors.halo}
                  />
                  <circle
                    cx={pt.x.toFixed(1)}
                    cy={pt.y.toFixed(1)}
                    r="5"
                    fill={colors.dot}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                </g>
              );
            })}
          </g>

          {breakdown.map((item, i) => {
            const pos = LABEL_PLACEMENTS[i];
            const scoreStateClass = item.isWeakest
              ? ' is-weak'
              : item.isFull
                ? ' is-full'
                : '';
            return (
              <g key={item.id}>
                <text
                  x={pos.x}
                  y={pos.nameY}
                  textAnchor={pos.anchor}
                  className="radar-label-name"
                >
                  {item.shortName}
                </text>
                <text
                  x={pos.x}
                  y={pos.scoreY}
                  textAnchor={pos.anchor}
                  className={`radar-label-score${scoreStateClass}`}
                >
                  {`${item.score}점`}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="radar-legend" aria-hidden="true">
        <span className="radar-legend__item">
          <i className="radar-dot radar-dot--full" />
          만점(20)
        </span>
        <span className="radar-legend__item">
          <i className="radar-dot radar-dot--mid" />
          보통
        </span>
        <span className="radar-legend__item">
          <i className="radar-dot radar-dot--weak" />
          보완
        </span>
      </div>
    </>
  );
}
