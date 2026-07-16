import { useEffect, useRef, useState } from 'react'

export default function Chat({ messages, onAsk, loading }) {
  const [value, setValue] = useState('')
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const submit = () => {
    const q = value.trim()
    if (!q || loading) return
    setValue('')
    onAsk(q)
  }

  return (
    <main className="flex-1 flex flex-col max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto w-full pb-[190px] md:pb-[140px] px-safe-margin md:px-xl">
      <header className="md:hidden flex justify-between items-center w-full py-md sticky top-0 z-40 bg-background/90 backdrop-blur-md -mx-safe-margin px-safe-margin">
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary tracking-tight">
          Mind&amp;Me
        </h1>
        <span className="material-symbols-outlined text-primary">settings</span>
      </header>

      <section className="mt-md mb-xl">
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-xs px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-cli-helper text-cli-helper mb-md">
            <span className="material-symbols-outlined text-[14px]">bolt</span>
            POWERED BY FIREWORKS AI
          </span>
          <h2 className="font-headline-lg text-headline-lg text-primary mb-xs">Reflective Space</h2>
          <p className="text-on-surface-variant font-body-md max-w-[280px]">
            Ask anything. This is your safe space for thoughts and inquiries.
          </p>
        </div>
      </section>

      <div className="flex-1 flex flex-col gap-lg">
        {messages.length === 0 && (
          <AiBubble text="Good morning. How can I help you find some stillness or clarity right now?" />
        )}

        {messages.map((m, i) =>
          m.role === 'user' ? (
            <UserBubble key={i} text={m.text} />
          ) : (
            <AiBubble key={i} text={m.text} cached={m.cached} error={m.error} />
          )
        )}

        {loading && <AiBubble text="Thinking..." pending />}
        <div ref={endRef} />
      </div>

      <div className="fixed bottom-24 md:bottom-8 left-0 md:left-64 w-full md:w-[calc(100%-16rem)] px-safe-margin md:px-xl z-40">
        <div className="max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-[0_12px_32px_rgba(212,163,155,0.15)] p-md flex items-center gap-md border border-primary/5">
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && submit()}
              placeholder="Ask anything..."
              className="flex-1 bg-transparent border-none focus:ring-0 font-cli-command text-cli-command text-on-surface placeholder:text-outline-variant"
            />
            <button
              onClick={submit}
              disabled={loading}
              className="bg-primary text-white p-3 rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-md disabled:opacity-60"
            >
              <span className="material-symbols-outlined">send</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

function AiBubble({ text, cached, error, pending }) {
  return (
    <div className="flex flex-col items-start gap-sm message-bubble-in">
      <div className="flex items-center gap-sm">
        <div className="flex items-center gap-xs">
          <span
            className="material-symbols-outlined text-secondary text-[18px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            psychology
          </span>
          <span className="font-interface-label text-[12px] text-outline uppercase tracking-wider">
            Mind&amp;Me AI
          </span>
        </div>
        {cached && (
          <span className="bg-surface-container-highest px-2 py-0.5 rounded text-[10px] font-cli-helper text-outline border border-outline-variant/30">
            CACHED RESPONSE
          </span>
        )}
      </div>
      <div
        className={`rounded-2xl rounded-tl-sm p-lg max-w-[85%] shadow-sm border ${
          error ? 'bg-error-container border-error/20' : 'bg-white border-primary/5'
        }`}
      >
        <p className={`font-body-md whitespace-pre-wrap ${error ? 'text-on-error-container' : 'text-on-surface'} ${pending ? 'opacity-60' : ''}`}>
          {text}
        </p>
      </div>
    </div>
  )
}

function UserBubble({ text }) {
  return (
    <div className="flex flex-col items-end gap-sm message-bubble-in">
      <div className="bg-primary-container text-on-primary-container rounded-2xl rounded-tr-sm p-lg max-w-[85%] shadow-sm">
        <p className="font-body-md whitespace-pre-wrap">{text}</p>
      </div>
    </div>
  )
}
