import type { Highlight } from '../fakeData'

const RADIUS = 52
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function ViralityCard({ highlight }: { highlight: Highlight }) {
  const offset = CIRCUMFERENCE * (1 - highlight.score / 100)

  return (
    <section className="rounded-2xl border border-white/10 bg-card/80 px-6 pb-6 pt-5">
      <h3 className="text-center text-[18px] text-slate-200">Virality Score</h3>
      <div className="relative mx-auto mt-3 h-[168px] w-[168px]">
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90 drop-shadow-[0_0_10px_rgba(139,92,246,0.55)]">
          <defs>
            <linearGradient id="virality-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#a855f7" />
              <stop offset="1" stopColor="#60a5fa" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r={RADIUS} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="7" />
          <circle
            cx="60"
            cy="60"
            r={RADIUS}
            fill="none"
            stroke="url(#virality-ring)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            className="transition-[stroke-dashoffset] duration-700"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[44px] font-semibold text-white">{highlight.score}</span>
          <span className="mt-3 text-[20px] text-slate-400">/100</span>
        </div>
      </div>

      <ul className="mt-5 space-y-2.5">
        {highlight.factors.map((factor) => (
          <li key={factor.label} className="flex items-center gap-3 text-[14px]">
            <span className="w-28 shrink-0 text-slate-400">{factor.label}</span>
            <span className="h-1.5 flex-1 rounded-full bg-white/10">
              <span
                className="block h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-400 transition-[width] duration-500"
                style={{ width: `${factor.score}%` }}
              />
            </span>
            <span className="w-7 text-right tabular-nums text-slate-200">{factor.score}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
