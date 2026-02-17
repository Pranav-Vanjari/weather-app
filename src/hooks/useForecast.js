import { useEffect, useState } from "react";
import {
  getForecastByCoords,
  getForecastByCity,
} from "../api/weatherApi";

export default function useForecast(location, city) {
  const [forecast, setForecast] = useState([]);

  useEffect(() => {
    async function fetchForecast() {
      try {
        let data;

        if (city) {
          data = await getForecastByCity(city);
        } else if (location) {
          data = await getForecastByCoords(
            location.lat,
            location.lon
          );
        }

        if (!data) return;

        // Pick one record per day (12:00 PM)
        const daily = data.list.filter(item =>
          item.dt_txt.includes("12:00:00")
        );

        setForecast(daily.slice(0, 5));
      } catch (err) {
        console.error(err);
      }
    }

    fetchForecast();
  }, [location, city]);

  return forecast;
}
