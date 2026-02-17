import styles from "./OtherCities.module.css";

export default function OtherCities() {
  return (
    <div className={styles.card}>
      <h3>Other Cities</h3>
      <ul>
        <li>London – 18°C</li>
        <li>Tokyo – 22°C</li>
        <li>Paris – 20°C</li>
      </ul>
    </div>
  );
}
