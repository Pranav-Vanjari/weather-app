import { useState } from "react";
import styles from "./SearchBar.module.css";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!value.trim()) return;
    onSearch(value);
    setValue("");
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search city..."
      />
    </form>
  );
}
