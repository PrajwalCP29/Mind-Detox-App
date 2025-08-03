import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  BookOpen, 
  Plus, 
  Save, 
  Trash2, 
  Calendar,
  Heart,
  Smile,
  Meh,
  Frown,
  Edit,
  Clock
} from 'lucide-react'
import { format } from 'date-fns'

interface JournalEntry {
  id: string
  date: string
  content: string
  mood: 'happy' | 'neutral' | 'sad' | 'excited'
  title: string
  timestamp: number
}

const Journal = () => {
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [currentEntry, setCurrentEntry] = useState<JournalEntry | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [showNewEntry, setShowNewEntry] = useState(false)

  const moods = [
    { value: 'happy', icon: Heart, label: 'Happy', color: 'text-green-500' },
    { value: 'excited', icon: Smile, label: 'Excited', color: 'text-yellow-500' },
    { value: 'neutral', icon: Meh, label: 'Neutral', color: 'text-blue-500' },
    { value: 'sad', icon: Frown, label: 'Sad', color: 'text-purple-500' }
  ]

  useEffect(() => {
    const savedEntries = localStorage.getItem('journalEntries')
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('journalEntries', JSON.stringify(entries))
  }, [entries])

  const createNewEntry = () => {
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: format(new Date(), 'yyyy-MM-dd'),
      content: '',
      mood: 'neutral',
      title: '',
      timestamp: Date.now()
    }
    setCurrentEntry(newEntry)
    setShowNewEntry(true)
    setIsEditing(true)
  }

  const saveEntry = () => {
    if (!currentEntry || !currentEntry.content.trim()) return

    if (showNewEntry) {
      setEntries(prev => [currentEntry, ...prev])
      setShowNewEntry(false)
    } else {
      setEntries(prev => prev.map(entry => 
        entry.id === currentEntry.id ? currentEntry : entry
      ))
    }
    
    setCurrentEntry(null)
    setIsEditing(false)
  }

  const deleteEntry = (id: string) => {
    setEntries(prev => prev.filter(entry => entry.id !== id))
    if (currentEntry?.id === id) {
      setCurrentEntry(null)
      setIsEditing(false)
      setShowNewEntry(false)
    }
  }

  const editEntry = (entry: JournalEntry) => {
    setCurrentEntry(entry)
    setIsEditing(true)
    setShowNewEntry(false)
  }

  const getMoodIcon = (mood: string) => {
    const moodData = moods.find(m => m.value === mood)
    if (moodData) {
      const Icon = moodData.icon
      return <Icon className={`w-5 h-5 ${moodData.color}`} />
    }
    return null
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold text-calm-800 mb-4">Journal</h1>
        <p className="text-xl text-calm-600">Reflect, write, and track your thoughts</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* New Entry / Editor */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="meditation-card"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-calm-800">
              {showNewEntry ? 'New Entry' : 'Edit Entry'}
            </h2>
            {!isEditing && (
              <button
                onClick={createNewEntry}
                className="flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-lavender-500 text-white px-4 py-2 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
              >
                <Plus className="w-4 h-4" />
                <span>New Entry</span>
              </button>
            )}
          </div>

          {isEditing && currentEntry && (
            <div className="space-y-4">
              {/* Date */}
              <div className="flex items-center space-x-2 text-calm-600">
                <Calendar className="w-4 h-4" />
                <span>{format(new Date(currentEntry.date), 'EEEE, MMMM do, yyyy')}</span>
              </div>

              {/* Title */}
              <input
                type="text"
                placeholder="Entry title..."
                value={currentEntry.title}
                onChange={(e) => setCurrentEntry(prev => prev ? { ...prev, title: e.target.value } : null)}
                className="w-full p-3 border border-calm-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />

              {/* Mood Selection */}
              <div>
                <label className="block text-sm font-medium text-calm-700 mb-2">How are you feeling?</label>
                <div className="flex space-x-2">
                  {moods.map((mood) => {
                    const Icon = mood.icon
                    return (
                      <button
                        key={mood.value}
                        onClick={() => setCurrentEntry(prev => prev ? { ...prev, mood: mood.value as any } : null)}
                        className={`flex items-center space-x-2 px-3 py-2 rounded-lg border transition-all ${
                          currentEntry?.mood === mood.value
                            ? 'border-primary-500 bg-primary-50'
                            : 'border-calm-200 hover:border-calm-300'
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${mood.color}`} />
                        <span className="text-sm">{mood.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Content */}
              <textarea
                placeholder="Write your thoughts, feelings, or reflections..."
                value={currentEntry.content}
                onChange={(e) => setCurrentEntry(prev => prev ? { ...prev, content: e.target.value } : null)}
                className="w-full h-64 p-3 border border-calm-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
              />

              {/* Actions */}
              <div className="flex space-x-3">
                <button
                  onClick={saveEntry}
                  disabled={!currentEntry.content.trim()}
                  className="flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-lavender-500 text-white px-4 py-2 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="w-4 h-4" />
                  <span>Save</span>
                </button>
                <button
                  onClick={() => {
                    setCurrentEntry(null)
                    setIsEditing(false)
                    setShowNewEntry(false)
                  }}
                  className="flex items-center space-x-2 bg-calm-200 text-calm-700 px-4 py-2 rounded-xl font-semibold hover:bg-calm-300 transition-all duration-200"
                >
                  <span>Cancel</span>
                </button>
              </div>
            </div>
          )}

          {!isEditing && (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-calm-300 mx-auto mb-4" />
              <p className="text-calm-600 mb-4">Start writing your thoughts and reflections</p>
              <button
                onClick={createNewEntry}
                className="flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-lavender-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 mx-auto"
              >
                <Plus className="w-5 h-5" />
                <span>New Entry</span>
              </button>
            </div>
          )}
        </motion.div>

        {/* Entries List */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-semibold text-calm-800 mb-6">Recent Entries</h2>
          
          {entries.length === 0 ? (
            <div className="meditation-card text-center py-12">
              <BookOpen className="w-12 h-12 text-calm-300 mx-auto mb-4" />
              <p className="text-calm-600">No entries yet. Start your journaling journey!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {entries.map((entry) => (
                <motion.div
                  key={entry.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="meditation-card cursor-pointer"
                  onClick={() => editEntry(entry)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {getMoodIcon(entry.mood)}
                        <h3 className="font-semibold text-calm-800">
                          {entry.title || 'Untitled Entry'}
                        </h3>
                      </div>
                      <p className="text-sm text-calm-600 line-clamp-2">
                        {entry.content}
                      </p>
                      <div className="flex items-center space-x-4 mt-3 text-xs text-calm-500">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-3 h-3" />
                          <span>{format(new Date(entry.date), 'MMM do')}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{format(new Date(entry.timestamp), 'h:mm a')}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteEntry(entry.id)
                      }}
                      className="p-2 text-calm-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Journaling Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="meditation-card"
      >
        <h2 className="text-2xl font-semibold text-calm-800 mb-4">Journaling Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gradient-to-br from-primary-50 to-lavender-50 rounded-xl">
            <h3 className="font-semibold text-calm-800 mb-2">Morning Pages</h3>
            <p className="text-sm text-calm-600">Write 3 pages of stream-of-consciousness thoughts first thing in the morning.</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
            <h3 className="font-semibold text-calm-800 mb-2">Gratitude Practice</h3>
            <p className="text-sm text-calm-600">Write down 3 things you're grateful for each day to boost positivity.</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl">
            <h3 className="font-semibold text-calm-800 mb-2">Reflection</h3>
            <p className="text-sm text-calm-600">End your day by reflecting on what went well and what you learned.</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Journal 