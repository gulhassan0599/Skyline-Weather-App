import Header from "./components/Header.jsx";
import SearchBox from "./components/SearchBox.jsx";
import InfoBox from "./components/InfoBox.jsx";
import Footer from "./components/Footer.jsx";
import EmptyState from "./components/EmptyState.jsx";
import ErrorBox from "./components/ErrorBox.jsx";
import Loader from "./components/Loader.jsx";
import { useState } from "react";

function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState(null);
  const [err, setErr] = useState(false);
  const [loading, setLoading] = useState(false);

  const updateWeather = (newInfo) => {
    setWeatherInfo(newInfo);
  };

  return (
    <>
      <Header />
      <SearchBox
        updateWeather={updateWeather}
        updateError={setErr}
        setLoading={setLoading}
      />
      {loading && <Loader />}
      {err && <ErrorBox onClose={() => setErr(false)} />}
      {!loading &&
        (weatherInfo ? <InfoBox info={weatherInfo} /> : <EmptyState />)}
      <Footer />
    </>
  );
}

export default WeatherApp;
