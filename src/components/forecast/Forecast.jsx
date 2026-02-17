import styles from "./Forecast.module.css";
import ForecastCard from "./ForecastCard";
import useForecast from "../../hooks/useForecast";

export default function Forecast({ location, city }) {
  const forecast = useForecast(location, city);

  return (
    <div className={styles.card}>
      <h3>5-Day Forecast</h3>

      <div className={styles.list}>
        {forecast.map((day) => (
          <ForecastCard key={day.dt} data={day} />
        ))}
      </div>
    </div>
  );
}
