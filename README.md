# 🌤️📰 Weather & News Dashboard

A React-based dashboard application that provides real-time weather updates and latest news headlines in one place. The app is fully responsive, supports dark/light mode, and allows users to set their preferred location for personalized updates.

## 🚀 Features

- 🌦️ **Weather Updates** – Real-time weather information using OpenWeatherMap API
- 📰 **Latest News** – Fetches top headlines from NewsAPI
- 🌓 **Dark/Light Mode** – Toggle between light and dark themes for a personalized experience
- 📍 **Location Setting** – Search and set your city to get location-based weather
- 📱 **Responsive Design** – Works seamlessly on desktop, tablet, and mobile

## 🛠️ Tech Stack

- **Frontend**: React, HTML, CSS, JavaScript
- **APIs**: OpenWeatherMap API, NewsAPI
- **Deployment**: GitHub + Vercel
- **Extras**: Responsive design, Dark/Light theme toggle

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd weather-news-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory and add your API keys:

```env
# Weather API Configuration
# Get your API key from: https://openweathermap.org/api
VITE_WEATHER_API_KEY=your_openweathermap_api_key_here

# News API Configuration  
# Get your API key from: https://newsapi.org/
VITE_NEWS_API_KEY=your_newsapi_key_here
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## 🔑 API Keys Setup

### OpenWeatherMap API
1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Generate an API key
4. Add it to your `.env` file as `VITE_WEATHER_API_KEY`

### NewsAPI
1. Visit [NewsAPI](https://newsapi.org/)
2. Sign up for a free account
3. Generate an API key
4. Add it to your `.env` file as `VITE_NEWS_API_KEY`

## 📅 Development Milestones

- **Day 1**: ✅ Setup React project + integrate OpenWeatherMap API for real-time weather
- **Day 2**: ✅ Integrate NewsAPI to fetch latest headlines
- **Day 3**: ✅ Build UI components (cards, search bar, layout)
- **Day 4**: ✅ Make the app fully responsive + add dark/light mode toggle
- **Day 5**: ✅ Final polish + deploy on GitHub & Vercel

## 🌍 Deployment

The project is ready for deployment on Vercel:

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Add your environment variables in Vercel's dashboard
4. Deploy!

## 📱 Screenshots

The app features a clean, modern interface with:
- Weather card showing current conditions, temperature, and details
- News grid displaying latest headlines with images
- Search functionality for different cities
- Dark/light mode toggle
- Fully responsive design

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).