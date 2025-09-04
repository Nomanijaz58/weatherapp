import axios from 'axios'

// NewsAPI configuration
const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY || 'a6ac9bc51523416e90b697e48a94e376'
const NEWS_BASE_URL = 'https://newsapi.org/v2'

export const getNewsData = async (category = 'general', country = 'us') => {
  try {
    if (!NEWS_API_KEY) {
      throw new Error('News API key is not configured')
    }
    
    console.log('Fetching news data...')
    const response = await axios.get(`${NEWS_BASE_URL}/top-headlines`, {
      params: {
        country,
        category,
        pageSize: 12,
        apiKey: NEWS_API_KEY
      }
    })
    
    return response.data.articles || []
  } catch (error) {
    console.error('Error fetching news data:', error)
    if (error.response) {
      console.error('API Response:', error.response.data)
      throw new Error(`News API error: ${error.response.data.message || 'Unknown error'}`)
    } else if (error.request) {
      throw new Error('Network error: Unable to connect to news service')
    } else {
      throw new Error('Failed to fetch news data. Please check your API key and try again.')
    }
  }
}

export const searchNews = async (query, language = 'en') => {
  try {
    const response = await axios.get(`${NEWS_BASE_URL}/everything`, {
      params: {
        q: query,
        language,
        sortBy: 'publishedAt',
        pageSize: 12,
        apiKey: NEWS_API_KEY
      }
    })
    
    return response.data.articles || []
  } catch (error) {
    console.error('Error searching news:', error)
    throw new Error('Failed to search news. Please try again.')
  }
}
