import styles from "./Highlights.module.css";
import HighlightCard from "./HighlightCard";

export default function Highlights({ weather }) {
  return (
    <div className={styles.card}>
      <h3>Today’s Highlights</h3>
      <div className={styles.grid}>
        <HighlightCard title="Humidity" value={`${weather.main.humidity}%`} />
        <HighlightCard title="Wind" value={`${weather.wind.speed} m/s`} />
        <HighlightCard title="Pressure" value={`${weather.main.pressure} hPa`} />
        <HighlightCard title="Feels Like" value={`${Math.round(weather.main.feels_like)}°C`} />
      </div>
    </div>
  );
}
