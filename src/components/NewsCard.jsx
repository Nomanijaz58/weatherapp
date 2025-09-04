import { ExternalLink, Calendar } from 'lucide-react'

const NewsCard = ({ article }) => {
  if (!article) return null

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleClick = () => {
    if (article.url) {
      window.open(article.url, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <div className="news-card" onClick={handleClick}>
      <div className="news-image">
        {article.urlToImage ? (
          <img 
            src={article.urlToImage} 
            alt={article.title}
            onError={(e) => {
              e.target.style.display = 'none'
            }}
          />
        ) : (
          <div className="news-placeholder">
            📰
          </div>
        )}
      </div>
      
      <div className="news-content">
        <h3 className="news-title">{article.title}</h3>
        <p className="news-description">{article.description}</p>
        
        <div className="news-meta">
          <div className="news-source">
            <span>{article.source.name}</span>
          </div>
          <div className="news-date">
            <Calendar className="date-icon" />
            <span>{formatDate(article.publishedAt)}</span>
          </div>
        </div>
        
        <div className="news-link">
          <ExternalLink className="link-icon" />
          <span>Read more</span>
        </div>
      </div>
    </div>
  )
}

export default NewsCard
