import axios from 'axios'

// OpenWeatherMap API configuration
const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY || '4eb6fc4bfeb1550dfca66099e3dc2325'
const WEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5'

export const getWeatherData = async (location) => {
  try {
    if (!WEATHER_API_KEY) {
      throw new Error('Weather API key is not configured')
    }
    
    console.log('Fetching weather for:', location)
    const response = await axios.get(`${WEATHER_BASE_URL}/weather`, {
      params: {
        q: location,
        appid: WEATHER_API_KEY,
        units: 'metric'
      }
    })
    
    return response.data
  } catch (error) {
    console.error('Error fetching weather data:', error)
    if (error.response) {
      console.error('API Response:', error.response.data)
      throw new Error(`Weather API error: ${error.response.data.message || 'Unknown error'}`)
    } else if (error.request) {
      throw new Error('Network error: Unable to connect to weather service')
    } else {
      throw new Error('Failed to fetch weather data. Please check the location and try again.')
    }
  }
}

export const getWeatherByCoords = async (lat, lon) => {
  try {
    const response = await axios.get(`${WEATHER_BASE_URL}/weather`, {
      params: {
        lat,
        lon,
        appid: WEATHER_API_KEY,
        units: 'metric'
      }
    })
    
    return response.data
  } catch (error) {
    console.error('Error fetching weather data by coordinates:', error)
    throw new Error('Failed to fetch weather data.')
  }
}
