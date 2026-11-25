
import React, { useState } from "react";
import "./Weather.css";

// Demo weather data
const DEMO_WEATHER = {
    moradabad: {
        city: "Moradabad",
        region: "Uttar Pradesh",
        country: "India",
        temp: 24,
        feelsLike: 26,
        condition: "Partly Cloudy",
        icon: "⛅",
        humidity: 52,
        wind: 12
    },

    delhi: {
        city: "Delhi",
        region: "Delhi",
        country: "India",
        temp: 28,
        feelsLike: 30,
        condition: "Sunny",
        icon: "☀️",
        humidity: 40,
        wind: 15
    },

    mumbai: {
        city: "Mumbai",
        region: "Maharashtra",
        country: "India",
        temp: 30,
        feelsLike: 34,
        condition: "Cloudy",
        icon: "☁️",
        humidity: 75,
        wind: 18
    },

    lucknow: {
        city: "Lucknow",
        region: "Uttar Pradesh",
        country: "India",
        temp: 25,
        feelsLike: 27,
        condition: "Light Rain",
        icon: "🌦️",
        humidity: 68,
        wind: 10
    },

    bareilly: {
        city: "Bareilly",
        region: "Uttar Pradesh",
        country: "India",
        temp: 23,
        feelsLike: 24,
        condition: "Cloudy",
        icon: "🌥️",
        humidity: 60,
        wind: 9
    }
};

const Weather = () => {

    const [city, setCity] = useState("Moradabad");

    const [weather, setWeather] = useState(
        DEMO_WEATHER.moradabad
    );

    const [error, setError] = useState("");

    // Search Weather
    const searchWeather = (e) => {
        e.preventDefault();

        if (!city.trim()) {
            setError("Please enter a city name!");
            setWeather(null);
            return;
        }

        const result = DEMO_WEATHER[city.trim().toLowerCase()];

        if (result) {
            setWeather(result);
            setError("");
        } else {
            setWeather(null);
            setError("City not found! Try Moradabad, Delhi, Mumbai, Lucknow or Bareilly.");
        }
    };

    return (
        <div className="weather-container">

            <div className="weather-box">

                {/* Header */}
                <div className="weather-header">

                    <div className="logo-icon">
                        ☀️
                    </div>

                    <div>
                        <h1>SkyCast</h1>
                        <p>Live Weather Experience</p>
                    </div>

                    <span className="demo-badge">
                        DEMO
                    </span>

                </div>

                {/* Search Section */}
                <form onSubmit={searchWeather} className="search-form">

                    <input
                        type="text"
                        placeholder="Enter city name..."
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    />

                    <button type="submit">
                        Search
                    </button>

                </form>

                {/* Error Message */}
                {error && (
                    <p className="error-message">
                        {error}
                    </p>
                )}

                {/* Weather Information */}
                {weather && (

                    <div className="weather-info">

                        {/* Location */}
                        <div className="location-info">

                            <div>
                                <p className="small-heading">
                                    CURRENT WEATHER
                                </p>

                                <h2>{weather.city}</h2>

                                <p className="location-text">
                                    {weather.region}, {weather.country}
                                </p>
                            </div>

                            <div className="weather-icon">
                                {weather.icon}
                            </div>

                        </div>

                        {/* Temperature */}
                        <div className="temperature-section">

                            <h1>
                                {weather.temp}
                                <span>°C</span>
                            </h1>

                            <div className="temperature-text">
                                <h3>{weather.condition}</h3>

                                <p>
                                    Feels like {weather.feelsLike}°C
                                </p>
                            </div>

                        </div>

                        {/* Weather Details */}
                        <div className="weather-details">

                            <div className="detail-card">
                                <span className="detail-icon">💧</span>
                                <p>Humidity</p>
                                <h3>{weather.humidity}%</h3>
                            </div>

                            <div className="detail-card">
                                <span className="detail-icon">🌬️</span>
                                <p>Wind Speed</p>
                                <h3>{weather.wind} km/h</h3>
                            </div>

                            <div className="detail-card">
                                <span className="detail-icon">🌡️</span>
                                <p>Feels Like</p>
                                <h3>{weather.feelsLike}°C</h3>
                            </div>

                        </div>

                        {/* Update Time */}
                        <p className="update-time">
                            Weather information · Demo Data
                        </p>

                    </div>

                )}

                <div className="weather-footer">
                    Designed with React ❤️
                </div>

            </div>

        </div>
    );
};

export default Weather; 
