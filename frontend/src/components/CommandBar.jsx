import { useState } from 'react'

const COMMANDS = [
  { cmd: '/note', icon: 'edit_note', color: 'text-primary', help: 'Save current thought to journal' },
  { cmd: '/ask', icon: 'smart_toy', color: 'text-secondary', help: 'Ask the AI a question' },
  { cmd: '/mood', icon: 'tag', color: 'text-tertiary', help: 'Tag how you are feeling' },
]

/**
 * A single input that behaves like the CLI in the mockups:
 *  - typing "/" shows command hints
 *  - "/note <text>" adds a note
 *  - "/ask <question>" asks the AI
 *  - anything else typed + Enter is treated as a quick note
 */
export default function CommandBar({ onAddNote, onAsk, placeholder }) {
  const [value, setValue] = useState('')
  const [showHints, setShowHints] = useState(false)

  const submit = () => {
    const text = value.trim()
    if (!text) return

    if (text.startsWith('/note ')) {
      onAddNote(text.slice(6).trim())
    } else if (text.startsWith('/ask ')) {
      onAsk(text.slice(5).trim())
    } else if (text.startsWith('/')) {
      // unrecognized command, ignore submit and just show hints
      setShowHints(true)
      return
    } else {
      onAddNote(text)
    }
    setValue('')
    setShowHints(false)
  }

  return (
    <div className="relative">
      {showHints && (
        <div className="absolute bottom-[calc(100%+12px)] left-0 w-full mb-md backdrop-blur-xl bg-surface-container-lowest/90 rounded-2xl p-sm shadow-xl border border-outline-variant/20 message-bubble-in">
          <p className="text-[10px] font-bold text-outline uppercase tracking-widest mb-2 px-2">
            Common Commands
          </p>
          <div className="flex flex-col">
            {COMMANDS.map((c) => (
              <button
                key={c.cmd}
                onClick={() => {
                  setValue(`${c.cmd} `)
                  setShowHints(true)
                }}
                className="flex items-center gap-md p-md hover:bg-surface-container-low rounded-xl transition-colors text-left"
              >
                <div className={`w-8 h-8 rounded-lg bg-primary-container/20 flex items-center justify-center ${c.color}`}>
                  <span className="material-symbols-outlined text-[20px]">{c.icon}</span>
                </div>
                <div>
                  <p className="font-cli-command text-cli-command text-on-surface">{c.cmd}</p>
                  <p className="text-[12px] text-outline">{c.help}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="bg-surface-container-lowest rounded-full p-2 pr-2 flex items-center gap-2 border border-primary/5 cli-shadow">
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-container/20 text-primary shrink-0">
          <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
            terminal
          </span>
        </div>
        <input
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            setShowHints(e.target.value.startsWith('/'))
          }}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          onFocus={() => value.startsWith('/') && setShowHints(true)}
          placeholder={placeholder || "Type '/' for AI mindfulness tools..."}
          className="flex-1 bg-transparent border-none focus:ring-0 font-cli-command text-cli-command text-on-surface-variant placeholder:text-outline h-10"
        />
        <button
          onClick={submit}
          className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center hover:opacity-90 active:scale-90 transition-all shrink-0"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_upward</span>
        </button>
      </div>
    </div>
  )
}
