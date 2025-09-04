import { useState } from 'react'
import { Search, MapPin } from 'lucide-react'

const SearchBar = ({ onLocationChange }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      setIsSearching(true)
      onLocationChange(searchTerm.trim())
      setSearchTerm('')
      setTimeout(() => setIsSearching(false), 1000)
    }
  }

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value)
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-input-container">
        <MapPin className="search-icon" />
        <input
          type="text"
          placeholder="Search for a city..."
          value={searchTerm}
          onChange={handleInputChange}
          className="search-input"
          disabled={isSearching}
        />
        <button 
          type="submit" 
          className="search-button"
          disabled={isSearching || !searchTerm.trim()}
        >
          <Search className="search-submit-icon" />
        </button>
      </div>
    </form>
  )
}

export default SearchBar
