import { ArrowLeft, Plus, Music2, ListPlus } from "lucide-react";
import styles from "./AlbumTrackList.module.css";

function AlbumTrackList({
  album,
  tracks,
  isLoading,
  hasError,
  onBack,
  onAddAlbum,
  onAddTrack,
}) {
  function formatDuration(milliseconds) {
    if (milliseconds == null) return "--:--";

    const minutes = Math.floor(milliseconds / 60000);
    const seconds = Math.floor((milliseconds % 60000) / 1000);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  }

  return (
    <section className={styles.albumPage}>
      <button type="button" className={styles.backButton} onClick={onBack}>
        <ArrowLeft size={19} />
        Back to results
      </button>

      <div className={styles.albumHeader}>
        {album.image ? (
          <img className={styles.albumArtwork} src={album.image} alt="" />
        ) : (
          <div className={styles.albumArtworkFallback}>
            <Music2 size={48} />
          </div>
        )}

        <div className={styles.albumInfo}>
          <span className={styles.albumType}>ALBUM</span>
          <h2>{album.name}</h2>
          <p className={styles.artist}>{album.artist}</p>
          <p className={styles.trackCount}>{album.tracks} songs</p>

          <button
            type="button"
            className={styles.addAlbumButton}
            onClick={() => onAddAlbum(album)}
          >
            <ListPlus size={18} />
            Add album to playlist
          </button>
        </div>
      </div>

      <div className={styles.trackSection}>
        <div className={styles.trackHeading}>
          <h3>Tracks</h3>
          <span>{album.tracks} songs</span>
        </div>

        {isLoading ? (
          <p className={styles.status} role="status">
            Loading album tracks...
          </p>
        ) : hasError ? (
          <p className={styles.status} role="alert">
            Unable to load album tracks.
          </p>
        ) : tracks.length === 0 ? (
          <p className={styles.status}>No tracks available.</p>
        ) : (
          <div className={styles.trackList}>
            {tracks.map((track, index) => (
              <div className={styles.trackRow} key={track.id}>
                <span className={styles.trackNumber}>{index + 1}</span>

                {track.image ? (
                  <img className={styles.trackImage} src={track.image} alt="" />
                ) : (
                  <div className={styles.trackImageFallback}>
                    <Music2 size={20} />
                  </div>
                )}

                <div className={styles.trackDetails}>
                  <h4>{track.name}</h4>
                  <p>{track.artist}</p>
                </div>

                <span className={styles.duration}>
                  {formatDuration(track.duration)}
                </span>

                <button
                  type="button"
                  className={styles.addTrackButton}
                  onClick={() => onAddTrack(track)}
                  aria-label={`Add ${track.name} to playlist`}
                >
                  <Plus size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default AlbumTrackList;
