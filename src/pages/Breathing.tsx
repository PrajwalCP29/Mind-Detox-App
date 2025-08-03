import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Wind,
  Heart,
  Clock,
  Target,
  Zap
} from 'lucide-react'

interface BreathingPattern {
  id: string
  name: string
  description: string
  inhale: number
  hold: number
  exhale: number
  hold2: number
  cycles: number
  icon: any
  color: string
}

const Breathing = () => {
  const [isActive, setIsActive] = useState(false)
  const [currentPhase, setCurrentPhase] = useState<'inhale' | 'hold' | 'exhale' | 'hold2'>('inhale')
  const [timeLeft, setTimeLeft] = useState(0)
  const [selectedPattern, setSelectedPattern] = useState<BreathingPattern | null>(null)
  const [cycle, setCycle] = useState(1)

  const patterns: BreathingPattern[] = [
    {
      id: '1',
      name: '4-7-8 Breathing',
      description: 'Calming technique for stress relief and better sleep',
      inhale: 4,
      hold: 7,
      exhale: 8,
      hold2: 0,
      cycles: 4,
      icon: Heart,
      color: 'from-pink-400 to-rose-400'
    },
    {
      id: '2',
      name: 'Box Breathing',
      description: 'Equal breathing for focus and concentration',
      inhale: 4,
      hold: 4,
      exhale: 4,
      hold2: 4,
      cycles: 5,
      icon: Target,
      color: 'from-blue-400 to-cyan-400'
    },
    {
      id: '3',
      name: 'Deep Breathing',
      description: 'Simple deep breathing for relaxation',
      inhale: 4,
      hold: 0,
      exhale: 6,
      hold2: 0,
      cycles: 6,
      icon: Wind,
      color: 'from-green-400 to-emerald-400'
    },
    {
      id: '4',
      name: 'Energizing Breath',
      description: 'Quick energizing breathing pattern',
      inhale: 2,
      hold: 1,
      exhale: 2,
      hold2: 1,
      cycles: 8,
      icon: Zap,
      color: 'from-yellow-400 to-orange-400'
    }
  ]

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0 && isActive) {
      nextPhase()
    }

    return () => clearInterval(interval)
  }, [isActive, timeLeft])

  const nextPhase = () => {
    if (!selectedPattern) return

    const phases = ['inhale', 'hold', 'exhale', 'hold2'] as const
    const currentIndex = phases.indexOf(currentPhase)
    const nextIndex = (currentIndex + 1) % phases.length
    const nextPhaseName = phases[nextIndex]

    if (nextPhaseName === 'inhale' && currentPhase === 'hold2') {
      // Start new cycle
      if (cycle < selectedPattern.cycles) {
        setCycle(cycle + 1)
      } else {
        // End session
        setIsActive(false)
        setCycle(1)
        setCurrentPhase('inhale')
        return
      }
    }

    setCurrentPhase(nextPhaseName)
    setTimeLeft(getPhaseTime(nextPhaseName))
  }

  const getPhaseTime = (phase: string) => {
    if (!selectedPattern) return 0
    switch (phase) {
      case 'inhale': return selectedPattern.inhale
      case 'hold': return selectedPattern.hold
      case 'exhale': return selectedPattern.exhale
      case 'hold2': return selectedPattern.hold2
      default: return 0
    }
  }

  const startBreathing = () => {
    if (!selectedPattern) return
    setIsActive(true)
    setCurrentPhase('inhale')
    setTimeLeft(selectedPattern.inhale)
    setCycle(1)
  }

  const pauseBreathing = () => {
    setIsActive(false)
  }

  const resetBreathing = () => {
    setIsActive(false)
    setCurrentPhase('inhale')
    setTimeLeft(0)
    setCycle(1)
  }

  const selectPattern = (pattern: BreathingPattern) => {
    setSelectedPattern(pattern)
    resetBreathing()
  }

  const getPhaseText = () => {
    switch (currentPhase) {
      case 'inhale': return 'Inhale'
      case 'hold': return 'Hold'
      case 'exhale': return 'Exhale'
      case 'hold2': return 'Hold'
      default: return ''
    }
  }

  const getPhaseColor = () => {
    switch (currentPhase) {
      case 'inhale': return 'from-green-400 to-emerald-400'
      case 'hold': return 'from-blue-400 to-cyan-400'
      case 'exhale': return 'from-orange-400 to-red-400'
      case 'hold2': return 'from-purple-400 to-violet-400'
      default: return 'from-primary-400 to-lavender-400'
    }
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold text-calm-800 mb-4">Breathing Exercises</h1>
        <p className="text-xl text-calm-600">Master your breath, master your mind</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Breathing Circle */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="meditation-card"
        >
          <div className="text-center space-y-6">
            <h2 className="text-2xl font-semibold text-calm-800">Breathing Circle</h2>
            
            {/* Animated Breathing Circle */}
            <div className="relative flex justify-center">
              <motion.div
                animate={isActive ? {
                  scale: currentPhase === 'inhale' ? [1, 1.3] : 
                         currentPhase === 'exhale' ? [1.3, 1] : [1, 1],
                  opacity: [0.8, 1, 0.8]
                } : {}}
                transition={{
                  duration: getPhaseTime(currentPhase),
                  ease: "easeInOut",
                  repeat: isActive ? Infinity : 0
                }}
                className={`w-64 h-64 rounded-full bg-gradient-to-br ${getPhaseColor()} flex items-center justify-center shadow-2xl`}
              >
                <div className="text-center text-white">
                  <div className="text-6xl font-bold mb-2">{timeLeft}</div>
                  <div className="text-xl font-semibold">{getPhaseText()}</div>
                  {selectedPattern && (
                    <div className="text-sm opacity-90 mt-2">
                      Cycle {cycle} of {selectedPattern.cycles}
                    </div>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Controls */}
            <div className="flex justify-center space-x-4">
              {!isActive ? (
                <button
                  onClick={startBreathing}
                  disabled={!selectedPattern}
                  className="flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-lavender-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Play className="w-5 h-5" />
                  <span>Start</span>
                </button>
              ) : (
                <button
                  onClick={pauseBreathing}
                  className="flex items-center space-x-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
                >
                  <Pause className="w-5 h-5" />
                  <span>Pause</span>
                </button>
              )}
              
              <button
                onClick={resetBreathing}
                className="flex items-center space-x-2 bg-calm-200 text-calm-700 px-6 py-3 rounded-xl font-semibold hover:bg-calm-300 transition-all duration-200"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Instructions */}
            {selectedPattern && (
              <div className="text-sm text-calm-600 space-y-1">
                <div>Inhale: {selectedPattern.inhale}s</div>
                {selectedPattern.hold > 0 && <div>Hold: {selectedPattern.hold}s</div>}
                <div>Exhale: {selectedPattern.exhale}s</div>
                {selectedPattern.hold2 > 0 && <div>Hold: {selectedPattern.hold2}s</div>}
              </div>
            )}
          </div>
        </motion.div>

        {/* Breathing Patterns */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-semibold text-calm-800 mb-6">Breathing Patterns</h2>
          
          <div className="space-y-4">
            {patterns.map((pattern) => {
              const Icon = pattern.icon
              const isSelected = selectedPattern?.id === pattern.id
              
              return (
                <motion.div
                  key={pattern.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => selectPattern(pattern)}
                  className={`meditation-card cursor-pointer transition-all duration-200 ${
                    isSelected ? 'ring-2 ring-primary-500 bg-primary-50' : ''
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${pattern.color} rounded-xl flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-calm-800">{pattern.name}</h3>
                      <p className="text-sm text-calm-600">{pattern.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-calm-800">
                        {pattern.cycles} cycles
                      </div>
                      <div className="text-xs text-calm-500">
                        {pattern.inhale}-{pattern.hold}-{pattern.exhale}-{pattern.hold2}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>

      {/* Benefits Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="meditation-card"
      >
        <h2 className="text-2xl font-semibold text-calm-800 mb-4">Benefits of Breathing Exercises</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4">
            <Heart className="w-8 h-8 text-primary-500 mx-auto mb-2" />
            <h3 className="font-semibold text-calm-800 mb-1">Reduces Stress</h3>
            <p className="text-sm text-calm-600">Activates the parasympathetic nervous system</p>
          </div>
          <div className="text-center p-4">
            <Target className="w-8 h-8 text-primary-500 mx-auto mb-2" />
            <h3 className="font-semibold text-calm-800 mb-1">Improves Focus</h3>
            <p className="text-sm text-calm-600">Enhances concentration and mental clarity</p>
          </div>
          <div className="text-center p-4">
            <Zap className="w-8 h-8 text-primary-500 mx-auto mb-2" />
            <h3 className="font-semibold text-calm-800 mb-1">Better Sleep</h3>
            <p className="text-sm text-calm-600">Helps regulate sleep patterns</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Breathing 