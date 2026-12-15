// Fake data for the preview shell. Shapes follow what the clip-mode pipeline
// produces (source video, scored highlights, caption looks) so wiring it up
// later is a swap of this file for real calls.

export type SourceKind = 'youtube' | 'twitch' | 'file'

export type ScoreFactor = {
  label: string
  score: number
}

export type Highlight = {
  id: string
  startSec: number
  endSec: number
  hookTitle: string
  score: number
  factors: ScoreFactor[]
  captionWords: string[]
  emphasisWords: number[]
}

export type Video = {
  id: string
  title: string
  lengthSec: number
  clipCount: number
  source: SourceKind
  thumbnail: string
  highlights: Highlight[]
}

export type CaptionTemplateId = 'modern' | 'hormozi' | 'neon'

export type CaptionTemplate = {
  id: CaptionTemplateId
  name: string
  description: string
}

export type Language = {
  code: string
  label: string
}

export const LONG_VIDEO_SEC = 60 * 60

function factors(hook: number, emotion: number, pacing: number, clarity: number): ScoreFactor[] {
  return [
    { label: 'Hook strength', score: hook },
    { label: 'Emotion', score: emotion },
    { label: 'Pacing', score: pacing },
    { label: 'Stands alone', score: clarity },
  ]
}

const podcastHighlights: Highlight[] = [
  {
    id: 'pod-1',
    startSec: 255,
    endSec: 302,
    hookTitle: 'Why AI clipping changes everything',
    score: 98,
    factors: factors(99, 95, 97, 98),
    captionWords: ['AI', 'CLIPPING', 'IS', 'A', 'GAME', 'CHANGER!'],
    emphasisWords: [0, 5],
  },
  {
    id: 'pod-2',
    startSec: 750,
    endSec: 798,
    hookTitle: 'The one metric I stopped tracking',
    score: 81,
    factors: factors(84, 72, 80, 86),
    captionWords: ['I', 'STOPPED', 'TRACKING', 'VIEWS', 'ENTIRELY'],
    emphasisWords: [3],
  },
  {
    id: 'pod-3',
    startSec: 1730,
    endSec: 1771,
    hookTitle: 'Posting daily nearly broke me',
    score: 95,
    factors: factors(96, 98, 90, 94),
    captionWords: ['POSTING', 'DAILY', 'NEARLY', 'BROKE', 'ME'],
    emphasisWords: [1, 3],
  },
  {
    id: 'pod-4',
    startSec: 2720,
    endSec: 2774,
    hookTitle: 'Your first 3 seconds decide it all',
    score: 92,
    factors: factors(97, 85, 93, 91),
    captionWords: ['YOUR', 'FIRST', '3', 'SECONDS', 'DECIDE', 'IT'],
    emphasisWords: [2, 3],
  },
]

const streamHighlights: Highlight[] = [
  {
    id: 'cy-1',
    startSec: 1210,
    endSec: 1249,
    hookTitle: 'One-shot the whole squad',
    score: 96,
    factors: factors(97, 96, 98, 90),
    captionWords: ['NO', 'WAY', 'THAT', 'JUST', 'WORKED!'],
    emphasisWords: [1, 4],
  },
  {
    id: 'cy-2',
    startSec: 4380,
    endSec: 4422,
    hookTitle: 'The car chase that went wrong',
    score: 88,
    factors: factors(90, 92, 86, 82),
    captionWords: ['WHY', 'IS', 'IT', 'ON', 'FIRE?!'],
    emphasisWords: [4],
  },
  {
    id: 'cy-3',
    startSec: 8015,
    endSec: 8060,
    hookTitle: 'Chat called it before I did',
    score: 79,
    factors: factors(78, 84, 75, 80),
    captionWords: ['CHAT', 'CALLED', 'IT', 'FIRST'],
    emphasisWords: [0],
  },
]

