# 🌤️ React Weather App

A beautiful, responsive, and real-time weather application built with React, Vite, and Material UI. This app fetches accurate weather data from the OpenWeather API based on user search.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Click%20Here-success?style=for-the-badge&logo=vercel)](#) <!-- Add your live demo link in place of # -->

## 🚀 Features

- **Real-time Weather Data:** Get current temperature, humidity, pressure, and "feels like" conditions.
- **City Search:** Search for any city worldwide to get instant weather updates.
- **Dynamic Icons:** Displays weather-specific icons based on current conditions.
- **Error Handling:** Gracefully handles invalid city searches.
- **Loading States:** Provides visual feedback while data is being fetched.
- **Responsive Design:** Optimized for both desktop and mobile views.

## 🛠️ Technologies Used

- **[React 19](https://react.dev/)** - Frontend library
- **[Vite](https://vitejs.dev/)** - Next Generation Frontend Tooling
- **[Material UI (MUI)](https://mui.com/)** - UI Component Library
- **[OpenWeather API](https://openweathermap.org/)** - Weather Data Provider

## 📂 File Structure

```text
├── public/
│   ├── favicon.svg         # Tab icon
│   └── icons.svg           # Additional SVG icons
├── src/
│   ├── assets/             # Internal assets
│   ├── components/         # Reusable React components
│   │   ├── EmptyState.jsx  # Default state UI before search
│   │   ├── ErrorBox.jsx    # Error handling UI
│   │   ├── Footer.jsx      # App footer
│   │   ├── Header.jsx      # App header
│   │   ├── InfoBox.jsx     # Weather data display panel
│   │   ├── Loader.jsx      # Loading spinner
│   │   └── SearchBox.jsx   # Search input form
│   ├── App.jsx             # Main App wrapper
│   ├── WeatherApp.jsx      # Core app logic and state management
│   ├── main.jsx            # React root entry point
│   ├── index.css           # Global CSS styles
│   └── WeatherApp.css      # App container styles
├── .env                    # Environment variables (API Key)
├── .gitignore              # Git ignored files
├── index.html              # HTML entry point
├── package.json            # Dependencies and scripts
└── vite.config.js          # Vite configuration
```

## ⚙️ Getting Started

Follow these steps to run the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/) installed on your machine
- An OpenWeather API key (Get it free at [OpenWeatherMap](https://openweathermap.org/api))

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/weather-app.git
   cd weather-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   - Create a `.env` file in the root directory.
   - Add your API key:
     ```env
     VITE_OPENWEATHER_API_KEY=your_api_key_here
     ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open in Browser:**
   - Navigate to `http://localhost:5173/`

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](#).

## 📄 License

This project is open-source and available under the MIT License.
