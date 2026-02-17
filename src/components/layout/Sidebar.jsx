import styles from "./Sidebar.module.css";

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.logo}>Weather</h2>
      <nav className={styles.nav}>
        <span>Dashboard</span>
        <span>Cities</span>
        <span>Settings</span>
      </nav>
    </aside>
  );
}
