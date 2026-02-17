import { useEffect, useState } from "react";
import { getWeatherByCoords, getWeatherByCity } from "../api/weatherApi";

export default function useWeather(location, city) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchWeather() {
      try {
        setLoading(true);
        setError(null);

        if (city) {
          const data = await getWeatherByCity(city);
          setWeather(data);
        } else if (location) {
          const data = await getWeatherByCoords(
            location.lat,
            location.lon
          );
          setWeather(data);
        }
      } catch {
        setError("Unable to fetch weather");
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [location, city]);

  return { weather, loading, error };
}
