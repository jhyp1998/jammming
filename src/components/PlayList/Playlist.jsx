import { Plus, EllipsisVertical } from "lucide-react";
import styles from "./Playlist.module.css";
import { useState } from "react";

function Playlist() {
  const [hasPlaylist, setHasPlaylist] = useState(false);

  if (hasPlaylist) {
    return (
      <section>
        <div className={styles["title-container"]}>
          <h2 className={styles["playlist-title"]}>My Playlists</h2>
          {/* TODO: Hide this element if playlist.length > 0 */}
          <button className={`${styles["create-btn"]} ${styles.inverse}`}>
            <Plus size={18} /> Create Playlist
          </button>
        </div>
        <div className={styles["list-container"]}>
          {/* Placeholder 2 - album */}
          <div className={styles.container}>
            <img
              className={styles.image}
              src="https://placehold.co/300x300"
              alt=""
            />
            <div className={styles.details}>
              <h3 className={styles.title}>Gojo's Theme</h3>
              <p className={styles.desc}>24 songs</p>
            </div>
            <button className={styles.button}>
              <EllipsisVertical size={28} />
            </button>
          </div>
        </div>
      </section>
    );
  } else {
    return (
      <section>
        <div className={styles["empty-playlist-container"]}>
          <img
            className={styles["empty-playlist-img"]}
            src="/assets/layered-purple-music-cards.png"
            alt=""
          />
          <h2 className={styles["title-text"]}>No playlists yet</h2>
          <p className={styles["sub-text"]}>
            Create a playlist from your search results to see it here
          </p>
          <button className={`${styles["create-btn"]} ${styles.full}`}>
            <Plus size={18} /> Create Playlist
          </button>
        </div>
      </section>
    );
  }
}

export default Playlist;
