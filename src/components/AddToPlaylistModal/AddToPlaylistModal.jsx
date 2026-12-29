import { useState } from "react";
import { Music2, Plus, X, Check } from "lucide-react";
import styles from "./AddToPlaylistModal.module.css";

function AddToPlaylistModal({
  dialogRef,
  playlistData = [],
  selectedItem,
  onCreateNewPlaylist,
  onAdd,
}) {
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(null);

  function closeModal() {
    dialogRef.current?.close();
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!selectedPlaylistId) return;

    // Spotify integration will be added later.
    onAdd?.(selectedPlaylistId);

    closeModal();
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-labelledby="add-playlist-title"
      onClose={() => setSelectedPlaylistId(null)}
    >
      <div className={styles.header}>
        <div className={styles.heading}>
          <div className={styles.headerIcon}>
            <Music2 size={22} />
          </div>
          <h2 id="add-playlist-title">Add to Playlist</h2>
        </div>

        <button
          type="button"
          className={styles.closeBtn}
          onClick={closeModal}
          aria-label="Close modal"
        >
          <X size={22} />
        </button>
      </div>

      {selectedItem && (
        <div className={styles.selectedItem}>
          {selectedItem.image ? (
            <img src={selectedItem.image} alt="" />
          ) : (
            <div className={styles.fallbackImage}>
              <Music2 size={24} />
            </div>
          )}

          <div className={styles.itemDetails}>
            <h3>{selectedItem.name}</h3>
            <p>
              {selectedItem.artist} •{" "}
              {selectedItem.type === "album"
                ? `Album (${selectedItem.tracks} songs)`
                : "Song"}
            </p>
          </div>
        </div>
      )}

      <form className={styles.form} onSubmit={handleSubmit}>
        <fieldset className={styles.playlistFieldset}>
          <legend>Choose a playlist</legend>

          <div className={styles.playlistList}>
            {playlistData.map((playlist) => (
              <label
                key={playlist.id}
                className={`${styles.playlistOption} ${
                  selectedPlaylistId === playlist.id ? styles.selected : ""
                }`}
              >
                <input
                  type="radio"
                  name="playlist"
                  value={playlist.id}
                  checked={selectedPlaylistId === playlist.id}
                  onChange={() => setSelectedPlaylistId(playlist.id)}
                />

                {playlist.image ? (
                  <img
                    className={styles.playlistImage}
                    src={playlist.image}
                    alt=""
                  />
                ) : (
                  <div className={styles.fallbackImage}>
                    <Music2 size={22} />
                  </div>
                )}

                <div className={styles.playlistDetails}>
                  <h3>{playlist.name}</h3>
                  <p>{playlist.tracks} songs</p>
                </div>

                <span className={styles.selectionIndicator}>
                  {selectedPlaylistId === playlist.id && (
                    <Check size={14} strokeWidth={3} />
                  )}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <button
          type="button"
          className={styles.createNew}
          onClick={onCreateNewPlaylist}
        >
          <Plus size={20} />
          Create new playlist
        </button>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancelBtn}
            onClick={closeModal}
          >
            Cancel
          </button>

          <button
            type="submit"
            className={styles.addBtn}
            disabled={!selectedPlaylistId}
          >
            Add
          </button>
        </div>
      </form>
    </dialog>
  );
}

export default AddToPlaylistModal;
