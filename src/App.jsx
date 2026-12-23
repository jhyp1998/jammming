import { useState } from "react";
import styles from "./App.module.css";
import Header from "./components/Header/Header";
import Searchbar from "./components/SearchBar/Searchbar";
import SearchResults from "./components/SearchResults/SearchResults";
import Playlist from "./components/PlayList/Playlist";

function App() {
  const [activePage, setActivePage] = useState("search");

  const handleActivePage = (activePage) => {
    setActivePage(activePage);
  };
  return (
    <>
      <Header handleActivePage={handleActivePage} activePage={activePage} />
      <main className={styles.main}>
        <div
          className={`${styles["search-page"]} ${activePage !== "search" ? styles.hidden : ""}`}
        >
          <Searchbar />
          <SearchResults />
        </div>
        <div
          className={`${styles["playlist-page"]} ${activePage !== "playlist" ? styles.hidden : ""}`}
        >
          <Playlist />
        </div>
      </main>
    </>
  );
}

export default App;
