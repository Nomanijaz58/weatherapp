import { Cloud, Sun, CloudRain, CloudSnow, Wind, Droplets, Thermometer } from 'lucide-react'

const WeatherCard = ({ weather }) => {
  if (!weather) return null

  const getWeatherIcon = (condition) => {
    const conditionLower = condition.toLowerCase()
    if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
      return <CloudRain className="weather-icon" />
    } else if (conditionLower.includes('snow')) {
      return <CloudSnow className="weather-icon" />
    } else if (conditionLower.includes('cloud')) {
      return <Cloud className="weather-icon" />
    } else {
      return <Sun className="weather-icon" />
    }
  }

  const formatTemperature = (temp) => {
    return Math.round(temp)
  }

  return (
    <div className="weather-card">
      <div className="weather-main">
        <div className="weather-icon-container">
          {getWeatherIcon(weather.weather[0].main)}
        </div>
        <div className="weather-temp">
          <span className="temp-value">{formatTemperature(weather.main.temp)}°</span>
          <span className="temp-unit">C</span>
        </div>
        <div className="weather-description">
          <h3>{weather.weather[0].main}</h3>
          <p>{weather.weather[0].description}</p>
        </div>
      </div>
      
      <div className="weather-details">
        <div className="weather-info">
          <div className="info-item">
            <Thermometer className="info-icon" />
            <span>Feels like {formatTemperature(weather.main.feels_like)}°</span>
          </div>
          <div className="info-item">
            <Droplets className="info-icon" />
            <span>Humidity {weather.main.humidity}%</span>
          </div>
          <div className="info-item">
            <Wind className="info-icon" />
            <span>Wind {weather.wind.speed} m/s</span>
          </div>
        </div>
        
        <div className="weather-location">
          <h4>{weather.name}, {weather.sys.country}</h4>
          <p>Last updated: {new Date().toLocaleTimeString()}</p>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard
