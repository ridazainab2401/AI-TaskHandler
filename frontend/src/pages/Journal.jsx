import { useState } from 'react'
import CommandBar from '../components/CommandBar.jsx'

export default function Journal({ onAddNote, onAsk, onBack, saving }) {
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [saved, setSaved] = useState(false)

  const now = new Date()
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })

  const handleSave = async () => {
    const combined = title.trim() ? `${title.trim()}\n\n${text.trim()}` : text.trim()
    if (!combined) return
    await onAddNote(combined)
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
    setTitle('')
    setText('')
  }

  return (
    <main className="max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto px-safe-margin md:px-xl pt-24 pb-40 md:pb-24 flex flex-col min-h-screen">
      <header className="fixed top-0 left-0 md:left-64 w-full md:w-[calc(100%-16rem)] z-50 bg-background flex justify-between items-center px-safe-margin md:px-xl py-md">
        <div className="flex items-center gap-md">
          <button
            onClick={onBack}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low text-on-surface hover:opacity-80 transition-opacity active:scale-95"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary tracking-tight md:hidden">
            Mind&amp;Me
          </h1>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-primary text-on-primary px-lg py-sm rounded-full font-interface-label text-interface-label hover:opacity-90 active:scale-95 transition-all shadow-sm disabled:opacity-60"
        >
          {saved ? 'Saved' : saving ? 'Saving…' : 'Save'}
        </button>
      </header>

      <div className="mb-lg space-y-unit">
        <div className="flex items-center gap-sm text-outline">
          <span className="material-symbols-outlined text-[18px]">calendar_today</span>
          <span className="font-interface-label text-interface-label">{dateStr}</span>
        </div>
        <div className="flex items-center gap-sm text-outline">
          <span className="material-symbols-outlined text-[18px]">schedule</span>
          <span className="font-interface-label text-interface-label">{timeStr}</span>
        </div>
      </div>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title your reflection..."
        className="w-full bg-transparent border-none focus:ring-0 font-headline-lg-mobile text-headline-lg-mobile text-on-surface placeholder:text-outline-variant p-0 mb-md"
      />

      <div className="relative w-full flex-1">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start writing from the heart..."
          className="w-full min-h-[40vh] bg-transparent border-none focus:ring-0 font-body-lg text-body-lg text-on-surface-variant placeholder:text-outline-variant leading-relaxed p-0 resize-none"
        />
        <div className="mt-4 flex justify-end">
          <div className="flex items-center gap-xs bg-secondary-container/80 backdrop-blur-md px-md py-xs rounded-full border border-secondary/10">
            <span className="material-symbols-outlined text-[18px] text-on-secondary-container">eco</span>
            <span className="text-[12px] font-interface-label text-on-secondary-container uppercase tracking-wider">
              Calm
            </span>
          </div>
        </div>
      </div>

      <div className="fixed bottom-24 md:bottom-8 left-1/2 md:left-[calc(50%+8rem)] -translate-x-1/2 w-[90%] max-w-lg z-40">
        <CommandBar
          onAddNote={onAddNote}
          onAsk={onAsk}
          placeholder="Type '/' for AI mindfulness tools..."
        />
      </div>
    </main>
  )
}
