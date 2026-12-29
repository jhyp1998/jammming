import { Plus, EllipsisVertical } from "lucide-react";
import styles from "./Playlist.module.css";

function Playlist({ playlistData }) {
  const hasPlaylist = playlistData.length > 0;

  const result = playlistData.map((item) => {
    return (
      <div className={styles.container} key={item.id}>
        <img className={styles.image} src={item.image} alt="" />
        <div className={styles.details}>
          <h3 className={styles.title}>{item.name}</h3>
          <p className={styles.desc}>{item.tracks} Songs</p>
        </div>
        <button className={styles.button}>
          <EllipsisVertical size={28} />
        </button>
      </div>
    );
  });

  return (
    <section>
      {!hasPlaylist ? (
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
      ) : (
        <>
          <div className={styles["title-container"]}>
            <h2 className={styles["playlist-title"]}>My Playlists</h2>
            {/* TODO: Hide this element if playlist.length > 0 */}
            <button className={`${styles["create-btn"]} ${styles.inverse}`}>
              <Plus size={18} /> Create Playlist
            </button>
          </div>
          <div className={styles["list-container"]}>{result}</div>
        </>
      )}
    </section>
  );
}

export default Playlist;
