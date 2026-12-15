import { useEffect, useState } from 'react'
import { captionTemplates, formatTime, languages } from '../fakeData'
import type { CaptionTemplateId, Highlight, Video } from '../fakeData'
import PhonePreview from './PhonePreview'
import ViralityCard from './ViralityCard'
import { ChevronDownIcon, CloseIcon, DownloadIcon, ShareUpIcon } from './Icons'

type Props = {
  video: Video
  templateId: CaptionTemplateId
  onOpenPicker: () => void
}

type SwitchKey = 'reframe' | 'captions' | 'audio' | 'hookTitle'

const switchLabels: { key: SwitchKey; label: string }[] = [
  { key: 'reframe', label: 'Auto-Reframe 9:16' },
  { key: 'captions', label: 'Dynamic Captions' },
  { key: 'audio', label: 'Smart Audio Enhance' },
  { key: 'hookTitle', label: 'Hook Title' },
]

const downloadTargets = [
  { id: 'tiktok', label: 'TikTok', glyph: 'TT', tint: 'from-pink-500 to-cyan-400' },
  { id: 'reels', label: 'Reels', glyph: 'R', tint: 'from-fuchsia-500 to-amber-400' },
  { id: 'shorts', label: 'Shorts', glyph: 'S', tint: 'from-red-500 to-rose-400' },
]

const label = 'text-[14px] font-medium uppercase tracking-wider text-slate-400'

