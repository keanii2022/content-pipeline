import { useEffect, useState } from 'react'
import { importSteps } from '../fakeData'
import type { Video } from '../fakeData'
import { CheckIcon } from './Icons'

type Props = {
  video: Video
  onDone: () => void
  onCancel: () => void
}

const TICK_MS = 60
const PERCENT_PER_TICK = 1.5

export default function ImportProgress({ video, onDone, onCancel }: Props) {
  const [percent, setPercent] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPercent((p) => Math.min(100, p + PERCENT_PER_TICK))
    }, TICK_MS)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (percent >= 100) onDone()
  }, [percent, onDone])

  const activeStep = Math.min(importSteps.length - 1, Math.floor((percent / 100) * importSteps.length))

  return (
    <main className="flex min-h-[640px] items-center justify-center px-9 py-16">
      <div className="w-[520px] rounded-3xl border border-white/10 bg-card/80 p-8 shadow-glow">
        <p className="text-[13px] font-medium uppercase tracking-wider text-slate-400">Working on it</p>
        <h2 className="mt-1 truncate text-2xl font-semibold text-white">{video.title}</h2>

        <div className="mt-6 h-2.5 rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500 shadow-glow-sm transition-[width]"
            style={{ width: `${percent}%` }}
          />
        </div>

        <ol className="mt-6 space-y-3">
          {importSteps.map((step, index) => {
            const done = index < activeStep || percent >= 100
            const active = index === activeStep && !done
            return (
              <li key={step} className="flex items-center gap-3">
                <span
                  className={
                    done
                      ? 'flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400 text-ink'
                      : active
                        ? 'h-6 w-6 animate-pulse rounded-full border-2 border-violet-400'
                        : 'h-6 w-6 rounded-full border-2 border-white/15'
                  }
                >
                  {done && <CheckIcon className="h-4 w-4" />}
                </span>
                <span className={done || active ? 'text-slate-100' : 'text-slate-500'}>{step}</span>
              </li>
            )
          })}
        </ol>

        <div className="mt-8 flex justify-end">
          <button type="button" onClick={onCancel} className="text-sm text-slate-400 hover:text-slate-200">
            Cancel
          </button>
        </div>
      </div>
    </main>
  )
}
