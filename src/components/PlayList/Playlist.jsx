import { useRef } from "react";
import { Plus, EllipsisVertical } from "lucide-react";
import styles from "./Playlist.module.css";
import CreatePlaylistModal from "../CreatePlaylistModal/CreatePlaylistModal";
import MediaCard from "../MediaCard/MediaCard";
import ConnectSpotify from "../ConnectSpotify/ConnectSpotify";

function Playlist({
  playlistData,
  handleCreatePlaylist,
  handleLogin,
  isLoggedIn,
}) {
  const dialogRef = useRef(null);

  if (!isLoggedIn) {
    return (
      <ConnectSpotify
        description="Connect your Spotify account to view and manage your playlists."
        onConnect={handleLogin}
      />
    );
  }

  function openCreateModal() {
    dialogRef.current.showModal();
  }

  const hasPlaylist = playlistData.length > 0;

  const result = playlistData.map((item) => (
    <MediaCard
      key={item.id}
      item={item}
      subtitle={`${item.tracks} Songs`}
      fallbackImage="/assets/layered-purple-music-cards.png"
      action={
        <button
          type="button"
          className={styles.button}
          aria-label={`Options for ${item.name}`}
        >
          <EllipsisVertical size={28} />
        </button>
      }
    />
  ));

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
