import { useRef, useState } from "react";
import { Music2 } from "lucide-react";
import styles from "./SearchResults.module.css";
import AddToPlaylistModal from "../AddToPlaylistModal/AddToPlaylistModal";
import AlbumActionsDropdown from "../AlbumActionsDropdown/AlbumActionsDropdown";
import AlbumTrackList from "../AlbumTrackList/AlbumTrackList";
import CreatePlaylistModal from "../CreatePlaylistModal/CreatePlaylistModal";
import MediaCard from "../MediaCard/MediaCard";

function SearchResults({
  searchData,
  playlistData,
  isLoggedIn,
  handleLogin,
  selectedAlbum,
  setSelectedAlbum,
  handleAddTracksToPlaylist,
  handleCreateAndAddTracks,
  handleLoadAlbumTracks,
}) {
  const dialogRef = useRef(null);
  const createDialogRef = useRef(null);

  const [selectedItem, setSelectedItem] = useState(null);
  const [albumTracks, setAlbumTracks] = useState([]);
  const [albumLoading, setAlbumLoading] = useState(false);
  const [albumError, setAlbumError] = useState(false);

  async function openAlbum(album) {
    setSelectedAlbum(album);
    setAlbumTracks([]);
    setAlbumLoading(true);
    setAlbumError(false);

    const tracks = await handleLoadAlbumTracks(album);

    if (tracks === null) {
      setAlbumError(true);
    } else {
      setAlbumTracks(tracks);
    }

    setAlbumLoading(false);
  }

  function openAddModal(item) {
    setSelectedItem(item);
    dialogRef.current.showModal();
  }

  function openCreatePlaylistModal() {
    dialogRef.current.close();
    createDialogRef.current.showModal();
  }

  function handleCreateFromSearch(playlistDetails) {
    if (!selectedItem) return;

    return handleCreateAndAddTracks(playlistDetails, selectedItem);
  }

  function handleAdd(playlistId) {
    if (!selectedItem) return;

    return handleAddTracksToPlaylist(playlistId, selectedItem);
  }

  const result = searchData.map((item) => {
    if (item.type === "track") {
      return (
        <MediaCard
          key={item.id}
          item={item}
          subtitle={`${item.artist} • Song`}
          duration={item.duration}
          onAdd={openAddModal}
        />
      );
    }

    return (
      <MediaCard
        key={item.id}
        item={item}
        subtitle={`${item.artist} • Album (${item.tracks})`}
        onOpen={() => openAlbum(item)}
        action={
          <AlbumActionsDropdown
            album={item}
            onAddToPlaylist={openAddModal}
            onViewTracks={openAlbum}
          />
        }
      />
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
        onAdd={handleAdd}
        onCreateNewPlaylist={openCreatePlaylistModal}
      />
      <CreatePlaylistModal
        dialogRef={createDialogRef}
        handleCreatePlaylist={handleCreateFromSearch}
      />

      {selectedAlbum ? (
        <AlbumTrackList
          album={selectedAlbum}
          tracks={albumTracks}
          isLoading={albumLoading}
          hasError={albumError}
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
