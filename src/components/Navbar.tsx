import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Home, 
  Heart, 
  Wind, 
  BookOpen, 
  Smile, 
  Music,
  Sparkles
} from 'lucide-react'

const Navbar = () => {
  const location = useLocation()

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/meditation', icon: Heart, label: 'Meditation' },
    { path: '/breathing', icon: Wind, label: 'Breathing' },
    { path: '/journal', icon: BookOpen, label: 'Journal' },
    { path: '/mood', icon: Smile, label: 'Mood' },
    { path: '/sounds', icon: Music, label: 'Sounds' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-effect sticky top-0 z-50 mx-4 mt-4 rounded-2xl"
    >
      <div className="flex items-center justify-between p-4">
        <Link to="/" className="flex items-center space-x-2">
          <Sparkles className="h-8 w-8 text-primary-500" />
          <span className="text-xl font-bold text-calm-800">Mind Detox</span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className="relative p-3 rounded-xl transition-all duration-200 hover:bg-white/50"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary-100 rounded-xl"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
                <div className="relative flex items-center space-x-2">
                  <Icon className={`h-5 w-5 ${isActive ? 'text-primary-600' : 'text-calm-600'}`} />
                  <span className={`text-sm font-medium ${isActive ? 'text-primary-600' : 'text-calm-600'}`}>
                    {item.label}
                  </span>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Mobile menu */}
        <div className="md:hidden">
          <div className="flex items-center space-x-2">
            {navItems.slice(0, 3).map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`p-2 rounded-lg transition-colors ${
                    isActive ? 'bg-primary-100 text-primary-600' : 'text-calm-600 hover:bg-calm-100'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar 