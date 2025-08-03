import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { 
  Music, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX,
  Waves,
  TreePine,
  CloudRain,
  Coffee,
  Wind,
  Bird,
  Sparkles
} from 'lucide-react'

interface Sound {
  id: string
  name: string
  description: string
  icon: any
  color: string
  category: string
  isPlaying: boolean
  volume: number
  frequency?: number
  type?: OscillatorType
}

const Sounds = () => {
  const audioContextRef = useRef<AudioContext | null>(null)
  const oscillatorsRef = useRef<Map<string, OscillatorNode>>(new Map())
  const gainNodesRef = useRef<Map<string, GainNode>>(new Map())
  const masterGainRef = useRef<GainNode | null>(null)

  const [sounds, setSounds] = useState<Sound[]>([
    {
      id: '1',
      name: 'Ocean Waves',
      description: 'Calming ocean waves for deep relaxation',
      icon: Waves,
      color: 'from-blue-400 to-cyan-400',
      category: 'nature',
      isPlaying: false,
      volume: 50,
      frequency: 200,
      type: 'sine'
    },
    {
      id: '2',
      name: 'Forest Ambience',
      description: 'Peaceful forest sounds with birds and wind',
      icon: TreePine,
      color: 'from-green-400 to-emerald-400',
      category: 'nature',
      isPlaying: false,
      volume: 50,
      frequency: 150,
      type: 'triangle'
    },
    {
      id: '3',
      name: 'Rain Sounds',
      description: 'Gentle rain for focus and sleep',
      icon: CloudRain,
      color: 'from-gray-400 to-slate-400',
      category: 'weather',
      isPlaying: false,
      volume: 50,
      frequency: 300,
      type: 'sawtooth'
    },
    {
      id: '4',
      name: 'Cafe Ambience',
      description: 'Soft cafe background for productivity',
      icon: Coffee,
      color: 'from-amber-400 to-orange-400',
      category: 'ambient',
      isPlaying: false,
      volume: 50,
      frequency: 250,
      type: 'square'
    }
  ])

  const [masterVolume, setMasterVolume] = useState(70)
  const [isMuted, setIsMuted] = useState(false)
  const [audioStatus, setAudioStatus] = useState('Ready')
  const [useFallbackAudio, setUseFallbackAudio] = useState(false)

  // Initialize audio context
  useEffect(() => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
        masterGainRef.current = audioContextRef.current.createGain()
        masterGainRef.current.connect(audioContextRef.current.destination)
        console.log('Audio context initialized successfully')
      }
    } catch (error) {
      console.error('Failed to initialize Web Audio API, using fallback:', error)
      setUseFallbackAudio(true)
      setAudioStatus('Using fallback audio mode')
    }

    // Cleanup function to stop all sounds when component unmounts
    return () => {
      stopAllSounds()
    }
  }, [])

  const createOscillator = (sound: Sound) => {
    if (!audioContextRef.current || !masterGainRef.current) {
      console.log('Audio context not initialized')
      return
    }

    try {
      // Resume audio context if suspended (required for user interaction)
      if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume().then(() => {
          console.log('Audio context resumed successfully')
        }).catch(err => {
          console.error('Failed to resume audio context:', err)
        })
      }

      const oscillator = audioContextRef.current.createOscillator()
      const gainNode = audioContextRef.current.createGain()
      
      oscillator.type = sound.type || 'sine'
      oscillator.frequency.setValueAtTime(sound.frequency || 200, audioContextRef.current.currentTime)
      
      gainNode.gain.setValueAtTime(0, audioContextRef.current.currentTime)
      gainNode.gain.linearRampToValueAtTime(
        (sound.volume / 100) * (masterVolume / 100) * (isMuted ? 0 : 1),
        audioContextRef.current.currentTime + 0.1
      )
      
      oscillator.connect(gainNode)
      gainNode.connect(masterGainRef.current)
      
      oscillatorsRef.current.set(sound.id, oscillator)
      gainNodesRef.current.set(sound.id, gainNode)
      
      oscillator.start()
      console.log(`Started ${sound.name} at ${sound.frequency}Hz`)
    } catch (error) {
      console.error('Error creating oscillator:', error)
      setAudioStatus('Audio error - try clicking the blue button first')
    }
  }

  const stopOscillator = (soundId: string) => {
    const oscillator = oscillatorsRef.current.get(soundId)
    const gainNode = gainNodesRef.current.get(soundId)
    
    if (oscillator && gainNode && audioContextRef.current) {
      gainNode.gain.linearRampToValueAtTime(0, audioContextRef.current.currentTime + 0.1)
      setTimeout(() => {
        oscillator.stop()
        oscillatorsRef.current.delete(soundId)
        gainNodesRef.current.delete(soundId)
      }, 100)
    }
  }

  const updateOscillatorVolume = (soundId: string, volume: number) => {
    const gainNode = gainNodesRef.current.get(soundId)
    if (gainNode && audioContextRef.current) {
      gainNode.gain.setValueAtTime(
        (volume / 100) * (masterVolume / 100) * (isMuted ? 0 : 1),
        audioContextRef.current.currentTime
      )
    }
  }

  const toggleSound = (soundId: string) => {
    const sound = sounds.find(s => s.id === soundId)
    if (!sound) return

    // Fallback audio for browsers that don't support Web Audio API
    if (useFallbackAudio) {
      if (sound.isPlaying) {
        setAudioStatus(`${sound.name} stopped`)
        setTimeout(() => setAudioStatus('Ready'), 2000)
      } else {
        // Create a simple beep sound using HTML5 Audio
        const audio = new Audio()
        audio.src = `data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT`
        audio.volume = (sound.volume / 100) * (masterVolume / 100) * (isMuted ? 0 : 1)
        audio.play().catch(err => {
          console.error('Fallback audio failed:', err)
          setAudioStatus('Audio not supported in this browser')
        })
        setAudioStatus(`${sound.name} playing (fallback)`)
        setTimeout(() => setAudioStatus('Ready'), 2000)
      }
      
      setSounds(prev => prev.map(s => 
        s.id === soundId 
          ? { ...s, isPlaying: !s.isPlaying }
          : s
      ))
      return
    }

    // Ensure audio context is resumed on user interaction
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume()
      setAudioStatus('Audio activated!')
      setTimeout(() => setAudioStatus('Ready'), 2000)
    }

    if (sound.isPlaying) {
      stopOscillator(soundId)
      setAudioStatus(`${sound.name} stopped`)
      setTimeout(() => setAudioStatus('Ready'), 2000)
    } else {
      createOscillator(sound)
      setAudioStatus(`${sound.name} playing`)
      setTimeout(() => setAudioStatus('Ready'), 2000)
    }

    setSounds(prev => prev.map(s => 
      s.id === soundId 
        ? { ...s, isPlaying: !s.isPlaying }
        : s
    ))
  }

  const updateSoundVolume = (soundId: string, volume: number) => {
    updateOscillatorVolume(soundId, volume)
    setSounds(prev => prev.map(sound => 
      sound.id === soundId 
        ? { ...sound, volume }
        : sound
    ))
  }

  const stopAllSounds = () => {
    sounds.forEach(sound => {
      if (sound.isPlaying) {
        stopOscillator(sound.id)
      }
    })
    setSounds(prev => prev.map(sound => ({ ...sound, isPlaying: false })))
  }

  const updateMasterVolume = (volume: number) => {
    setMasterVolume(volume)
    sounds.forEach(sound => {
      if (sound.isPlaying) {
        updateOscillatorVolume(sound.id, sound.volume)
      }
    })
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
    sounds.forEach(sound => {
      if (sound.isPlaying) {
        updateOscillatorVolume(sound.id, sound.volume)
      }
    })
  }

  const getPlayingSounds = () => {
    return sounds.filter(sound => sound.isPlaying)
  }

  return (
    <div className="space-y-8 relative">
      {/* Floating background elements */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-primary-200 to-lavender-200 rounded-full opacity-20 blur-xl"
      ></motion.div>
      <motion.div
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 right-10 w-16 h-16 bg-gradient-to-br from-calm-200 to-primary-200 rounded-full opacity-20 blur-xl"
      ></motion.div>
             <motion.div
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.6 }}
         className="text-center"
       >
         <div className="relative mb-8">
           <motion.div
             animate={{ rotate: 360 }}
             transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
             className="absolute inset-0 flex items-center justify-center"
           >
             <div className="w-24 h-24 border-4 border-primary-200 border-t-primary-500 rounded-full opacity-20"></div>
           </motion.div>
           <h1 className="text-5xl font-bold bg-gradient-to-r from-primary-600 to-lavender-600 bg-clip-text text-transparent mb-4">
             Ambient Sounds
           </h1>
         </div>
         <p className="text-xl text-calm-600 mb-2">Create your perfect soundscape</p>
         <p className="text-lg text-calm-500">for focus and relaxation</p>
       </motion.div>

      {/* Master Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="meditation-card"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-lavender-500 rounded-xl flex items-center justify-center">
              <Music className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-semibold text-calm-800">Master Controls</h2>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={toggleMute}
              className={`p-3 rounded-xl transition-all duration-200 ${
                isMuted 
                  ? 'bg-red-100 text-red-600 shadow-lg' 
                  : 'bg-calm-100 text-calm-600 hover:bg-calm-200 hover:shadow-md'
              }`}
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
            <button
              onClick={stopAllSounds}
              className="flex items-center space-x-2 bg-gradient-to-r from-calm-500 to-calm-600 text-white px-4 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
            >
              <Pause className="w-4 h-4" />
              <span>Stop All</span>
            </button>
          </div>
        </div>

        <div className="space-y-6">
           <div className="bg-gradient-to-r from-calm-50 to-lavender-50 p-4 rounded-xl">
             <div className="flex items-center space-x-4">
               <Volume2 className="w-6 h-6 text-calm-600" />
               <input
                 type="range"
                 min="0"
                 max="100"
                 value={masterVolume}
                 onChange={(e) => updateMasterVolume(Number(e.target.value))}
                 className="flex-1 h-3 bg-calm-200 rounded-lg appearance-none cursor-pointer slider"
               />
               <span className="text-sm font-bold text-calm-700 w-12">{masterVolume}%</span>
             </div>
           </div>
           
           <div className="flex items-center justify-between">
             <div className="flex items-center space-x-2">
               <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
               <span className="text-sm font-medium text-calm-700">
                 {getPlayingSounds().length} sound{getPlayingSounds().length !== 1 ? 's' : ''} playing
               </span>
             </div>
             <div className="text-sm font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
               {audioStatus}
             </div>
           </div>
           
           {useFallbackAudio && (
             <div className="text-xs text-orange-600 bg-orange-50 px-3 py-2 rounded-lg">
               Using fallback audio mode
             </div>
           )}
         </div>
      </motion.div>

      {/* Sounds Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {sounds.map((sound, index) => {
          const Icon = sound.icon
          return (
            <motion.div
              key={sound.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="meditation-card"
            >
              <div className="space-y-4">
                {/* Sound Header */}
                <div className="flex items-center justify-between">
                  <motion.div 
                    className={`w-16 h-16 bg-gradient-to-br ${sound.color} rounded-2xl flex items-center justify-center shadow-lg`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <motion.button
                    onClick={() => toggleSound(sound.id)}
                    className={`p-3 rounded-xl transition-all duration-200 ${
                      sound.isPlaying
                        ? 'bg-gradient-to-r from-primary-500 to-lavender-500 text-white shadow-lg'
                        : 'bg-calm-100 text-calm-600 hover:bg-calm-200 hover:shadow-md'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {sound.isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                  </motion.button>
                </div>

                {/* Sound Info */}
                <div className="space-y-2">
                  <h3 className="font-bold text-calm-800 text-lg">{sound.name}</h3>
                  <p className="text-sm text-calm-600 leading-relaxed">{sound.description}</p>
                </div>

                 {/* Volume Control */}
                 <div className="space-y-3">
                   <div className="flex items-center justify-between">
                     <span className="text-sm font-medium text-calm-700">Volume</span>
                     <span className="text-sm font-bold text-calm-800">{sound.volume}%</span>
                   </div>
                   <div className="relative">
                     <input
                       type="range"
                       min="0"
                       max="100"
                       value={sound.volume}
                       onChange={(e) => updateSoundVolume(sound.id, Number(e.target.value))}
                       className="w-full h-3 bg-calm-200 rounded-lg appearance-none cursor-pointer slider"
                     />
                     <div 
                       className="absolute top-0 left-0 h-3 bg-gradient-to-r from-primary-400 to-lavender-400 rounded-lg pointer-events-none"
                       style={{ width: `${sound.volume}%` }}
                     ></div>
                   </div>
                 </div>

                                                 {/* Playing Indicator */}
                {sound.isPlaying && (
                  <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex items-center space-x-2 text-primary-600 text-sm bg-primary-50 px-3 py-2 rounded-lg"
                  >
                    <motion.div 
                      className="w-2 h-2 bg-primary-500 rounded-full"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    ></motion.div>
                    <span className="font-medium">Playing</span>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}

export default Sounds 