const talkHighlights: Highlight[] = [
  {
    id: 'ai-1',
    startSec: 400,
    endSec: 446,
    hookTitle: 'Creators will edit less, not more',
    score: 90,
    factors: factors(91, 84, 92, 93),
    captionWords: ['EDIT', 'LESS', 'POST', 'MORE'],
    emphasisWords: [1, 3],
  },
  {
    id: 'ai-2',
    startSec: 1925,
    endSec: 1968,
    hookTitle: 'The tool nobody talks about',
    score: 84,
    factors: factors(88, 76, 85, 86),
    captionWords: ['NOBODY', 'TALKS', 'ABOUT', 'THIS'],
    emphasisWords: [0],
  },
]

export const recentVideos: Video[] = [
  {
    id: 'vid-podcast',
    title: 'The Creators Roundtable - Ep. 12',
    lengthSec: 3930,
    clipCount: 14,
    source: 'youtube',
    thumbnail:
      'radial-gradient(circle at 55% 40%, #f4c7a1 0 9%, transparent 10%), radial-gradient(ellipse at 55% 95%, #1f2937 0 30%, transparent 31%), linear-gradient(135deg, #1e3a5f, #0f172a 60%, #312e81)',
    highlights: podcastHighlights,
  },
  {
    id: 'vid-stream',
    title: 'Cyberpunk Night City Stream',
    lengthSec: 11700,
    clipCount: 22,
    source: 'twitch',
    thumbnail:
      'radial-gradient(circle at 50% 45%, rgba(45, 212, 191, 0.55), transparent 35%), linear-gradient(180deg, #0f2e2e, #0b1220 55%, #3b0d2e)',
    highlights: streamHighlights,
  },
  {
    id: 'vid-talk',
    title: 'AI & Future of Content',
    lengthSec: 3300,
    clipCount: 8,
    source: 'file',
    thumbnail:
      'linear-gradient(90deg, #1e1b4b 0 50%, transparent 50%), radial-gradient(circle at 75% 40%, #e8b896 0 10%, transparent 11%), linear-gradient(135deg, #e5e7eb, #94a3b8)',
    highlights: talkHighlights,
  },
]

const importedHighlights: Highlight[] = podcastHighlights.map((h) => {
  const startSec = Math.round(h.startSec * 2.4)
  return { ...h, id: `new-${h.id}`, startSec, endSec: startSec + (h.endSec - h.startSec) }
})

// What a pasted link or picked file turns into after the fake import finishes.
export const importedVideoTemplate: Video = {
  id: 'vid-new',
  title: 'New import',
  lengthSec: 9660,
  clipCount: importedHighlights.length,
  source: 'youtube',
  thumbnail: 'linear-gradient(135deg, #312e81, #0f172a 55%, #1d4ed8)',
  highlights: importedHighlights,
}

export const captionTemplates: CaptionTemplate[] = [
  {
    id: 'modern',
    name: 'Modern Minimalist',
    description: 'Clean sans font on a subtle dark backplate.',
  },
  {
    id: 'hormozi',
    name: 'Bold Hormozi',
    description: 'Large bright yellow typography with heavy impact words.',
  },
  {
    id: 'neon',
    name: 'Neon Cyberpunk',
    description: 'Glowing cyber magenta labels for gaming highlights.',
  },
]

export const DEFAULT_CAPTION_TEMPLATE: CaptionTemplateId = 'hormozi'

export const languages: Language[] = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Spanish' },
  { code: 'pt', label: 'Portuguese' },
  { code: 'fr', label: 'French' },
  { code: 'de', label: 'German' },
]

export const importSteps = ['Fetching video', 'Transcribing', 'Finding the best moments', 'Scoring clips']

export function formatTime(totalSec: number): string {
  const sec = Math.max(0, Math.round(totalSec))
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = sec % 60
  const mm = String(m).padStart(2, '0')
  const ss = String(s).padStart(2, '0')
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`
}
