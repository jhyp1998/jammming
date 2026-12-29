import { Music2, X } from "lucide-react";
import styles from "./CreatePlaylistModal.module.css";

function CreatePlaylistModal({ dialogRef, handleCreatePlaylist }) {
  function closeModal() {
    dialogRef.current?.close();
  }

  function submitModal(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const form = {
      name: formData.get("name"),
      description: formData.get("description"),
      isPublic: !formData.has("private"),
    };

    handleCreatePlaylist(form);
    closeModal();
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-labelledby="create-playlist-title"
    >
      <div className={styles.header}>
        <div className={styles.heading}>
          <div className={styles["header-icon"]}>
            <Music2 size={22} />
          </div>
          <h2 id="create-playlist-title">Create Playlist</h2>
        </div>

        <button
          type="button"
          className={styles["close-btn"]}
          onClick={closeModal}
          aria-label="Close modal"
        >
          <X size={22} />
        </button>
      </div>

      <form className={styles.form} onSubmit={submitModal}>
        <div className={styles.field}>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder=" "
            minLength={1}
            maxLength={100}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="description">Description (optional)</label>
          <textarea
            name="description"
            id="description"
            placeholder=" "
            maxLength={300}
            rows={3}
          ></textarea>
        </div>

        <div className={styles["visibility-field"]}>
          <p className={styles["visibility-heading"]}>Playlist visibility</p>

          <div className={styles.visibility}>
            <span>Public</span>

            <label className={styles.switch}>
              <input
                type="checkbox"
                name="private"
                role="switch"
                aria-label="Private playlist"
              />
              <span className={styles.track}></span>
            </label>

            <span>Private</span>
          </div>
        </div>

        <div className={styles.actions}>
          <button type="button" onClick={closeModal}>
            Cancel
          </button>
          <button type="submit">Create Playlist</button>
        </div>
      </form>
    </dialog>
  );
}

export default CreatePlaylistModal;
