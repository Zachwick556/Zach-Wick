import { heroMetrics } from "@/data/portfolio";
import { iconMap, supportingIcons } from "@/components/icons";

const { barChart, cpu, rocket } = supportingIcons;
const BarChart = barChart;
const Cpu = cpu;
const Rocket = rocket;

export function DashboardVisual() {
  return (
    <div className="soft-rise dashboard-grid rounded-lg border border-white/10 bg-slate-950/80 p-3 shadow-2xl shadow-black/50 sm:p-4">
      <div className="machine-card rounded-lg p-4 text-white">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium uppercase text-zinc-300">Growth cockpit</p>
            <h2 className="mt-1 text-lg font-semibold">Business impact dashboard</h2>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs text-zinc-200">
            <span className="size-2 rounded-lg bg-white" />
            Live systems
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {heroMetrics.map((metric) => {
            const Icon = iconMap[metric.icon];
            return (
              <div
                key={metric.label}
                className="rounded-lg border border-white/10 bg-black/25 p-3 shadow-inner shadow-black/30"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-300">{metric.label}</span>
                  <Icon size={16} className="text-zinc-200" aria-hidden="true" />
                </div>
                <p className="font-mono text-xl font-semibold">{metric.value}</p>
                <p className="mt-1 text-xs text-slate-300">{metric.detail}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="machine-card rounded-lg p-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-400">Lead growth chart</p>
              <p className="text-sm font-semibold text-white">Inbound demand</p>
            </div>
            <span className="rounded-md border border-white/15 bg-white/10 px-2 py-1 text-xs font-semibold text-zinc-100">
              +42%
            </span>
          </div>
          <svg viewBox="0 0 340 150" className="h-36 w-full" aria-hidden="true">
            <defs>
              <linearGradient id="leadFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#64748b" stopOpacity="0.03" />
              </linearGradient>
            </defs>
            <path
              d="M10 128 C54 118 58 86 96 92 C135 99 136 64 177 72 C216 80 219 41 258 48 C294 54 299 26 330 22 L330 146 L10 146 Z"
              fill="url(#leadFill)"
            />
            <path
              className="chart-line"
              d="M10 128 C54 118 58 86 96 92 C135 99 136 64 177 72 C216 80 219 41 258 48 C294 54 299 26 330 22"
              fill="none"
              stroke="#f8fafc"
              strokeLinecap="round"
              strokeWidth="4"
            />
            {[36, 96, 177, 258, 330].map((x, index) => (
              <circle
                key={x}
                cx={x}
                cy={[121, 92, 72, 48, 22][index]}
                r="4"
                fill={index === 4 ? "#f8fafc" : "#cbd5e1"}
              />
            ))}
          </svg>
        </div>

        <div className="grid gap-3">
          <div className="machine-card rounded-lg p-4">
            <div className="mb-3 flex items-center gap-2">
              <Cpu size={16} className="text-zinc-200" aria-hidden="true" />
              <p className="text-sm font-semibold text-white">Automation workflow</p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-1">
              {["Lead", "AI", "CRM", "Follow-up"].map((item, index) => (
                <div key={item} className="flex min-w-0 flex-1 items-center gap-1">
                  <div className="w-full rounded-lg border border-white/10 bg-black/20 px-2 py-2 text-center text-[10px] font-semibold leading-4 text-slate-300">
                    {item}
                  </div>
                  {index < 3 ? (
                    <span className="workflow-pulse hidden h-0.5 w-2 origin-left rounded-lg bg-gradient-to-r from-white to-zinc-500 sm:block" />
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="machine-card rounded-lg p-4">
              <div className="mb-3 flex items-center gap-2">
                <Rocket size={16} className="text-zinc-200" aria-hidden="true" />
                <p className="text-sm font-semibold text-white">CRM pipeline</p>
              </div>
              <div className="space-y-2">
                {["Prospects", "Qualified", "Proposal", "Closed"].map((item, index) => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="w-20 text-xs text-slate-400">{item}</span>
                    <span
                      className="h-2 rounded-lg bg-gradient-to-r from-white to-zinc-500"
                      style={{ width: `${92 - index * 16}px` }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="machine-card rounded-lg p-4">
              <div className="mb-3 flex items-center gap-2">
                <BarChart size={16} className="text-zinc-200" aria-hidden="true" />
                <p className="text-sm font-semibold text-white">Revenue impact</p>
              </div>
              <div className="flex h-20 items-end gap-2">
                {[36, 48, 58, 74, 92].map((height, index) => (
                  <span
                    key={height}
                    className="flex-1 rounded-md bg-gradient-to-t from-white to-zinc-500"
                    style={{ height: `${height}%`, opacity: 0.56 + index * 0.1 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
