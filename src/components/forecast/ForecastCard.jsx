export default function ForecastCard({ data }) {
  const date = new Date(data.dt_txt);

  return (
    <div>
      <strong>
        {date.toLocaleDateString("en-US", { weekday: "short" })}
      </strong>
      <div>{Math.round(data.main.temp)}°C</div>
      <small>{data.weather[0].main}</small>
    </div>
  );
}
