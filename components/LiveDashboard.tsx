const DATA = [
  { week: 0, tr: 4.2, ttd: 8.5, backPressure: 12.5 },
  { week: 1, tr: 4.1, ttd: 8.8, backPressure: 12.8 },
  { week: 2, tr: 4.0, ttd: 9.1, backPressure: 13.1 },
  { week: 3, tr: 5.5, ttd: 7.2, backPressure: 10.5 },
  { week: 4, tr: 6.8, ttd: 5.5, backPressure: 8.2 },
  { week: 5, tr: 7.5, ttd: 4.8, backPressure: 6.5 },
  { week: 6, tr: 7.9, ttd: 4.2, backPressure: 5.8 },
  { week: 7, tr: 8.1, ttd: 3.9, backPressure: 5.5 },
  { week: 8, tr: 8.2, ttd: 3.8, backPressure: 5.4 },
];

type SeriesKey = 'tr' | 'ttd' | 'backPressure';

const SERIES: { key: SeriesKey; label: string; color: string; dashed?: boolean }[] = [
  { key: 'tr', label: 'TR °C', color: '#047857' },
  { key: 'ttd', label: 'TTD °C', color: '#b45309' },
  { key: 'backPressure', label: 'Back pressure kPa', color: '#475569', dashed: true },
];

const CHART = {
  width: 640,
  height: 250,
  padding: { top: 16, right: 16, bottom: 36, left: 40 },
  yMax: 14,
  weekMax: 8,
};

function chartX(week: number): number {
  const plotWidth = CHART.width - CHART.padding.left - CHART.padding.right;
  return CHART.padding.left + (week / CHART.weekMax) * plotWidth;
}

function chartY(value: number): number {
  const plotHeight = CHART.height - CHART.padding.top - CHART.padding.bottom;
  return CHART.padding.top + plotHeight - (value / CHART.yMax) * plotHeight;
}

function buildLinePath(key: SeriesKey): string {
  return DATA.map(
    (point, index) =>
      `${index === 0 ? 'M' : 'L'}${chartX(point.week).toFixed(1)},${chartY(point[key]).toFixed(1)}`
  ).join(' ');
}

function ScenarioChart() {
  const yTicks = [0, 2, 4, 6, 8, 10, 12, 14];
  const xTicks = [0, 2, 4, 6, 8];
  const bottom = CHART.height - CHART.padding.bottom;
  const right = CHART.width - CHART.padding.right;

  return (
    <figure className="mt-6">
      <div className="mb-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-600">
        {SERIES.map((series) => (
          <span key={series.key} className="inline-flex items-center gap-2">
            <span
              className="inline-block h-0.5 w-5 rounded-full"
              style={{
                backgroundColor: series.dashed ? 'transparent' : series.color,
                borderTop: series.dashed ? `2px dashed ${series.color}` : undefined,
              }}
            />
            {series.label}
          </span>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${CHART.width} ${CHART.height}`}
        className="h-auto w-full"
        role="img"
        aria-labelledby="scenario-chart-title scenario-chart-desc"
      >
        <title id="scenario-chart-title">Illustrative cooling-water performance scenario</title>
        <desc id="scenario-chart-desc">
          Sample data across weeks 0 to 8: TR rises from 4.2 to 8.2 degrees Celsius, TTD falls
          from 8.5 to 3.8 degrees Celsius and back pressure falls from 12.5 to 5.4 kilopascals.
          These values are illustrative and not live plant data.
        </desc>

        {yTicks.map((tick) => (
          <g key={`y-${tick}`}>
            <line
              x1={CHART.padding.left}
              x2={right}
              y1={chartY(tick)}
              y2={chartY(tick)}
              stroke="#e2e8f0"
              strokeWidth="1"
            />
            <text
              x={CHART.padding.left - 8}
              y={chartY(tick) + 4}
              textAnchor="end"
              fill="#64748b"
              fontSize="11"
            >
              {tick}
            </text>
          </g>
        ))}

        {xTicks.map((week) => (
          <text
            key={`x-${week}`}
            x={chartX(week)}
            y={CHART.height - 12}
            textAnchor="middle"
            fill="#64748b"
            fontSize="11"
          >
            W{week}
          </text>
        ))}

        <line
          x1={CHART.padding.left}
          x2={right}
          y1={bottom}
          y2={bottom}
          stroke="#cbd5e1"
          strokeWidth="1"
        />

        {SERIES.map((series) => (
          <path
            key={series.key}
            d={buildLinePath(series.key)}
            fill="none"
            stroke={series.color}
            strokeWidth={series.key === 'backPressure' ? 2 : 2.5}
            strokeDasharray={series.dashed ? '6 5' : undefined}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </svg>
      <figcaption className="sr-only">
        Illustrative values only. Not live plant telemetry. At week 8 the scenario shows TR at 8.2
        degrees Celsius, TTD at 3.8 degrees Celsius and back pressure at 5.4 kilopascals.
      </figcaption>
    </figure>
  );
}

export default function LiveDashboard() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-slate-900">
            Illustrative review window
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Sample values only; not live plant data.
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          Sample
        </span>
      </div>

      <ScenarioChart />

      <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
            Back pressure
          </dt>
          <dd className="mt-1 text-2xl font-semibold tabular-nums text-slate-900">
            5.4 <span className="text-sm font-medium text-slate-500">kPa</span>
          </dd>
          <p className="mt-1 text-xs text-slate-500">Sample baseline 12.5 kPa</p>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
            Terminal temperature difference
          </dt>
          <dd className="mt-1 text-2xl font-semibold tabular-nums text-slate-900">
            3.8 <span className="text-sm font-medium text-slate-500">°C</span>
          </dd>
          <p className="mt-1 text-xs text-slate-500">Sample baseline 8.5 °C</p>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
            Temperature rise
          </dt>
          <dd className="mt-1 text-2xl font-semibold tabular-nums text-slate-900">
            8.2 <span className="text-sm font-medium text-slate-500">°C</span>
          </dd>
          <p className="mt-1 text-xs text-slate-500">Sample baseline 4.2 °C</p>
        </div>
      </dl>
    </div>
  );
}
