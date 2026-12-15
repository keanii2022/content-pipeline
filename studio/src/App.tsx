import { useState } from 'react'
import { DEFAULT_CAPTION_TEMPLATE } from './fakeData'
import type { CaptionTemplateId, Video } from './fakeData'
import Home from './components/Home'
import ImportProgress from './components/ImportProgress'
import Editor from './components/Editor'
import CaptionPicker from './components/CaptionPicker'
import { SparkLogo } from './components/Icons'

type Screen =
  | { name: 'home' }
  | { name: 'importing'; video: Video }
  | { name: 'editor'; video: Video }

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const [templateId, setTemplateId] = useState<CaptionTemplateId>(DEFAULT_CAPTION_TEMPLATE)
  const [pickerOpen, setPickerOpen] = useState(false)

  function chooseTemplate(id: CaptionTemplateId) {
    setTemplateId(id)
    setPickerOpen(false)
  }

  return (
    <div className="min-h-screen px-6 py-8">
      <div className="mx-auto max-w-[1400px] rounded-[28px] border border-white/10 bg-panel/85 shadow-panel backdrop-blur">
        <header className="flex items-center justify-between border-b border-white/10 px-9 py-5">
          <button
            type="button"
            onClick={() => setScreen({ name: 'home' })}
            className="flex items-center gap-3 text-lg font-semibold text-white"
          >
            <SparkLogo className="h-10 w-10" />
            Clip Studio
          </button>
          <nav className="flex items-center gap-9 text-[17px]">
            <button
              type="button"
              onClick={() => setScreen({ name: 'home' })}
              className={screen.name === 'home' ? 'text-white' : 'text-slate-400 hover:text-slate-200'}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className={pickerOpen ? 'text-white' : 'text-slate-400 hover:text-slate-200'}
            >
              Caption templates
            </button>
          </nav>
        </header>

        {screen.name === 'home' && (
          <Home
            onOpenVideo={(video) => setScreen({ name: 'editor', video })}
            onStartImport={(video) => setScreen({ name: 'importing', video })}
          />
        )}
        {screen.name === 'importing' && (
          <ImportProgress
            video={screen.video}
            onDone={() => setScreen({ name: 'editor', video: screen.video })}
            onCancel={() => setScreen({ name: 'home' })}
          />
        )}
        {screen.name === 'editor' && (
          <Editor
            key={screen.video.id}
            video={screen.video}
            templateId={templateId}
            onOpenPicker={() => setPickerOpen(true)}
          />
        )}
      </div>

      {pickerOpen && (
        <CaptionPicker selectedId={templateId} onChoose={chooseTemplate} onClose={() => setPickerOpen(false)} />
      )}
    </div>
  )
}
