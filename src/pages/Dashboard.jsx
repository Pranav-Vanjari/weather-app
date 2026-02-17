import { useState } from "react";
import styles from "./Dashboard.module.css";
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";

import CurrentWeather from "../components/currentWeather/CurrentWeather";
import Forecast from "../components/forecast/Forecast";
import Highlights from "../components/highlights/Highlights";
import OtherCities from "../components/otherCities/OtherCities";

import useGeolocation from "../hooks/useGeolocation";
import useWeather from "../hooks/useWeather";

import LoadingSkeleton from "../components/common/LoadingSkeleton";
import ErrorCard from "../components/common/ErrorCard";

export default function Dashboard() {
  const { location } = useGeolocation();
  const [city, setCity] = useState(null);

  const { weather, loading, error } = useWeather(location, city);

  return (
    <div className={styles.dashboard}>
      <Sidebar />
      <div className={styles.main}>
        <Header onSearch={setCity} />

        <div className={styles.content}>
            {loading && (
                <>
                    <LoadingSkeleton />
                    <LoadingSkeleton />
                    <LoadingSkeleton />
                </>
                )}

            {error && <ErrorCard message={error} />}


            {weather && (
            <>
              <CurrentWeather weather={weather} />
              <Forecast location={location} city={city} />
              <Highlights weather={weather} />
              <OtherCities />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
