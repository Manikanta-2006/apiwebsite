import { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const geoRes = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`);
      if (!geoRes.data.results || geoRes.data.results.length === 0) throw new Error("City not found");

      const { latitude, longitude, name, country } = geoRes.data.results[0];
      const weatherRes = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);

      const current = weatherRes.data.current_weather;
      setWeather({
        temp: current.temperature,
        wind: current.windspeed,
        city: name,
        country: country,
        condition: current.weathercode
      });
    } catch (err) {
      setError(err.message === "City not found" ? "City not found. Please try another." : "Weather service is currently busy.");
    } finally {
      setLoading(false);
    }
  };

  const getWeatherDesc = (code) => {
    if (code === 0) return "Clear Sky";
    if (code <= 3) return "Partly Cloudy";
    if (code <= 48) return "Foggy";
    if (code <= 65) return "Rainy";
    if (code <= 99) return "Thunderstorm";
    return "Unknown";
  };

  return (
    <div className="weather-page-container">
      <div className="container py-5 animate-up min-vh-100 d-flex align-items-center justify-content-center">
        <div className="row justify-content-center w-100">
          <div className="col-md-8 col-lg-6 col-xl-5">
            <div className="card border-0 shadow-lg text-center p-4 weather-glass-card">
              <h1 className="fw-bold mb-4 text-white">Weather Center</h1>

              <form onSubmit={fetchWeather} className="mb-4">
                <div className="input-group input-group-lg shadow-sm">
                  <input
                    type="text"
                    className="form-control border-0 bg-white bg-opacity-75 rounded-start-pill ps-4"
                    placeholder="Enter city..."
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary rounded-end-pill px-4" disabled={loading}>
                    {loading ? <span className="spinner-border spinner-border-sm"></span> : <i className="bi bi-search">Search</i>}
                  </button>
                </div>
              </form>

              {error && <div className="alert alert-danger rounded-pill shadow-sm py-2 mb-4">{error}</div>}

              {weather && (
                <div className="weather-info-glass p-4 rounded-4 shadow-sm animate-up">
                  <div className="display-4 fw-bold text-white mb-1">{weather.temp}°C</div>
                  <h5 className="text-uppercase fw-bold text-white-50 mb-3">{getWeatherDesc(weather.condition)}</h5>
                  <h3 className="fw-bold text-white">{weather.city}, {weather.country}</h3>

                  <hr className="my-4 border-white opacity-25" />

                  <div className="row text-white">
                    <div className="col border-end border-white border-opacity-25">
                      <p className="small mb-0 opacity-75">Condition</p>
                      <p className="fw-bold mb-0">{getWeatherDesc(weather.condition)}</p>
                    </div>
                    <div className="col">
                      <p className="small mb-0 opacity-75">Wind Speed</p>
                      <p className="fw-bold mb-0">{weather.wind} km/h</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .weather-page-container {
          background: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1600&auto=format&fit=crop');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          min-height: 100vh;
        }
        .weather-glass-card {
          background: rgba(255, 255, 255, 0.1) !important;
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2) !important;
          border-radius: 2.5rem !important;
        }
        .weather-info-glass {
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .bi-search::before {
          content: "\\f52a";
        }
      `}</style>
    </div>
  );
}

export default Weather;