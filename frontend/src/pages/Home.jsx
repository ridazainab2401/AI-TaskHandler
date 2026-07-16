import { useState } from 'react'
import CommandBar from '../components/CommandBar.jsx'

const MOODS = [
  { emoji: '😊', label: 'Happy', bg: 'bg-[#FFF9C4]/40' },
  { emoji: '🥰', label: 'Loved', bg: 'bg-[#FCE4EC]/40' },
  { emoji: '😐', label: 'Neutral', bg: 'bg-[#E0F2F1]/40' },
  { emoji: '😠', label: 'Angry', bg: 'bg-[#FFEBEE]/40' },
  { emoji: '😢', label: 'Sad', bg: 'bg-[#EDE7F6]/40' },
]

export default function Home({ notes, onAddNote, onAsk, onNavigate, error }) {
  const [mood, setMood] = useState('Neutral')
  const latestNote = notes[0]

  return (
    <main className="max-w-2xl md:max-w-4xl lg:max-w-5xl mx-auto px-safe-margin md:px-xl pt-sm md:pt-lg pb-40 md:pb-24">
      <header className="md:hidden flex justify-between items-center w-full py-md sticky top-0 z-40 bg-background/80 backdrop-blur-md -mx-safe-margin px-safe-margin">
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary tracking-tight">
          Mind&amp;Me
        </h1>
        <span className="material-symbols-outlined text-outline">settings</span>
      </header>

      <section className="mb-xl mt-md">
        <span className="text-outline font-interface-label">Good day,</span>
        <h2 className="font-display text-display text-primary leading-tight">Rida</h2>
        <p className="text-on-surface-variant font-body-md mt-2 opacity-80 italic">
          "Stillness is the root of all movement."
        </p>
      </section>

      <section className="mb-xl p-lg rounded-[24px] bg-surface-container-lowest shadow-sm border border-primary/5">
        <div className="flex justify-between items-center mb-md">
          <h3 className="font-interface-label text-on-surface">How are you feeling today?</h3>
          <span className="material-symbols-outlined text-outline text-[20px]">calendar_today</span>
        </div>
        <div className="flex justify-between items-center gap-2 overflow-x-auto pb-2">
          {MOODS.map((m) => {
            const active = mood === m.label
            return (
              <button
                key={m.label}
                onClick={() => setMood(m.label)}
                className="flex flex-col items-center gap-1 transition-all duration-300"
              >
                <div
                  className={`flex items-center justify-center rounded-full ${m.bg} ${
                    active ? 'w-13 h-13 border-2 border-primary/20 mood-bubble-active' : 'w-12 h-12'
                  }`}
                >
                  <span className={active ? 'text-3xl' : 'text-2xl'}>{m.emoji}</span>
                </div>
                {active && <span className="text-xs font-medium text-primary">{m.label}</span>}
              </button>
            )
          })}
        </div>
      </section>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-md mb-xl">
        <QuickAction
          icon="edit_note"
          iconBg="bg-primary-container/20 text-primary"
          title="Add Note"
          subtitle="Capture your thoughts instantly."
          onClick={() => onNavigate('journal')}
        />
        <QuickAction
          icon="psychology"
          iconBg="bg-secondary-container/30 text-secondary"
          title="Ask AI"
          subtitle="Explore your subconscious."
          onClick={() => onNavigate('chat')}
        />
        <QuickAction
          icon="auto_stories"
          iconBg="bg-tertiary-container/20 text-tertiary"
          title="My Library"
          subtitle="Review past reflections."
          onClick={() => onNavigate('library')}
        />
        <QuickAction
          icon="ios_share"
          iconBg="bg-outline-variant/20 text-outline"
          title="Export"
          subtitle="Save a note as a text file."
          onClick={() => onNavigate('library')}
        />
      </section>

      {latestNote && (
        <section className="mb-xl">
          <div className="flex justify-between items-center mb-md">
            <h3 className="font-interface-label text-on-surface">Recent Reflection</h3>
            <button onClick={() => onNavigate('library')} className="text-xs text-primary font-bold">
              View All
            </button>
          </div>
          <div className="p-lg rounded-[24px] bg-surface-container-lowest border border-primary/5 shadow-sm">
            <p className="text-on-surface-variant font-body-md line-clamp-2 italic">
              "{latestNote.text}"
            </p>
          </div>
        </section>
      )}

      {error && (
        <div className="mb-md p-md rounded-xl bg-error-container text-on-error-container text-sm">
          {error}
        </div>
      )}

      <div className="fixed bottom-24 md:bottom-8 left-1/2 md:left-[calc(50%+8rem)] -translate-x-1/2 w-[90%] max-w-lg z-40">
        <CommandBar onAddNote={onAddNote} onAsk={onAsk} />
      </div>
    </main>
  )
}

function QuickAction({ icon, iconBg, title, subtitle, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group p-lg rounded-[24px] bg-surface-container-low text-left transition-all hover:bg-surface-container-high active:scale-95"
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-sm ${iconBg}`}>
        <span className="material-symbols-outlined text-[32px]">{icon}</span>
      </div>
      <h4 className="font-interface-label text-on-surface">{title}</h4>
      <p className="text-[12px] text-outline mt-1 leading-tight">{subtitle}</p>
    </button>
  )
}
