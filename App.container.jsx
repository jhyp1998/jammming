import { useState, useEffect } from "react";
import App from "./src/App";
import generateCodeVerifier from "./src/services/spotifyPkce";
import { spotifyAuth } from "./src/services/spotifyAuth";

function AppContainer() {
  const [activePage, setActivePage] = useState("search");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // This runs when spotify auth returns a code param
  // TODO: Error handling / - spotifyAuth.js
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");

    if (code) {
      window.history.replaceState({}, "", window.location.pathname);

      // We have received an authorisation code from Spotify.
      const verifier = sessionStorage.getItem("code_verifier");

      const body = new URLSearchParams({
        grant_type: "authorization_code",
        code: code,
        redirect_uri: "http://127.0.0.1:5173",
        client_id: import.meta.env.VITE_SPOTIFY_CLIENT_ID,
        code_verifier: verifier,
      });

      const getResult = async () => {
        const data = await spotifyAuth(body);

        if (data.success === false) {
          console.error(data.status, data.message);
          return;
        }

        sessionStorage.setItem("access_token", data.access_token);
        sessionStorage.setItem(
          "expires_at",
          String(Date.now() + data.expires_in * 1000),
        );
        setIsLoggedIn(true);
      };

      getResult();
    }
  }, []);

  // Check session storage for a valid & not expired access token
  useEffect(() => {
    const token = sessionStorage.getItem("access_token");
    const expiresAt = Number(sessionStorage.getItem("expires_at"));

    if (token && expiresAt > Date.now()) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleActivePage = (activePage) => {
    setActivePage(activePage);
  };

  const handleLogin = async () => {
    const result = await generateCodeVerifier();

    sessionStorage.setItem("code_verifier", result.verifier);

    const url = `https://accounts.spotify.com/authorize?client_id=${import.meta.env.VITE_SPOTIFY_CLIENT_ID}&response_type=code&redirect_uri=${encodeURIComponent("http://127.0.0.1:5173")}&code_challenge_method=S256&code_challenge=${result.challenge}`;

    window.location.assign(url);
  };

  const handleLogOut = () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("expires_at");
    sessionStorage.removeItem("code_verifier");
    setIsLoggedIn(false);
  };

  return (
    <App
      handleActivePage={handleActivePage}
      activePage={activePage}
      isLoggedIn={isLoggedIn}
      handleLogin={handleLogin}
      handleLogOut={handleLogOut}
    />
  );
}

export default AppContainer;
