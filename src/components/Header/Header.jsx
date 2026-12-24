import { Search, ListMusic } from "lucide-react";
import UserIcon from "../UserIcon/UserIcon";
import styles from "./Header.module.css";

const activeStyle = {
  backgroundColor: "#78e8c9",
  color: "#10131b",
};

const inactiveStyle = {
  backgroundColor: "transparent",
  color: "#f4f6fc",
};

function Header({
  handleActivePage,
  activePage,
  isLoggedIn,
  handleLogin,
  handleLogOut,
  userData,
}) {
  return (
    <header className={styles.header}>
      <div className={styles["top-row"]}>
        <div className={styles.brand}>
          <img
            className={styles["logo-img"]}
            src="/assets/loopvio-mark.svg"
            alt=""
          />
          <h1 className={styles.h1}>
            Loop<span>vio</span>
          </h1>
        </div>

        <UserIcon
          isLoggedIn={isLoggedIn}
          handleLogin={handleLogin}
          handleLogOut={handleLogOut}
          userData={userData}
        />
      </div>

      <div className={styles["btn-group"]}>
        <button
          onClick={() => handleActivePage("search")}
          style={activePage === "search" ? activeStyle : inactiveStyle}
        >
          <Search size={18} />
          Search
        </button>
        <button
          onClick={() => handleActivePage("playlist")}
          style={activePage === "playlist" ? activeStyle : inactiveStyle}
        >
          <ListMusic size={18} />
          Playlists
        </button>
      </div>
    </header>
  );
}

export default Header;
