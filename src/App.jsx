import { useState, useEffect } from 'react'
import './App.css'
import WeatherCard from './components/WeatherCard'
import NewsCard from './components/NewsCard'
import SearchBar from './components/SearchBar'
import ThemeToggle from './components/ThemeToggle'
import { getWeatherData } from './services/weatherService'
import { getNewsData } from './services/newsService'

function App() {
  const [weather, setWeather] = useState(null)
  const [news, setNews] = useState([])
  const [location, setLocation] = useState('London')
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchData()
  }, [location])

  const fetchData = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const [weatherData, newsData] = await Promise.all([
        getWeatherData(location),
        getNewsData()
      ])
      
      setWeather(weatherData)
      setNews(newsData)
    } catch (err) {
      setError('Failed to fetch data. Please try again.')
      console.error('Error fetching data:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleLocationChange = (newLocation) => {
    setLocation(newLocation)
  }

  const toggleTheme = () => {
    const newMode = !isDarkMode
    setIsDarkMode(newMode)
    
    // Apply dark mode to html and body elements
    if (newMode) {
      document.documentElement.classList.add('dark')
      document.body.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
      document.body.classList.remove('dark')
    }
  }

  // Apply initial theme to html and body on mount
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
      document.body.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
      document.body.classList.remove('dark')
    }
  }, [isDarkMode])

  return (
    <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
      <header className="header">
        <div className="header-content">
          <h1 className="title">
            🌤️ Weather & News Dashboard
          </h1>
          <div className="header-controls">
            <SearchBar onLocationChange={handleLocationChange} />
            <ThemeToggle isDarkMode={isDarkMode} onToggle={toggleTheme} />
          </div>
        </div>
      </header>

      <main className="main">
        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading weather and news...</p>
          </div>
        )}

        {error && (
          <div className="error">
            <p>{error}</p>
            <button onClick={fetchData} className="retry-btn">
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          <div className="dashboard">
            <div className="weather-section">
              <h2>Current Weather</h2>
              {weather && <WeatherCard weather={weather} />}
            </div>
            
            <div className="news-section">
              <h2>Latest News</h2>
              <div className="news-grid">
                {news.map((article, index) => (
                  <NewsCard key={index} article={article} />
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
