import { Plus, EllipsisVertical, Music2 } from "lucide-react";
import styles from "./SearchResults.module.css";
import AddToPlaylistModal from "../AddToPlaylistModal/AddToPlaylistModal";
import AlbumActionsDropdown from "../AlbumActionsDropdown/AlbumActionsDropdown";
import AlbumTrackList from "../AlbumTrackList/AlbumTrackList";
import { useRef, useState } from "react";

function SearchResults({
  searchData,
  playlistData,
  isLoggedIn,
  handleLogin,
  selectedAlbum,
  setSelectedAlbum,
}) {
  const dialogRef = useRef(null);
  const [selectedItem, setSelectedItem] = useState(null);

  function openAddModal(item) {
    setSelectedItem(item);
    dialogRef.current.showModal();
  }

  const result = searchData.map((item) => {
    return (
      <div className={styles.container} key={item.id}>
        {item.type === "album" ? (
          <button
            type="button"
            className={styles.albumContent}
            onClick={() => setSelectedAlbum(item)}
          >
            <img className={styles.image} src={item.image} alt="" />

            <div className={styles.details}>
              <h3 className={styles.title}>{item.name}</h3>
              <p className={styles.author}>
                {item.artist} • Album ({item.tracks})
              </p>
            </div>
          </button>
        ) : (
          <>
            <img className={styles.image} src={item.image} alt="" />

            <div className={styles.details}>
              <h3 className={styles.title}>{item.name}</h3>
              <p className={styles.author}>{item.artist} • Song</p>
            </div>
          </>
        )}

        {item.type === "track" ? (
          <button
            type="button"
            className={`${styles.button} ${styles["plus-btn"]}`}
            onClick={() => openAddModal(item)}
          >
            <Plus className={styles["plus-icon"]} size={18} />
          </button>
        ) : (
          <AlbumActionsDropdown
            album={item}
            onAddToPlaylist={openAddModal}
            onViewTracks={setSelectedAlbum}
          />
        )}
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
      <AddToPlaylistModal
        dialogRef={dialogRef}
        selectedItem={selectedItem}
        playlistData={playlistData}
      />

      {selectedAlbum ? (
        <AlbumTrackList
          album={selectedAlbum}
          onBack={() => setSelectedAlbum(null)}
          onAddAlbum={openAddModal}
          onAddTrack={openAddModal}
        />
      ) : (
        <>
          <div className={styles["title-container"]}>
            <h2>Results</h2>
            <p className={styles.results}>{searchData.length} results</p>
          </div>

          <div className={styles["list-container"]}>{result}</div>
        </>
      )}
    </section>
  );
}

export default SearchResults;
