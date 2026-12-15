import { useState } from 'react'
import { LONG_VIDEO_SEC, formatTime } from '../fakeData'
import type { Video } from '../fakeData'
import { CloseIcon } from './Icons'

type Props = {
  video: Video
  onCancel: () => void
  onConfirm: (startSec: number, endSec: number) => void
}

const STEP_SEC = 60
const MIN_SPAN_SEC = 5 * 60

export default function TimeRangeDialog({ video, onCancel, onConfirm }: Props) {
  const length = video.lengthSec
  const [startSec, setStartSec] = useState(0)
  const [endSec, setEndSec] = useState(Math.min(length, LONG_VIDEO_SEC))

  const left = (startSec / length) * 100
  const width = ((endSec - startSec) / length) * 100

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/75 backdrop-blur-sm">
      <div className="w-[560px] rounded-3xl border border-white/10 bg-panel p-8 shadow-glow">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[13px] font-medium uppercase tracking-wider text-slate-400">Long video</p>
            <h2 className="mt-1 text-2xl font-semibold text-white">Which part should we scan?</h2>
          </div>
          <button type="button" onClick={onCancel} aria-label="Close" className="text-slate-400 hover:text-white">
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>
        <p className="mt-3 text-slate-400">
          {video.title} is {formatTime(length)} long. Pick a range and only that part gets transcribed and clipped.
        </p>

        <div className="relative mt-8 h-6">
          <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-white/10" />
          <div
            className="absolute top-1/2 h-2 -translate-y-1/2 rounded-full bg-gradient-to-r from-violet-500 to-blue-500 shadow-glow-sm"
            style={{ left: `${left}%`, width: `${width}%` }}
          />
          <input
            type="range"
            aria-label="Start"
            min={0}
            max={length}
            step={STEP_SEC}
            value={startSec}
            onChange={(event) => setStartSec(Math.min(Number(event.target.value), endSec - MIN_SPAN_SEC))}
            className="range-thumb absolute inset-0 h-6 w-full"
          />
          <input
            type="range"
            aria-label="End"
            min={0}
            max={length}
            step={STEP_SEC}
            value={endSec}
            onChange={(event) => setEndSec(Math.max(Number(event.target.value), startSec + MIN_SPAN_SEC))}
            className="range-thumb absolute inset-0 h-6 w-full"
          />
        </div>
        <div className="mt-3 flex justify-between text-sm text-slate-400">
          <span>{formatTime(startSec)}</span>
          <span className="text-slate-200">{formatTime(endSec - startSec)} selected</span>
          <span>{formatTime(endSec)}</span>
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-white/10 px-5 py-2.5 text-slate-300 hover:bg-white/5"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(startSec, endSec)}
            className="rounded-xl bg-gradient-to-r from-violet-500 to-blue-500 px-5 py-2.5 font-medium text-white shadow-glow-sm"
          >
            Find clips in this range
          </button>
        </div>
      </div>
    </div>
  )
}
