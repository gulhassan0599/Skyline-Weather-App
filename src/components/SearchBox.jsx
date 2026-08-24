import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";
import "./SearchBox.css";
import { useState } from "react";

export default function SearchBox({ updateWeather, updateError, setLoading }) {
  const [city, setCity] = useState("");

  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

  const getCityCoordinates = async () => {
    const geoCodingURL = "https://api.openweathermap.org/geo/1.0/direct?";
    const response = await fetch(
      `${geoCodingURL}q=${city}&limit=${1}&appid=${API_KEY}`,
    );
    const jsonResponse = await response.json();
    return {
      lat: jsonResponse[0].lat,
      lon: jsonResponse[0].lon,
    };
  };

  const getWeather = async () => {
    const URL = "https://api.openweathermap.org/data/2.5/weather?";
    const coordinates = await getCityCoordinates();
    const response = await fetch(
      `${URL}lat=${coordinates.lat}&lon=${coordinates.lon}&appid=${API_KEY}&units=metric`,
    );
    const jsonResponse = await response.json();
    return {
      city: city,
      feelsLike: jsonResponse.main.feels_like,
      humidity: jsonResponse.main.humidity,
      pressure: jsonResponse.main.pressure,
      temp: jsonResponse.main.temp,

      country: jsonResponse.sys.country,
      sunrise: jsonResponse.sys.sunrise,
      sunset: jsonResponse.sys.sunset,

      description: jsonResponse.weather[0].description,
      icon: jsonResponse.weather[0].icon,
    };
  };

  const handleSearch = (e) => {
    setCity(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    updateError(false);
    try {
      const weather = await getWeather();
      console.log(weather);
      setCity("");
      updateWeather(weather);
    } catch (err) {
      updateError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="search-box" onSubmit={handleSubmit}>
      <TextField
        className="search-field"
        id="outlined-basic"
        label="City Name"
        variant="outlined"
        name="city"
        onChange={handleSearch}
        value={city}
        required
      />
      <Button
        className="search-btn"
        type="submit"
        variant="contained"
        endIcon={<SearchIcon />}
      >
        Search Weather
      </Button>
    </form>
  );
}
