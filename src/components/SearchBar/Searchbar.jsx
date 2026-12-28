import { Search, X } from "lucide-react";
import styles from "./Searchbar.module.css";

function Searchbar({ updateSearchInput, searchInput, clearSearchInput }) {
  return (
    <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
      <Search className={styles.icon} size={24} />
      <input
        className={styles.input}
        type="text"
        onChange={updateSearchInput}
        value={searchInput}
      />
      {/* By default the button will submit, TODO: prevent it, functionality: clear content of the searchbar*/}
      <button
        className={styles.xicondiv}
        type="button"
        onClick={clearSearchInput}
      >
        <X className={styles.xicon} size={18} />
      </button>
    </form>
  );
}

export default Searchbar;
