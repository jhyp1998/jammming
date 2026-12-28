import { Plus, EllipsisVertical, Music2 } from "lucide-react";
import styles from "./SearchResults.module.css";

function SearchResults({ searchData, isLoggedIn, handleLogin }) {
  const result = searchData.map((item) => {
    return (
      <div className={styles.container} key={item.id}>
        <img className={styles.image} src={item.image} alt="" />
        <div className={styles.details}>
          <h3 className={styles.title}>{item.name}</h3>
          <p className={styles.author}>
            {item.artist} • {item.type === "track" ? "Song" : "Album"}{" "}
            {item.type === "album" && `(${item.tracks})`}
          </p>
        </div>
        <button
          className={`${styles.button} ${item.type === "track" ? styles["plus-btn"] : styles["dot-btn"]}`}
        >
          {item.type === "track" ? (
            <Plus className={styles["plus-icon"]} size={18} />
          ) : (
            <EllipsisVertical className={styles["dot-icon"]} size={18} />
          )}
        </button>
      </div>
    );
  });
  if (!isLoggedIn) {
    return (
      <section className={styles.connectState}>
        <div className={styles.connectIllustration}>
          <Music2 size={56} strokeWidth={1.75} />
        </div>

        <h2>Connect to Spotify</h2>

        <p>Connect your Spotify account to discover songs and albums.</p>

        <button
          type="button"
          className={styles.connectButton}
          onClick={handleLogin}
        >
          <img src="/assets/spotify.svg" alt="" />
          Connect with Spotify
        </button>
      </section>
    );
  }
  return (
    <section>
      <div className={styles["title-container"]}>
        <h2>Results</h2>
        <p className={styles.results}>{searchData.length} results</p>
      </div>
      <div className={styles["list-container"]}>{result}</div>
    </section>
  );
}

export default SearchResults;
