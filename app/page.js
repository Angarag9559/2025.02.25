export default function Home() {
  const hourlyForecast = [
    { time: "6:00 AM", icon: "/sun.png", temp: "25°" },
    { time: "9:00 AM", icon: "/sun.png", temp: "28°" },
    { time: "12:00 PM", icon: "/sun.png", temp: "33°" },
    { time: "3:00 PM", icon: "/sun.png", temp: "34°" },
    { time: "6:00 PM", icon: "/sun.png", temp: "32°" },
    { time: "9:00 PM", icon: "/sun.png", temp: "30°" },
  ];

  const weeklyForecast = [
    { day: "Today", icon: "/sun.png", condition: "Sunny", high: "36", low: "22" },
    { day: "Tue", icon: "/sun.png", condition: "Sunny", high: "37", low: "21" },
    { day: "Wed", icon: "/sun.png", condition: "Sunny", high: "37", low: "21" },
    { day: "Thu", icon: "/sun.png", condition: "Sunny", high: "37", low: "21" },
    { day: "Fri", icon: "/sun.png", condition: "Sunny", high: "37", low: "21" },
    { day: "Sat", icon: "/sun.png", condition: "Sunny", high: "37", low: "21" },
    { day: "Sun", icon: "/sun.png", condition: "Sunny", high: "37", low: "21" },
  ];

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <nav className="sidebar">
        <div className="sidebar-logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.5 19a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0-9 0 4.5 4.5 0 1 0 0 9" />
            <path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
          </svg>
        </div>

        <a className="sidebar-item active">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
            <circle cx="12" cy="12" r="4" />
          </svg>
          <span>Weather</span>
        </a>

        <a className="sidebar-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="8" y1="6" x2="21" y2="6" />
            <line x1="8" y1="12" x2="21" y2="12" />
            <line x1="8" y1="18" x2="21" y2="18" />
            <line x1="3" y1="6" x2="3.01" y2="6" />
            <line x1="3" y1="12" x2="3.01" y2="12" />
            <line x1="3" y1="18" x2="3.01" y2="18" />
          </svg>
          <span>Cities</span>
        </a>

        <a className="sidebar-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>Map</span>
        </a>

        <a className="sidebar-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span>Settings</span>
        </a>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {/* Search Bar */}
        <div className="search-bar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
          </svg>
          <span>Search for cities</span>
        </div>

        {/* Hero Section */}
        <div className="hero-section">
          <div className="hero-info">
            <h1 className="hero-city">Madrid</h1>
            <p className="hero-subtitle">Chance of rain: 0%</p>
            <p className="hero-temp">31°</p>
          </div>
          <img src="/sun.png" alt="Sunny" className="hero-icon" />
        </div>

        {/* Today's Forecast */}
        <div className="forecast-card">
          <h2 className="forecast-card-title">Today&apos;s Forecast</h2>
          <div className="forecast-hourly">
            {hourlyForecast.map((item, i) => (
              <div className="forecast-hour" key={i}>
                <span className="time">{item.time}</span>
                <img src={item.icon} alt="weather" className="weather-icon" />
                <span className="temp">{item.temp}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Air Conditions */}
        <div className="air-conditions">
          <div className="air-conditions-header">
            <h2 className="air-conditions-title">Air Conditions</h2>
            <button className="see-more-btn">See more</button>
          </div>
          <div className="air-grid">
            <div className="air-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
              </svg>
              <div className="air-item-info">
                <span className="air-item-label">Real Feel</span>
                <span className="air-item-value">30°</span>
              </div>
            </div>

            <div className="air-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
                <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
                <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
              </svg>
              <div className="air-item-info">
                <span className="air-item-label">Wind</span>
                <span className="air-item-value">0.2 km/h</span>
              </div>
            </div>

            <div className="air-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
              </svg>
              <div className="air-item-info">
                <span className="air-item-label">Chance of rain</span>
                <span className="air-item-value">0%</span>
              </div>
            </div>

            <div className="air-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
              </svg>
              <div className="air-item-info">
                <span className="air-item-label">UV Index</span>
                <span className="air-item-value">3</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 7-Day Forecast Panel */}
      <aside className="weekly-panel">
        <h2 className="weekly-title">7-Day Forecast</h2>
        <div className="weekly-list">
          {weeklyForecast.map((item, i) => (
            <div className="weekly-row" key={i}>
              <span className="weekly-day">{item.day}</span>
              <div className="weekly-icon-wrap">
                <img src={item.icon} alt={item.condition} className="weather-icon" />
                <span className="weekly-condition">{item.condition}</span>
              </div>
              <div className="weekly-temps">
                <span className="weekly-high">{item.high}</span>
                <span className="weekly-low">/{item.low}</span>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
