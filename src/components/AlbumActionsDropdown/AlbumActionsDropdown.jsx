import { useEffect, useRef, useState } from "react";
import {
  EllipsisVertical,
  ListPlus,
  ListMusic,
  ExternalLink,
} from "lucide-react";
import styles from "./AlbumActionsDropdown.module.css";

function AlbumActionsDropdown({ album, onAddToPlaylist, onViewTracks }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (!dropdownRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function handleAddAlbum() {
    setIsOpen(false);
    onAddToPlaylist(album);
  }

  function handleViewTracks() {
    setIsOpen(false);
    onViewTracks(album);
  }

  return (
    <div className={styles.wrapper} ref={dropdownRef}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={`Actions for ${album.name}`}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <EllipsisVertical size={18} />
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          <button type="button" onClick={handleAddAlbum}>
            <ListPlus size={18} />
            Add album to playlist
          </button>

          <button type="button" onClick={handleViewTracks}>
            <ListMusic size={18} />
            View album tracks
          </button>

          <a
            href={`https://open.spotify.com/album/${album.id}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
          >
            <ExternalLink size={18} />
            Open in Spotify
          </a>
        </div>
      )}
    </div>
  );
}

export default AlbumActionsDropdown;
