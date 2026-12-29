import AppContainer from "../App.container";
import styles from "./App.module.css";
import Header from "./components/Header/Header";
import Searchbar from "./components/SearchBar/Searchbar";
import SearchResults from "./components/SearchResults/SearchResults";
import Playlist from "./components/PlayList/Playlist";

function App({
  handleActivePage,
  activePage,
  isLoggedIn,
  handleLogin,
  handleLogOut,
  userData,
  updateSearchInput,
  searchInput,
  clearSearchInput,
  searchData,
  playlistData,
  handleCreatePlaylist,
}) {
  return (
    <>
      <Header
        handleActivePage={handleActivePage}
        activePage={activePage}
        isLoggedIn={isLoggedIn}
        handleLogin={handleLogin}
        handleLogOut={handleLogOut}
        userData={userData}
      />
      <main className={styles.main}>
        <div
          className={`${styles["search-page"]} ${activePage !== "search" ? styles.hidden : ""}`}
        >
          <Searchbar
            updateSearchInput={updateSearchInput}
            searchInput={searchInput}
            clearSearchInput={clearSearchInput}
          />
          <SearchResults
            searchData={searchData}
            isLoggedIn={isLoggedIn}
            handleLogin={handleLogin}
          />
        </div>
        <div
          className={`${styles["playlist-page"]} ${activePage !== "playlist" ? styles.hidden : ""}`}
        >
          <Playlist
            playlistData={playlistData}
            handleCreatePlaylist={handleCreatePlaylist}
            handleLogin={handleLogin}
            isLoggedIn={isLoggedIn}
          />
        </div>
      </main>
    </>
  );
}

export default App;
