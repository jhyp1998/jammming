import { ArrowLeft, Music2, ListPlus } from "lucide-react";
import styles from "./AlbumTrackList.module.css";
import MediaCard from "../MediaCard/MediaCard";

function AlbumTrackList({
  album,
  tracks,
  isLoading,
  hasError,
  onBack,
  onAddAlbum,
  onAddTrack,
}) {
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
              <MediaCard
                key={track.id}
                item={track}
                subtitle={track.artist}
                number={index + 1}
                duration={track.duration}
                onAdd={onAddTrack}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default AlbumTrackList;
