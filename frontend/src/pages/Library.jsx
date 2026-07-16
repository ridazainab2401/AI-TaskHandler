import { useState } from 'react'

function formatDate(iso) {
  const d = new Date(iso)
  return {
    day: d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
    time: d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
  }
}

export default function Library({ notes, onExport, loading }) {
  const [exportedId, setExportedId] = useState(null)

  const handleExport = async (id) => {
    await onExport(id)
    setExportedId(id)
    setTimeout(() => setExportedId(null), 1500)
  }

  return (
    <main className="flex-1 max-w-2xl md:max-w-4xl lg:max-w-6xl mx-auto w-full px-safe-margin md:px-xl pb-40 md:pb-24">
      <header className="md:hidden flex justify-between items-center w-full py-md sticky top-0 z-40 bg-background -mx-safe-margin px-safe-margin">
        <span className="font-headline-lg-mobile text-headline-lg-mobile text-primary tracking-tight">
          Mind&amp;Me
        </span>
        <span className="material-symbols-outlined text-primary">settings</span>
      </header>

      <section className="mt-xl mb-lg">
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-background">
          Your Reflection Library
        </h1>
        <p className="text-outline mt-sm font-body-md">
          A collection of your mindful moments and notes.
        </p>
      </section>

      {loading && <p className="text-outline font-cli-helper text-cli-helper">Loading notes…</p>}

      {!loading && notes.length === 0 && (
        <div className="p-lg rounded-[24px] bg-surface-container-lowest border border-dashed border-outline-variant text-center">
          <p className="text-outline">No reflections yet. Add your first note to see it here.</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md mt-md">
        {notes.map((note) => {
          const { day, time } = formatDate(note.date)
          const lines = note.text.split('\n')
          const title = lines[0]
          const body = lines.slice(1).join(' ').trim() || lines[0]

          return (
            <article
              key={note.id}
              className="serene-card bg-surface-container-lowest rounded-[24px] p-lg transition-all hover:translate-y-[-2px] active:scale-[0.98]"
            >
              <div className="flex justify-between items-start mb-sm">
                <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface leading-tight line-clamp-1">
                  {title}
                </h3>
                <button
                  onClick={() => handleExport(note.id)}
                  className="text-outline hover:text-primary transition-colors p-1 rounded-full hover:bg-primary-container/20 shrink-0"
                  title="Export as text file"
                >
                  <span className="material-symbols-outlined">
                    {exportedId === note.id ? 'check' : 'ios_share'}
                  </span>
                </button>
              </div>
              <p className="text-on-surface-variant line-clamp-2 font-body-md mb-md">{body}</p>
              <div className="flex items-center justify-between mt-md">
                {note.mood ? (
                  <span className="px-3 py-1 bg-secondary-container/30 text-on-secondary-container text-cli-helper rounded-full font-cli-helper">
                    #{note.mood.toLowerCase()}
                  </span>
                ) : (
                  <span />
                )}
                <time className="text-cli-helper font-cli-helper text-outline">
                  {day} · {time}
                </time>
              </div>
            </article>
          )
        })}
      </div>
    </main>
  )
}
