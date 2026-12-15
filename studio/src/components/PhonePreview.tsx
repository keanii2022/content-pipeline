import { useEffect, useState } from 'react'
import { formatTime } from '../fakeData'
import type { CaptionTemplateId, Highlight, Video } from '../fakeData'
import CaptionText from './CaptionText'
import { ExpandIcon, PauseIcon, PlayIcon, SignalIcons, VolumeIcon } from './Icons'

type Props = {
  video: Video
  highlight: Highlight
  templateId: CaptionTemplateId
  reframe: boolean
  captions: boolean
  hookTitle: boolean
}

const TICK_MS = 250

export default function PhonePreview({ video, highlight, templateId, reframe, captions, hookTitle }: Props) {
  const clipSec = highlight.endSec - highlight.startSec
  const [playing, setPlaying] = useState(false)
  const [playedSec, setPlayedSec] = useState(0)

  useEffect(() => {
    setPlayedSec(0)
  }, [highlight.id])

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setPlayedSec((sec) => (sec + TICK_MS / 1000) % clipSec)
    }, TICK_MS)
    return () => window.clearInterval(timer)
  }, [playing, clipSec])

  return (
    <div className="flex h-[650px] w-[350px] flex-col overflow-hidden rounded-[30px] border border-white/15 bg-black shadow-glow">
      <div className="flex items-center justify-between px-6 pb-2 pt-4 text-[15px] font-semibold text-white">
        <span>9:16</span>
        <SignalIcons className="h-3 w-14" />
      </div>

      <div className="relative flex-1 overflow-hidden bg-[#0b0d14]">
        <div
          className={
            'absolute inset-x-0 transition-all duration-500 ' + (reframe ? 'inset-y-0' : 'top-[34%] h-[200px]')
          }
          style={{ backgroundImage: video.thumbnail, backgroundSize: 'cover' }}
        >
          <Speaker />
          {reframe && (
            <div className="absolute left-1/2 top-[17%] h-[150px] w-[140px] -translate-x-1/2 rounded-xl border-2 border-violet-400/90 shadow-glow-sm" />
          )}
        </div>

        {hookTitle && (
          <div className="absolute inset-x-6 top-5 rounded-xl bg-white px-3 py-2 text-center text-[16px] font-bold leading-tight text-black shadow-lg">
            {highlight.hookTitle}
          </div>
        )}

        {captions && (
          <div className="absolute inset-x-5 top-[54%] text-center">
            <CaptionText
              templateId={templateId}
              words={highlight.captionWords}
              emphasisWords={highlight.emphasisWords}
            />
          </div>
        )}
      </div>

      <div className="bg-black px-5 pb-5 pt-3">
        <div className="h-1 rounded-full bg-white/20">
          <div className="h-full rounded-full bg-white" style={{ width: `${(playedSec / clipSec) * 100}%` }} />
        </div>
        <div className="mt-4 flex items-center gap-4 text-white">
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause' : 'Play'}>
            {playing ? <PauseIcon className="h-6 w-6" /> : <PlayIcon className="h-6 w-6" />}
          </button>
          <VolumeIcon className="h-6 w-6" />
          <span className="flex-1 text-[13px] tabular-nums text-slate-300">
            {formatTime(playedSec)} / {formatTime(clipSec)}
          </span>
          <ExpandIcon className="h-5 w-5" />
        </div>
      </div>
    </div>
  )
}

/** Head-and-shoulders stand-in so the face-tracking box has something to frame. */
function Speaker() {
  return (
    <div className="absolute inset-x-0 bottom-0 top-[18%]">
      <div className="absolute left-1/2 top-[3%] h-[110px] w-[92px] -translate-x-1/2 rounded-[46%] bg-gradient-to-b from-[#e9b994] to-[#b9825e]" />
      <div className="absolute left-1/2 top-[2%] h-[38px] w-[96px] -translate-x-1/2 rounded-t-[48px] bg-[#3b2a20]" />
      <div className="absolute left-1/2 top-[33%] h-[70%] w-[78%] -translate-x-1/2 rounded-t-[120px] bg-gradient-to-b from-[#1f2330] to-[#0d0f16]" />
    </div>
  )
}
