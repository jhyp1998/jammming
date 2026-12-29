import { ArrowLeft, Plus, Music2, ListPlus } from "lucide-react";
import styles from "./AlbumTrackList.module.css";

function AlbumTrackList({ album, onBack, onAddAlbum, onAddTrack }) {
  // Temporary tracks for the UI-only commit.
  const tracks = Array.from(
    { length: Math.min(album.tracks || 5, 5) },
    (_, index) => ({
      id: `${album.id}-preview-${index + 1}`,
      name: `Track ${index + 1}`,
      artist: album.artist,
      image: album.image,
      type: "track",
      duration: "--:--",
    }),
  );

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

        <div className={styles.trackList}>
          {tracks.map((track, index) => (
            <div className={styles.trackRow} key={track.id}>
              <span className={styles.trackNumber}>{index + 1}</span>

              <div className={styles.trackDetails}>
                <h4>{track.name}</h4>
                <p>{track.artist}</p>
              </div>

              <span className={styles.duration}>{track.duration}</span>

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

        <p className={styles.previewNote}>
          Placeholder tracks — actual songs will load from Spotify when we
          implement the API integration.
        </p>
      </div>
    </section>
  );
}

export default AlbumTrackList;
