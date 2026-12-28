import { UserRound, LogOut } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import styles from "./UserIcon.module.css";
import FallbackAvatar from "../FallbackAvatar/FallbackAvatar";

function UserIcon({ isLoggedIn, handleLogin, handleLogOut, userData }) {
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
    <div className={styles.profileWrapper} ref={dropdownRef}>
      <button
        type="button"
        className={styles["user-icon"]}
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        aria-expanded={isDropdownOpen}
        aria-label="Account menu"
      >
        {isLoggedIn && userData ? (
          <div className={styles.avatar}>
            {userData.hasAvatar ? (
              <img src={userData.avatar} alt="" />
            ) : (
              <FallbackAvatar userName={userData.userName} />
            )}
          </div>
        ) : (
          <UserRound size={24} />
        )}
      </button>

      {isDropdownOpen && (
        <div className={styles.dropdown}>
          {isLoggedIn && userData ? (
            <>
              <div className={styles.profileDetails}>
                <div className={styles.avatar}>
                  {userData.hasAvatar ? (
                    <img src={userData.avatar} alt="" />
                  ) : (
                    <FallbackAvatar userName={userData.userName} />
                  )}
                </div>

                <div>
                  <strong>{userData.userName}</strong>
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
  );
}

export default UserIcon;
