import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  Clock,
  Heart,
  Sparkles,
  Moon,
  Sun,
  Cloud
} from 'lucide-react'

interface MeditationSession {
  id: string
  title: string
  duration: number
  description: string
  icon: any
  color: string
}

const Meditation = () => {
  const audioContextRef = useRef<AudioContext | null>(null)
  const [isActive, setIsActive] = useState(false)
  const [time, setTime] = useState(300) // 5 minutes default
  const [selectedSession, setSelectedSession] = useState<MeditationSession | null>(null)
  const [isSessionActive, setIsSessionActive] = useState(false)

  const sessions: MeditationSession[] = [
    {
      id: '1',
      title: 'Quick Calm',
      duration: 300,
      description: 'A 5-minute session to quickly center yourself',
      icon: Heart,
      color: 'from-pink-400 to-rose-400'
    },
    {
      id: '2',
      title: 'Deep Focus',
      duration: 600,
      description: '10 minutes of focused breathing and mindfulness',
      icon: Sparkles,
      color: 'from-blue-400 to-cyan-400'
    },
    {
      id: '3',
      title: 'Evening Wind Down',
      duration: 900,
      description: '15 minutes to relax and prepare for sleep',
      icon: Moon,
      color: 'from-purple-400 to-violet-400'
    },
    {
      id: '4',
      title: 'Morning Energy',
      duration: 600,
      description: 'Start your day with clarity and purpose',
      icon: Sun,
      color: 'from-yellow-400 to-orange-400'
    },
    {
      id: '5',
      title: 'Stress Relief',
      duration: 1200,
      description: '20 minutes to release tension and anxiety',
      icon: Cloud,
      color: 'from-green-400 to-emerald-400'
    }
  ]

  // Initialize audio context
  useEffect(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
    }
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime - 1)
      }, 1000)
    } else if (time === 0) {
      setIsActive(false)
      setIsSessionActive(false)
      playCompletionSound()
    }

    return () => clearInterval(interval)
  }, [isActive, time])

  const playCompletionSound = () => {
    if (!audioContextRef.current) return

    // Resume audio context if suspended
    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume()
    }

    const oscillator = audioContextRef.current.createOscillator()
    const gainNode = audioContextRef.current.createGain()
    
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(440, audioContextRef.current.currentTime) // A4 note
    oscillator.frequency.setValueAtTime(880, audioContextRef.current.currentTime + 0.5) // A5 note
    
    gainNode.gain.setValueAtTime(0, audioContextRef.current.currentTime)
    gainNode.gain.linearRampToValueAtTime(0.3, audioContextRef.current.currentTime + 0.1)
    gainNode.gain.linearRampToValueAtTime(0, audioContextRef.current.currentTime + 1.5)
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContextRef.current.destination)
    
    oscillator.start()
    oscillator.stop(audioContextRef.current.currentTime + 1.5)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const startTimer = () => {
    setIsActive(true)
    setIsSessionActive(true)
  }

  const pauseTimer = () => {
    setIsActive(false)
  }

  const resetTimer = () => {
    setIsActive(false)
    setIsSessionActive(false)
    setTime(selectedSession?.duration || 300)
  }

  const selectSession = (session: MeditationSession) => {
    setSelectedSession(session)
    setTime(session.duration)
    setIsActive(false)
    setIsSessionActive(false)
  }

  return (
    <div className="space-y-8">
             <motion.div
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.6 }}
         className="text-center"
       >
         <div className="relative mb-8">
           <motion.div
             animate={{ rotate: 360 }}
             transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
             className="absolute inset-0 flex items-center justify-center"
           >
             <div className="w-32 h-32 border-4 border-primary-200 border-t-primary-500 rounded-full opacity-10"></div>
           </motion.div>
           <h1 className="text-5xl font-bold bg-gradient-to-r from-primary-600 to-lavender-600 bg-clip-text text-transparent mb-4">
             Meditation
           </h1>
         </div>
         <p className="text-xl text-calm-600 mb-2">Find your inner peace</p>
         <p className="text-lg text-calm-500">through guided meditation</p>
       </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Timer Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="meditation-card"
        >
          <div className="text-center space-y-6">
            <h2 className="text-2xl font-semibold text-calm-800">Meditation Timer</h2>
            
            {/* Timer Display */}
            <div className="relative">
              <motion.div
                animate={isActive ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-48 h-48 mx-auto bg-gradient-to-br from-primary-400 to-lavender-400 rounded-full flex items-center justify-center"
              >
                <div className="text-center text-white">
                  <div className="text-4xl font-bold">{formatTime(time)}</div>
                  <div className="text-sm opacity-90">
                    {selectedSession ? selectedSession.title : 'Free Timer'}
                  </div>
                </div>
              </motion.div>
              
              {isSessionActive && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 rounded-full border-4 border-white/30 animate-pulse"
                />
              )}
            </div>

            {/* Controls */}
            <div className="flex justify-center space-x-4">
              {!isActive ? (
                <button
                  onClick={startTimer}
                  className="flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-lavender-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
                >
                  <Play className="w-5 h-5" />
                  <span>Start</span>
                </button>
              ) : (
                <button
                  onClick={pauseTimer}
                  className="flex items-center space-x-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
                >
                  <Pause className="w-5 h-5" />
                  <span>Pause</span>
                </button>
              )}
              
              <button
                onClick={resetTimer}
                className="flex items-center space-x-2 bg-calm-200 text-calm-700 px-6 py-3 rounded-xl font-semibold hover:bg-calm-300 transition-all duration-200"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Quick Time Presets */}
            <div className="flex justify-center space-x-2">
              {[5, 10, 15, 20].map((minutes) => (
                <button
                  key={minutes}
                  onClick={() => setTime(minutes * 60)}
                  className="px-3 py-1 bg-calm-100 text-calm-600 rounded-lg text-sm hover:bg-calm-200 transition-colors"
                >
                  {minutes}m
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Guided Sessions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-semibold text-calm-800 mb-6">Guided Sessions</h2>
          
          <div className="space-y-4">
            {sessions.map((session, index) => {
              const Icon = session.icon
              const isSelected = selectedSession?.id === session.id
              
              return (
                <motion.div
                  key={session.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => selectSession(session)}
                  className={`meditation-card cursor-pointer transition-all duration-200 ${
                    isSelected ? 'ring-2 ring-primary-500 bg-primary-50' : ''
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${session.color} rounded-xl flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-calm-800">{session.title}</h3>
                      <p className="text-sm text-calm-600">{session.description}</p>
                    </div>
                    <div className="flex items-center space-x-2 text-calm-500">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{Math.floor(session.duration / 60)}m</span>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>

      {/* Active Session Overlay */}
      <AnimatePresence>
        {isSessionActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="meditation-card max-w-md mx-4 text-center"
            >
              <h3 className="text-2xl font-bold text-calm-800 mb-4">
                {selectedSession?.title}
              </h3>
              <div className="text-6xl font-bold text-primary-500 mb-6">
                {formatTime(time)}
              </div>
              <p className="text-calm-600 mb-6">
                Focus on your breath. Let thoughts come and go like clouds in the sky.
              </p>
              <button
                onClick={() => setIsSessionActive(false)}
                className="bg-calm-200 text-calm-700 px-6 py-3 rounded-xl font-semibold hover:bg-calm-300 transition-all duration-200"
              >
                End Session
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Meditation 