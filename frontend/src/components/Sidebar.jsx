const NAV_ITEMS = [
  { key: 'home', icon: 'home', label: 'Home' },
  { key: 'journal', icon: 'edit_note', label: 'Journal' },
  { key: 'chat', icon: 'psychology', label: 'Ask AI' },
  { key: 'library', icon: 'auto_stories', label: 'Library' },
]

export default function Sidebar({ active, onNavigate }) {
  return (
    <aside className="hidden md:flex md:flex-col md:fixed md:top-0 md:left-0 md:h-screen md:w-64 md:border-r md:border-outline-variant/40 md:bg-surface-container-lowest/60 md:backdrop-blur-xl md:px-lg md:py-xl z-40">
      <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary tracking-tight mb-xl px-sm">
        Mind&amp;Me
      </h1>
      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.key
          return (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className={`flex items-center gap-md px-md py-3 rounded-2xl transition-colors text-left ${
                isActive
                  ? 'bg-primary-container text-on-primary-container'
                  : 'text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              <span className="font-interface-label text-interface-label">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <button className="mt-auto flex items-center gap-md px-md py-3 rounded-2xl text-on-surface-variant hover:bg-surface-container-high transition-colors">
        <span className="material-symbols-outlined">settings</span>
        <span className="font-interface-label text-interface-label">Settings</span>
      </button>
    </aside>
  )
}
