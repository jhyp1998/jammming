import { Plus, EllipsisVertical, Music2 } from "lucide-react";
import styles from "./Playlist.module.css";
import { useRef } from "react";
import CreatePlaylistModal from "../CreatePlaylistModal/CreatePlaylistModal";

function Playlist({
  playlistData,
  handleCreatePlaylist,
  handleLogin,
  isLoggedIn,
}) {
  const dialogRef = useRef(null);

  if (!isLoggedIn) {
    return (
      <section className={styles.connectState}>
        <div className={styles.connectIllustration}>
          <Music2 size={56} strokeWidth={1.75} />
        </div>

        <h2>Connect to Spotify</h2>

        <p>Connect your Spotify account to create and manage your playlists.</p>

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

  function openCreateModal() {
    dialogRef.current.showModal();
  }

  const hasPlaylist = playlistData.length > 0;

  const result = playlistData.map((item) => {
    return (
      <div className={styles.container} key={item.id}>
        <img
          className={styles.image}
          src={item.image || "/assets/layered-purple-music-cards.png"}
          alt=""
        />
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
      <CreatePlaylistModal
        dialogRef={dialogRef}
        handleCreatePlaylist={handleCreatePlaylist}
      />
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
          <button
            className={`${styles["create-btn"]} ${styles.full}`}
            onClick={openCreateModal}
          >
            <Plus size={18} /> Create Playlist
          </button>
        </div>
      ) : (
        <>
          <div className={styles["title-container"]}>
            <h2 className={styles["playlist-title"]}>My Playlists</h2>
            {/* TODO: Hide this element if playlist.length > 0 */}
            <button
              className={`${styles["create-btn"]} ${styles.inverse}`}
              onClick={openCreateModal}
            >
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
