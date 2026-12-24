import { UserRound, Search, ListMusic, LogOut } from "lucide-react";
import { useState, useEffect, useRef } from "react";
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
}) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);

  // Detects clicking outside of the dropdown and closes it
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, []);

  const handleLogout = () => {
    setIsDropdownOpen(false);
    handleLogOut();
  };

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
        <div className={styles.profileWrapper} ref={dropdownRef}>
          <button
            type="button"
            className={styles["user-icon"]}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            aria-expanded={isDropdownOpen}
            aria-label="Account menu"
          >
            <UserRound size={24} />
          </button>

          {isDropdownOpen && (
            <div className={styles.dropdown}>
              {isLoggedIn ? (
                <>
                  <div className={styles.profileDetails}>
                    <div className={styles.avatar}>
                      <UserRound size={22} />
                    </div>

                    <div>
                      <strong>Spotify User</strong>
                      <p>Spotify Account</p>
                    </div>
                  </div>

                  <div className={styles.divider} />

                  <button
                    type="button"
                    className={styles.menuItem}
                    onClick={handleLogout}
                  >
                    <LogOut size={20} />
                    Log Out
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className={styles.menuItem}
                  onClick={handleLogin}
                >
                  <img src="/assets/spotify.svg" alt="" />
                  Connect with Spotify
                </button>
              )}
            </div>
          )}
        </div>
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
