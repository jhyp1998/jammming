import { useRef, useState } from "react";
import styles from "./SearchResults.module.css";
import AddToPlaylistModal from "../AddToPlaylistModal/AddToPlaylistModal";
import AlbumActionsDropdown from "../AlbumActionsDropdown/AlbumActionsDropdown";
import AlbumTrackList from "../AlbumTrackList/AlbumTrackList";
import CreatePlaylistModal from "../CreatePlaylistModal/CreatePlaylistModal";
import MediaCard from "../MediaCard/MediaCard";
import ConnectSpotify from "../ConnectSpotify/ConnectSpotify";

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
      <ConnectSpotify
        description="Connect your Spotify account to discover songs and albums."
        onConnect={handleLogin}
      />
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
