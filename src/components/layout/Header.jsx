import SearchBar from "../common/SearchBar";
import styles from "./Header.module.css";

export default function Header({ onSearch }) {
  return (
    <header className={styles.header}>
      <h1>Today’s Weather</h1>
      <SearchBar onSearch={onSearch} />
    </header>
  );
}
