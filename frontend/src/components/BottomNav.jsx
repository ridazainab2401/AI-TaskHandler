const NAV_ITEMS = [
  { key: 'home', icon: 'home' },
  { key: 'journal', icon: 'edit_note' },
  { key: 'chat', icon: 'psychology' },
  { key: 'library', icon: 'auto_stories' },
]

export default function BottomNav({ active, onNavigate }) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-lg pb-lg pt-md bg-surface-container-lowest/80 backdrop-blur-xl shadow-[0_-12px_32px_rgba(212,163,155,0.15)] rounded-t-3xl">
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.key
        return (
          <button
            key={item.key}
            onClick={() => onNavigate(item.key)}
            className={`flex flex-col items-center justify-center rounded-full p-3 transition-colors active:scale-90 duration-200 ease-out ${
              isActive
                ? 'bg-primary-container text-on-primary-container'
                : 'text-outline hover:bg-surface-container-high'
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {item.icon}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
