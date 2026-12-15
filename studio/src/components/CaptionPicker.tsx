import { useEffect } from 'react'
import { captionTemplates } from '../fakeData'
import type { CaptionTemplateId } from '../fakeData'
import { CheckIcon, CloseIcon } from './Icons'

type Props = {
  selectedId: CaptionTemplateId
  onChoose: (id: CaptionTemplateId) => void
  onClose: () => void
}

export default function CaptionPicker({ selectedId, onChoose, onClose }: Props) {
  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#02030a]/90 backdrop-blur-sm"
    >
      <div onClick={(event) => event.stopPropagation()} className="relative w-[1240px] max-w-[94vw] px-4">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-12 right-4 text-slate-500 hover:text-white"
        >
          <CloseIcon className="h-7 w-7" />
        </button>
        <h2 className="text-center text-[22px] font-medium uppercase tracking-wide text-slate-400">
          Choose visual caption template
        </h2>
        <div className="mt-6 grid grid-cols-3 gap-6">
          {captionTemplates.map((template) => {
            const selected = template.id === selectedId
            return (
              <button
                key={template.id}
                type="button"
                onClick={() => onChoose(template.id)}
                className={
                  'flex min-h-[220px] flex-col rounded-2xl p-7 text-left transition-colors ' +
                  (selected
                    ? 'border-[3px] border-violet-500 bg-[#0d0624] shadow-glow-sm'
                    : 'border border-white/10 bg-[#121319] hover:border-white/25')
                }
              >
                <div className="flex w-full items-start justify-between gap-3">
                  <h3 className="text-[22px] font-semibold text-white">{template.name}</h3>
                  {selected && (
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-[#0d0624]">
                      <CheckIcon className="h-6 w-6" />
                    </span>
                  )}
                </div>
                <p className="mt-2 text-[20px] leading-snug text-slate-400">{template.description}</p>
                <p className="mt-auto pt-6 text-[18px] text-slate-500">{selected ? 'Applied' : 'Ready to apply'}</p>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
