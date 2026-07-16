import { useEffect, useState } from 'react'
import BottomNav from './components/BottomNav.jsx'
import Sidebar from './components/Sidebar.jsx'
import Home from './pages/Home.jsx'
import Journal from './pages/Journal.jsx'
import Chat from './pages/Chat.jsx'
import Library from './pages/Library.jsx'
import { api } from './api.js'

export default function App() {
  const [screen, setScreen] = useState('home')
  const [notes, setNotes] = useState([])
  const [notesLoading, setNotesLoading] = useState(true)
  const [savingNote, setSavingNote] = useState(false)
  const [messages, setMessages] = useState([])
  const [asking, setAsking] = useState(false)
  const [error, setError] = useState(null)

  const refreshNotes = async () => {
    setNotesLoading(true)
    try {
      const data = await api.getNotes()
      setNotes(data)
      setError(null)
    } catch (e) {
      setError('Could not reach the backend. Is app.py running on port 5000?')
    } finally {
      setNotesLoading(false)
    }
  }

  useEffect(() => {
    refreshNotes()
  }, [])

  const handleAddNote = async (text, mood) => {
    if (!text) return
    setSavingNote(true)
    try {
      await api.addNote(text, mood)
      await refreshNotes()
      setError(null)
    } catch (e) {
      setError(e.message)
    } finally {
      setSavingNote(false)
    }
  }

  const handleAsk = async (question) => {
    if (!question) return
    setMessages((prev) => [...prev, { role: 'user', text: question }])
    setAsking(true)
    try {
      const { answer, cached } = await api.ask(question)
      setMessages((prev) => [...prev, { role: 'ai', text: answer, cached }])
    } catch (e) {
      setMessages((prev) => [...prev, { role: 'ai', text: e.message, error: true }])
    } finally {
      setAsking(false)
    }
  }

  const handleExport = async (id) => {
    try {
      await api.exportNote(id)
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <div className="min-h-screen bg-background text-on-background">
      <Sidebar active={screen} onNavigate={setScreen} />

      {/* md:pl-64 pushes content past the fixed sidebar on desktop; no effect on mobile */}
      <div className="md:pl-64">
        {screen === 'home' && (
          <Home notes={notes} onAddNote={handleAddNote} onAsk={handleAsk} onNavigate={setScreen} error={error} />
        )}
        {screen === 'journal' && (
          <Journal onAddNote={handleAddNote} onAsk={handleAsk} onBack={() => setScreen('home')} saving={savingNote} />
        )}
        {screen === 'chat' && <Chat messages={messages} onAsk={handleAsk} loading={asking} />}
        {screen === 'library' && <Library notes={notes} onExport={handleExport} loading={notesLoading} />}
      </div>

      <BottomNav active={screen} onNavigate={setScreen} />
    </div>
  )
}
