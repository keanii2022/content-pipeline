import { useRef, useState } from 'react'
import type { DragEvent, FormEvent } from 'react'
import { LONG_VIDEO_SEC, formatTime, importedVideoTemplate, recentVideos } from '../fakeData'
import type { SourceKind, Video } from '../fakeData'
import TimeRangeDialog from './TimeRangeDialog'
import {
  ArrowRightIcon,
  CloudUploadIcon,
  PencilIcon,
  ShareUpIcon,
  StreamGlyph,
  VideoLinkGlyph,
} from './Icons'

type Props = {
  onOpenVideo: (video: Video) => void
  onStartImport: (video: Video) => void
}

// A picked file is treated as a short clip so the flow skips the range chooser;
// pasted links are treated as long VODs so it shows.
const FAKE_FILE_LENGTH_SEC = 22 * 60

function videoFromLink(link: string): Video {
  let host = 'link'
  try {
    host = new URL(link).hostname.replace(/^www\./, '')
  } catch {
    host = link.slice(0, 40)
  }
  const source: SourceKind = host.includes('twitch') ? 'twitch' : 'youtube'
  return { ...importedVideoTemplate, id: `new-${Date.now()}`, title: `New video from ${host}`, source }
}

function videoFromFile(file: File): Video {
  return {
    ...importedVideoTemplate,
    id: `file-${Date.now()}`,
    title: file.name,
    source: 'file',
    lengthSec: FAKE_FILE_LENGTH_SEC,
  }
}

export default function Home({ onOpenVideo, onStartImport }: Props) {
  const [link, setLink] = useState('')
  const [pending, setPending] = useState<Video | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)

  function begin(video: Video) {
    if (video.lengthSec > LONG_VIDEO_SEC) {
      setPending(video)
    } else {
      onStartImport(video)
    }
  }

  function submitLink(event: FormEvent) {
    event.preventDefault()
    if (link.trim() === '') return
    begin(videoFromLink(link.trim()))
  }

  function pickFile(files: FileList | null) {
    if (files && files.length > 0) begin(videoFromFile(files[0]))
  }

  function dropFile(event: DragEvent) {
    event.preventDefault()
    pickFile(event.dataTransfer.files)
  }

  return (
    <main className="px-9 pb-9 pt-10">
      <section
        onClick={() => fileInput.current?.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={dropFile}
        className="relative mx-auto flex h-[340px] max-w-[620px] cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-indigo-400/80 bg-white/[0.015] shadow-glow"
      >
        <SourceChips />
        <CloudUploadIcon className="h-24 w-24 text-slate-400" />
        <h1 className="mt-3 text-[32px] font-semibold tracking-tight text-white">Upload Video or Paste Link</h1>
        <form onSubmit={submitLink} onClick={(event) => event.stopPropagation()} className="relative mt-6 w-[390px]">
          <input
            value={link}
            onChange={(event) => setLink(event.target.value)}
            placeholder="Paste Link (YouTube, Twitch, VOD, etc.)"
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-4 pr-12 text-[16px] text-slate-100 placeholder:text-slate-500 focus:border-violet-400/70 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Start"
            disabled={link.trim() === ''}
            className="absolute right-1.5 top-1.5 rounded-lg bg-gradient-to-r from-violet-500 to-blue-500 p-2 text-white disabled:opacity-30"
          >
            <ArrowRightIcon className="h-5 w-5" />
          </button>
        </form>
        <p className="mt-3 text-sm text-slate-500">or drop a video file here, or click to pick one</p>
        <input
          ref={fileInput}
          type="file"
          accept="video/*"
          className="hidden"
          onChange={(event) => pickFile(event.target.files)}
        />
      </section>

      <h2 className="mb-5 mt-10 text-2xl text-slate-200">Recent Video Projects</h2>
      <div className="grid grid-cols-3 gap-5">
        {recentVideos.map((video) => (
          <VideoCard key={video.id} video={video} onOpen={() => onOpenVideo(video)} />
        ))}
      </div>

      {pending && (
        <TimeRangeDialog
          video={pending}
          onCancel={() => setPending(null)}
          onConfirm={() => {
            onStartImport(pending)
            setPending(null)
          }}
        />
      )}
    </main>
  )
}

function SourceChips() {
  return (
    <div className="pointer-events-none absolute -left-14 top-10">
      <div className="ml-5 flex h-[82px] w-[82px] items-center justify-center rounded-2xl border border-white/10 bg-[#161a26] shadow-[0_0_30px_-4px_rgba(239,68,68,0.55)]">
        <VideoLinkGlyph className="h-11 w-11 text-red-500" />
      </div>
      <div className="-mt-1 flex h-[82px] w-[82px] items-center justify-center rounded-2xl border border-white/10 bg-[#161a26] shadow-[0_0_30px_-4px_rgba(168,85,247,0.6)]">
        <StreamGlyph className="h-11 w-11 text-violet-400" />
      </div>
      <div className="-mt-3 ml-8 flex h-[88px] w-[72px] items-center justify-center rounded-xl rounded-tr-[22px] border-2 border-blue-400/80 bg-[#141a2a] shadow-[0_0_26px_-2px_rgba(96,165,250,0.6)]">
        <span className="text-xl font-bold text-blue-400">MP4</span>
      </div>
    </div>
  )
}

function VideoCard({ video, onOpen }: { video: Video; onOpen: () => void }) {
  const button =
    'flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[17px] text-slate-200 hover:bg-white/[0.08]'
  return (
    <article className="rounded-2xl border border-white/10 bg-card/80 p-4">
      <div className="flex gap-4">
        <div
          className="relative h-[118px] w-[200px] shrink-0 rounded-xl"
          style={{ backgroundImage: video.thumbnail }}
        >
          <span className="absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 text-[15px] text-white">
            {formatTime(video.lengthSec)}
          </span>
        </div>
        <div className="min-w-0">
          <h3 className="text-[21px] font-medium leading-snug text-white">{video.title}</h3>
          <p className="mt-1.5 text-[16px] text-slate-400">{formatTime(video.lengthSec)}</p>
          <p className="mt-1.5 text-[16px] text-slate-400">{video.clipCount} AI Clips Generated</p>
        </div>
      </div>
      <div className="mt-4 flex justify-between border-t border-white/10 pt-4">
        <button type="button" onClick={onOpen} className={button}>
          <PencilIcon className="h-[18px] w-[18px]" />
          Edit
        </button>
        <button type="button" onClick={onOpen} className={button}>
          <ShareUpIcon className="h-[18px] w-[18px]" />
          Export
        </button>
      </div>
    </article>
  )
}