export default function Editor({ video, templateId, onOpenPicker }: Props) {
  const byScore = [...video.highlights].sort((a, b) => b.score - a.score)
  const [selectedId, setSelectedId] = useState(byScore[0].id)
  const [switches, setSwitches] = useState<Record<SwitchKey, boolean>>({
    reframe: true,
    captions: true,
    audio: true,
    hookTitle: false,
  })
  const [language, setLanguage] = useState(languages[0].code)
  const [youtubeOpen, setYoutubeOpen] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)

  useEffect(() => {
    if (notice === null) return
    const timer = window.setTimeout(() => setNotice(null), 2600)
    return () => window.clearTimeout(timer)
  }, [notice])

  const highlight = video.highlights.find((h) => h.id === selectedId) ?? byScore[0]
  const rank = byScore.findIndex((h) => h.id === highlight.id) + 1
  const templateName = captionTemplates.find((t) => t.id === templateId)?.name ?? ''

  return (
    <main className="relative grid grid-cols-[minmax(0,1fr)_350px_350px] gap-10 px-9 pb-9 pt-8">
      <div>
        <h2 className={label}>Source Media</h2>
        <div className="mt-4 flex max-w-[380px] gap-4 rounded-xl border border-white/10 bg-card/80 p-3">
          <div
            className="relative h-[80px] w-[128px] shrink-0 rounded-lg"
            style={{ backgroundImage: video.thumbnail }}
          >
            <span className="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1 text-[12px] text-white">
              {formatTime(video.lengthSec)}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-[17px] leading-snug text-white">{video.title}</p>
            <p className="mt-1 text-[14px] text-slate-400">{formatTime(video.lengthSec)}</p>
          </div>
        </div>

        <h2 className={label + ' mt-10'}>Selected Moment</h2>
        <div className="mt-4 max-w-[440px] rounded-xl border border-white/10 bg-card/60 p-5">
          <p className="text-[22px] font-semibold leading-snug text-white">{highlight.hookTitle}</p>
          <p className="mt-2 text-[15px] text-slate-400">
            {formatTime(highlight.startSec)} – {formatTime(highlight.endSec)} ·{' '}
            {highlight.endSec - highlight.startSec}s · #{rank} of {byScore.length} by score
          </p>
        </div>

        <h2 className={label + ' mt-10'}>Highlights</h2>
        <Timeline
          video={video}
          selectedId={highlight.id}
          onSelect={setSelectedId}
        />
      </div>

      <div className="flex justify-center">
        <PhonePreview
          video={video}
          highlight={highlight}
          templateId={templateId}
          reframe={switches.reframe}
          captions={switches.captions}
          hookTitle={switches.hookTitle}
        />
      </div>

      <div>
        <h2 className={label}>AI Actions &amp; Export</h2>
        <ul className="mt-4 space-y-4">
          {switchLabels.map(({ key, label: text }) => (
            <li key={key} className="flex items-center justify-between">
              <span className="text-[18px] text-slate-200">{text}</span>
              <Switch
                on={switches[key]}
                label={text}
                onToggle={() => setSwitches({ ...switches, [key]: !switches[key] })}
              />
            </li>
          ))}
          <li className="flex items-center justify-between">
            <span className="text-[18px] text-slate-200">Caption Style</span>
            <button
              type="button"
              onClick={onOpenPicker}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[15px] text-slate-200 hover:bg-white/[0.08]"
            >
              {templateName}
              <ChevronDownIcon className="h-4 w-4 text-slate-400" />
            </button>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-[18px] text-slate-200">Language</span>
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              className="rounded-lg border border-white/10 bg-[#161b27] px-3 py-1.5 text-[15px] text-slate-200 focus:outline-none"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </li>
        </ul>

        <div className="mt-6">
          <ViralityCard highlight={highlight} />
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {downloadTargets.map((target) => (
            <button
              key={target.id}
              type="button"
              onClick={() => setNotice(`Preview only: no ${target.label} file was made.`)}
              className="flex flex-col items-center rounded-2xl border border-white/10 bg-card/80 px-2 pb-4 pt-5 hover:border-violet-400/50"
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${target.tint} text-[17px] font-black text-white`}
              >
                {target.glyph}
              </span>
              <span className="mt-3 text-[16px] text-slate-200">{target.label}</span>
              <span className="mt-3 w-full border-t border-white/10" />
              <DownloadIcon className="mt-3 h-6 w-6 text-slate-400" />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setYoutubeOpen(true)}
          className="mt-3 flex w-full items-center justify-between rounded-2xl border border-white/10 bg-card/80 px-5 py-4 hover:border-violet-400/50"
        >
          <span className="text-left">
            <span className="block text-[16px] text-slate-200">Post to YouTube</span>
            <span className="block text-[13px] text-slate-500">You type the title, you click post</span>
          </span>
          <ShareUpIcon className="h-6 w-6 text-slate-400" />
        </button>
      </div>

      {youtubeOpen && (
        <YoutubeDialog
          defaultTitle={highlight.hookTitle}
          onClose={() => setYoutubeOpen(false)}
          onPost={() => {
            setYoutubeOpen(false)
            setNotice('Preview only: nothing was posted.')
          }}
        />
      )}

      {notice && (
        <div className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-white/10 bg-panel px-5 py-3 text-slate-200 shadow-glow">
          {notice}
        </div>
      )}
    </main>
  )
}

function Switch({ on, label, onToggle }: { on: boolean; label: string; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onToggle}
      className={
        'relative h-[30px] w-[64px] rounded-full transition-colors ' +
        (on ? 'bg-gradient-to-r from-violet-500 to-blue-500 shadow-glow-sm' : 'bg-white/10')
      }
    >
      <span
        className={
          'absolute top-1/2 -translate-y-1/2 text-[11px] font-semibold ' +
          (on ? 'left-2.5 text-white' : 'right-2 text-slate-400')
        }
      >
        {on ? 'ON' : 'OFF'}
      </span>
      <span
        className={
          'absolute top-[3px] h-6 w-6 rounded-full bg-white transition-all ' + (on ? 'left-[37px]' : 'left-[3px]')
        }
      />
    </button>
  )
}

// Each moment is drawn at least this wide so short clips in long videos stay clickable.
const MIN_SEGMENT_PERCENT = 9

function Timeline({
  video,
  selectedId,
  onSelect,
}: {
  video: Video
  selectedId: string
  onSelect: (id: string) => void
}) {
  const inTimeOrder: Highlight[] = [...video.highlights].sort((a, b) => a.startSec - b.startSec)

  return (
    <div className="mt-4 max-w-[580px]">
      <div className="relative h-12 rounded-xl border border-white/10 bg-card/80">
        <div className="absolute inset-x-3 top-1/2 h-2 -translate-y-1/2 rounded-full bg-white/10" />
        <div className="absolute inset-x-3 inset-y-0">
          {inTimeOrder.map((h, index) => {
            const left = (h.startSec / video.lengthSec) * 100
            const width = Math.max(MIN_SEGMENT_PERCENT, ((h.endSec - h.startSec) / video.lengthSec) * 100)
            const selected = h.id === selectedId
            const purple = index % 2 === 0
            return (
              <button
                key={h.id}
                type="button"
                aria-label={`Highlight at ${formatTime(h.startSec)}`}
                onClick={() => onSelect(h.id)}
                className="absolute inset-y-0 flex items-center"
                style={{ left: `${left}%`, width: `${width}%` }}
              >
                <span className={'h-7 w-[3px] rounded ' + (purple ? 'bg-violet-400' : 'bg-blue-400')} />
                <span
                  className={
                    'h-2.5 flex-1 rounded-full ' +
                    (purple ? 'bg-violet-500' : 'bg-blue-400') +
                    (selected ? ' shadow-glow-sm brightness-125' : ' opacity-80')
                  }
                />
                <span className={'h-7 w-[3px] rounded ' + (purple ? 'bg-violet-400' : 'bg-blue-400')} />
              </button>
            )
          })}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {inTimeOrder.map((h) => (
          <button
            key={h.id}
            type="button"
            onClick={() => onSelect(h.id)}
            className={
              'rounded-md px-2 py-1 text-[13px] tabular-nums transition-colors ' +
              (h.id === selectedId
                ? 'bg-violet-500/35 text-white ring-1 ring-violet-400'
                : 'bg-violet-500/15 text-violet-200 hover:bg-violet-500/25')
            }
          >
            {formatTime(h.startSec)} - {h.score}/100
          </button>
        ))}
      </div>
    </div>
  )
}

function YoutubeDialog({
  defaultTitle,
  onClose,
  onPost,
}: {
  defaultTitle: string
  onClose: () => void
  onPost: () => void
}) {
  const [title, setTitle] = useState('')

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/75 backdrop-blur-sm">
      <div className="w-[520px] rounded-3xl border border-white/10 bg-panel p-8 shadow-glow">
        <div className="flex items-start justify-between">
          <h2 className="text-2xl font-semibold text-white">Post to YouTube</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="text-slate-400 hover:text-white">
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>
        <p className="mt-2 text-slate-400">Type the title yourself. Nothing posts until you click Post.</p>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder={defaultTitle}
          className="mt-5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-slate-100 placeholder:text-slate-600 focus:border-violet-400/70 focus:outline-none"
        />
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/10 px-5 py-2.5 text-slate-300 hover:bg-white/5"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onPost}
            disabled={title.trim() === ''}
            className="rounded-xl bg-gradient-to-r from-violet-500 to-blue-500 px-5 py-2.5 font-medium text-white shadow-glow-sm disabled:opacity-30 disabled:shadow-none"
          >
            Post
          </button>
        </div>
      </div>
    </div>
  )
}
