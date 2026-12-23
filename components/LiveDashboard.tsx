'use client';

import { useEffect, useState, useRef } from 'react';

// --- INLINE ICONS (To prevent 'Sea of Red' errors) ---
const Icons = {
  Temperature: ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path fillRule="evenodd" d="M13.5 4.06c0-1.058-.42-2.039-1.135-2.802A3.955 3.955 0 009.688.045 4.002 4.002 0 005.137 6.917c-.895.81-1.387 1.9-1.387 3.083 0 1.25.56 2.454 1.556 3.238l.006.004a4.01 4.01 0 001.624 2.89l.491.328a.75.75 0 00.832 0l.491-.328a4.01 4.01 0 001.624-2.89l.006-.004c.996-.784 1.556-1.988 1.556-3.238 0-1.183-.492-2.273-1.387-3.083.435-.91.65-1.91.65-2.956z" clipRule="evenodd" />
    </svg>
  ),
  Pressure: ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z" clipRule="evenodd" />
    </svg>
  ),
  TrendingDown: ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path fillRule="evenodd" d="M1.72 17.78a.75.75 0 001.06 1.06l5.47-5.47 2.47 2.47a.75.75 0 001.06 0l9.47-9.47a.75.75 0 00-1.06-1.06l-8.94 8.94-2.47-2.47a.75.75 0 00-1.06 0l-6 6z" clipRule="evenodd" />
    </svg>
  ),
  TrendingUp: ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path fillRule="evenodd" d="M1.72 6.22a.75.75 0 00-1.06 1.06l6 6a.75.75 0 001.06 0l2.47-2.47 8.94 8.94a.75.75 0 101.06-1.06l-9.47-9.47a.75.75 0 00-1.06 0l-2.47 2.47-5.47-5.47z" clipRule="evenodd" />
    </svg>
  )
};

// --- ILLUSTRATIVE DEMO DATA ---
// Scenario: Fouled condenser (High Back Pressure, Low TR) -> Post-intervention (Low Back Pressure, High TR)
interface ChartPoint {
  week: number;
  tr: number;
  ttd: number;
  backPressure: number;
  phase: string;
}

const generateBaselineData = (): ChartPoint[] => {
  return [
    { week: 0, tr: 4.2, ttd: 8.5, backPressure: 12.5, phase: 'Fouled Baseline' },
    { week: 1, tr: 4.1, ttd: 8.8, backPressure: 12.8, phase: 'Fouled Baseline' },
    { week: 2, tr: 4.0, ttd: 9.1, backPressure: 13.1, phase: 'Fouled Baseline' },
  ];
};

const generateInterventionData = (): ChartPoint[] => {
  return [
    { week: 0, tr: 4.2, ttd: 8.5, backPressure: 12.5, phase: 'Fouled Baseline' },
    { week: 1, tr: 4.1, ttd: 8.8, backPressure: 12.8, phase: 'Fouled Baseline' },
    { week: 2, tr: 4.0, ttd: 9.1, backPressure: 13.1, phase: 'Dosing Start' },
    // Dosing starts: TTD drops (better approach), Back Pressure drops (vacuum recovery), TR rises (better heat transfer)
    { week: 3, tr: 5.5, ttd: 7.2, backPressure: 10.5, phase: 'Intervention' },
    { week: 4, tr: 6.8, ttd: 5.5, backPressure: 8.2, phase: 'Intervention' },
    { week: 5, tr: 7.5, ttd: 4.8, backPressure: 6.5, phase: 'Stabilization' },
    { week: 6, tr: 7.9, ttd: 4.2, backPressure: 5.8, phase: 'Stabilization' },
    { week: 7, tr: 8.1, ttd: 3.9, backPressure: 5.5, phase: 'Verified' },
    { week: 8, tr: 8.2, ttd: 3.8, backPressure: 5.4, phase: 'Verified' },
  ];
};

const SERIES = [
  { key: 'tr' as const, label: 'TR (Temp Rise) °C', color: '#34d399' },
  { key: 'ttd' as const, label: 'TTD (Temp Diff) °C', color: '#fbbf24' },
  { key: 'backPressure' as const, label: 'Back Pressure (kPa)', color: '#f87171', dashed: true },
];

