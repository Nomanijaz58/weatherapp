import { Sun, Moon } from 'lucide-react'

const ThemeToggle = ({ isDarkMode, onToggle }) => {
  return (
    <button 
      className={`theme-toggle ${isDarkMode ? 'dark' : 'light'}`}
      onClick={onToggle}
      aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
    >
      <div className="theme-toggle-content">
        {isDarkMode ? (
          <Sun className="theme-icon" />
        ) : (
          <Moon className="theme-icon" />
        )}
        <span className="theme-text">
          {isDarkMode ? 'Light' : 'Dark'}
        </span>
      </div>
    </button>
  )
}

export default ThemeToggle
