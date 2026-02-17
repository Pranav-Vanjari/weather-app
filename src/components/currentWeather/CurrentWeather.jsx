import styles from "./CurrentWeather.module.css";

export default function CurrentWeather({ weather }) {
  return (
    <div className={styles.card}>
      <h2>{weather.name}</h2>
      <div className={styles.temp}>
        {Math.round(weather.main.temp)}°C
      </div>
      <p className={styles.condition}>
        {weather.weather[0].description}
      </p>
    </div>
  );
}
