import "./Loader.css";

export default function Loader() {
  return (
    <div className="loader" id="loader">
      <div className="spinner"></div>
      <span>Fetching weather data...</span>
    </div>
  );
}
