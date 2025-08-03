import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Heart, 
  Wind, 
  BookOpen, 
  Smile, 
  Music, 
  Sparkles,
  Play,
  Clock,
  TrendingUp
} from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: Heart,
      title: 'Meditation',
      description: 'Guided meditation sessions for inner peace',
      path: '/meditation',
      color: 'from-pink-400 to-rose-400'
    },
    {
      icon: Wind,
      title: 'Breathing',
      description: 'Breathing exercises for stress relief',
      path: '/breathing',
      color: 'from-blue-400 to-cyan-400'
    },
    {
      icon: BookOpen,
      title: 'Journal',
      description: 'Reflect and track your thoughts',
      path: '/journal',
      color: 'from-purple-400 to-violet-400'
    },
    {
      icon: Smile,
      title: 'Mood Tracker',
      description: 'Monitor your emotional well-being',
      path: '/mood',
      color: 'from-yellow-400 to-orange-400'
    },
    {
      icon: Music,
      title: 'Ambient Sounds',
      description: 'Relaxing sounds for focus',
      path: '/sounds',
      color: 'from-green-400 to-emerald-400'
    }
  ]

  const stats = [
    { icon: Clock, label: 'Total Sessions', value: '24' },
    { icon: Play, label: 'This Week', value: '5' },
    { icon: TrendingUp, label: 'Streak', value: '7 days' }
  ]

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-6"
      >
        <div className="flex justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 bg-gradient-to-br from-primary-400 to-lavender-400 rounded-full flex items-center justify-center"
          >
            <Sparkles className="w-12 h-12 text-white" />
          </motion.div>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-calm-800">
          Welcome to{' '}
          <span className="bg-gradient-to-r from-primary-500 to-lavender-500 bg-clip-text text-transparent">
            Mind Detox
          </span>
        </h1>
        
        <p className="text-xl text-calm-600 max-w-2xl mx-auto">
          Your personal sanctuary for mental wellness. Take a moment to breathe, reflect, and find your inner peace.
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="meditation-card text-center">
              <Icon className="w-8 h-8 text-primary-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-calm-800">{stat.value}</div>
              <div className="text-sm text-calm-600">{stat.label}</div>
            </div>
          )
        })}
      </motion.div>

      {/* Features Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="meditation-card cursor-pointer group"
            >
              <Link to={feature.path} className="block">
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-calm-800 mb-2">{feature.title}</h3>
                <p className="text-calm-600">{feature.description}</p>
              </Link>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Quick Start */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="meditation-card text-center"
      >
        <h2 className="text-2xl font-bold text-calm-800 mb-4">Ready to Begin?</h2>
        <p className="text-calm-600 mb-6">
          Start with a quick 5-minute breathing exercise to center yourself.
        </p>
        <Link
          to="/breathing"
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-lavender-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
        >
          <Wind className="w-5 h-5" />
          <span>Start Breathing Exercise</span>
        </Link>
      </motion.div>
    </div>
  )
}

export default Home 