const CHART = {
  width: 640,
  height: 280,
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

function buildLinePath(data: ChartPoint[], key: 'tr' | 'ttd' | 'backPressure'): string {
  return data
    .map((point, index) => `${index === 0 ? 'M' : 'L'}${chartX(point.week).toFixed(1)},${chartY(point[key]).toFixed(1)}`)
    .join(' ');
}

function ScenarioChart({ data }: { data: ChartPoint[] }) {
  const yTicks = [0, 2, 4, 6, 8, 10, 12, 14];
  const xTicks = [0, 2, 4, 6, 8];
  const bottom = CHART.height - CHART.padding.bottom;
  const right = CHART.width - CHART.padding.right;

  return (
    <figure className="relative bg-slate-950/50 rounded-2xl p-4 lg:p-6 mb-8 border border-slate-800">
      <div className="mb-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-300" aria-hidden="true">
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
              stroke="#1e293b"
              strokeWidth="1"
            />
            <text
              x={CHART.padding.left - 8}
              y={chartY(tick) + 4}
              textAnchor="end"
              fill="#94a3b8"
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
            fill="#94a3b8"
            fontSize="11"
          >
            W{week}
          </text>
        ))}

        <line x1={CHART.padding.left} x2={right} y1={bottom} y2={bottom} stroke="#334155" strokeWidth="1" />

        {SERIES.map((series) => (
          <path
            key={series.key}
            d={buildLinePath(data, series.key)}
            fill="none"
            stroke={series.color}
            strokeWidth={series.key === 'backPressure' ? 2 : 3}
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

interface MetricCardProps {
  label: string;
  value: string;
  unit: string;
  trend: 'up' | 'down';
  trendLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: 'emerald' | 'amber';
}

function MetricCard({ label, value, unit, trend, trendLabel, icon: Icon, accentColor }: MetricCardProps) {
  const gradientColor = accentColor === 'emerald'
    ? 'from-emerald-400 to-emerald-500'
    : 'from-amber-400 to-amber-500';

  const iconBg = accentColor === 'emerald'
    ? 'bg-emerald-500/20 text-emerald-400'
    : 'bg-amber-500/20 text-amber-400';

  const TrendIcon = trend === 'up' ? Icons.TrendingUp : Icons.TrendingDown;
  const trendColor = accentColor === 'emerald' ? 'text-emerald-400' : 'text-amber-400';

  return (
    <div className="relative group">
      <div className="relative bg-slate-800/60 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 hover:border-slate-500 transition-all duration-300">
        <div className="flex justify-between items-start mb-4">
          <div className={`w-10 h-10 rounded-lg ${iconBg} flex items-center justify-center`}>
            <Icon className="w-5 h-5" />
          </div>
          {/* Trend Indicator */}
          <div className={`flex items-center gap-1 text-xs font-bold uppercase tracking-wide ${trendColor}`}>
            <TrendIcon className="w-4 h-4" />
            <span>{trendLabel}</span>
          </div>
        </div>

        <div className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
          {label}
        </div>

        <div className="flex items-baseline gap-2">
          <span className={`text-3xl lg:text-4xl font-bold bg-gradient-to-r ${gradientColor} bg-clip-text text-transparent tabular-nums`}>
            {value}
          </span>
          <span className="text-sm font-medium text-slate-300">{unit}</span>
        </div>
      </div>
    </div>
  );
}

export default function LiveDashboard() {
  const [data, setData] = useState<ChartPoint[]>(generateBaselineData);
  const [isActive, setIsActive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsActive(true);
          setData(generateInterventionData());
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, []);

  const latestData = data[data.length - 1];

  return (
    <div ref={ref} className="relative rounded-3xl bg-slate-900 p-6 lg:p-10 shadow-2xl border border-slate-800 overflow-hidden">

      {/* Header */}
      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span
              className={`inline-flex rounded-full h-3 w-3 ${isActive ? 'bg-emerald-400' : 'bg-amber-400'}`}
              aria-hidden="true"
            />
            <h3 className="text-white font-bold text-lg tracking-tight">Illustrative Performance Scenario</h3>
            <span className="rounded-full border border-slate-600 bg-slate-800 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-slate-200">
              Demo data
            </span>
          </div>
          <p className="text-sm text-slate-300">
            Sample scenario comparing a fouled baseline with a post-intervention view. Not live plant telemetry.
          </p>
        </div>

        <div className={`self-start sm:self-auto text-xs font-bold px-4 py-2 rounded-full border ${
          isActive
            ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
            : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
        }`}>
          SCENARIO: {isActive ? 'POST-INTERVENTION' : 'FOULED BASELINE'}
        </div>
      </div>

      <ScenarioChart data={data} />

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard
          label="Back Pressure"
          value={latestData.backPressure.toFixed(1)}
          unit="kPa"
          trend="down"
          trendLabel="Lower"
          icon={Icons.Pressure}
          accentColor="emerald"
        />
        <MetricCard
          label="Terminal Temp Diff"
          value={latestData.ttd.toFixed(1)}
          unit="°C"
          trend="down"
          trendLabel="Lower"
          icon={Icons.Temperature}
          accentColor="emerald"
        />
        <MetricCard
          label="Heat Transfer (TR)"
          value={latestData.tr.toFixed(1)}
          unit="°C"
          trend="up"
          trendLabel="Higher"
          icon={Icons.TrendingUp}
          accentColor="amber"
        />
      </div>

      <div className="mt-6 text-[10px] text-slate-400 text-center uppercase tracking-widest">
        *Illustrative sample values only. Not live plant data.
      </div>
    </div>
  );
}
