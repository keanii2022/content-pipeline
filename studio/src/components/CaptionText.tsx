import type { CSSProperties } from 'react'
import type { CaptionTemplateId } from '../fakeData'

type Props = {
  templateId: CaptionTemplateId
  words: string[]
  emphasisWords: number[]
}

const hormoziOutline: CSSProperties = {
  textShadow: '0 4px 0 #000, 2px 2px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000',
}

function sentenceCase(words: string[]): string {
  const text = words.join(' ').toLowerCase()
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export default function CaptionText({ templateId, words, emphasisWords }: Props) {
  if (templateId === 'modern') {
    return (
      <span className="inline-block rounded-lg bg-black/60 px-3 py-1.5 text-[20px] font-medium leading-snug text-white">
        {sentenceCase(words)}
      </span>
    )
  }

  if (templateId === 'neon') {
    return (
      <span className="text-[28px] font-extrabold uppercase italic leading-tight tracking-wide">
        {words.map((word, index) => {
          const emphasis = emphasisWords.includes(index)
          return (
            <span
              key={`${word}-${index}`}
              style={{
                color: emphasis ? '#a5f3fc' : '#f5d0fe',
                textShadow: emphasis
                  ? '0 0 6px #22d3ee, 0 0 16px #06b6d4'
                  : '0 0 6px #e879f9, 0 0 18px #d946ef',
              }}
            >
              {word}{' '}
            </span>
          )
        })}
      </span>
    )
  }

  return (
    <span className="text-[32px] font-black uppercase leading-[1.1] tracking-tight" style={hormoziOutline}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className={emphasisWords.includes(index) ? 'text-yellow-400' : 'text-white'}
        >
          {word}{' '}
        </span>
      ))}
    </span>
  )
}
