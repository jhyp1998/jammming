import { useState, useEffect } from "react";
import App from "./src/App";
import generateCodeVerifier from "./src/services/spotifyPkce";
import { spotifyAuth } from "./src/services/spotifyAuth";
import { getSpotifyUserData } from "./src/services/spotifyUserData";
import { spotifySearch } from "./src/services/spotifySearch";
import {
  getSpotifyPlaylist,
  createSpotifyPlaylist,
} from "./src/services/spotifyPlaylist";

function AppContainer() {
  const [activePage, setActivePage] = useState("search");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [searchData, setSearchData] = useState([]);
  const [playlistData, setPlaylistData] = useState([]);

  // This runs when spotify auth returns a code param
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
        redirect_uri: window.location.origin + "/",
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

  // Retrieves user data every time isLoggedIn - state changes if state is true
  useEffect(() => {
    if (!isLoggedIn) return;

    let hasAvatar = false;
    let avatar = null;

    const getUserData = async () => {
      const data = await getSpotifyUserData();

      if (data.success === false) {
        console.error(data.status, data.message);
        return;
      }

      if (data.images.length > 0) {
        hasAvatar = true;
        avatar = data.images[1].url;
      }

      const spotifyUserData = {
        userName: data.display_name,
        hasAvatar: hasAvatar,
        avatar: avatar,
      };

      setUserData(spotifyUserData);
    };

    getUserData();
  }, [isLoggedIn]);

  // Triggers search every time searchInput changes (live search)
  useEffect(() => {
    if (!isLoggedIn || !searchInput.trim()) return;

    const getSearchResult = async () => {
      const data = await spotifySearch(searchInput);

      if (data.success === false) {
        console.error(data.status, data.message);
        return;
      }

      // Create tracks object from the retieved data
      const tracks = data.tracks.items.map((track) => ({
        id: track.id,
        name: track.name,
        artist: track.artists[0].name,
        image: track.album.images[1].url,
        duration: track.duration_ms,
        tracks: null,
        type: track.type,
      }));

      // Create albums object from the retieved data
      const albums = data.albums.items.map((album) => ({
        id: album.id,
        name: album.name,
        artist: album.artists[0].name,
        image: album.images[1].url,
        duration: null,
        tracks: album.total_tracks,
        type: album.type,
      }));

      const query = searchInput.trim().toLowerCase();

      // Assign a relevance score to each result.
      // Lower scores mean better matches:
      // 0 = exact title, 1 = title starts with query, 2 = title contains query.
      // 3–5 = equivalent matches against artist; 6 = no match.
      const getRelevanceScore = (item) => {
        const name = item.name.toLowerCase();
        const artist = item.artist.toLowerCase();

        if (name === query) return 0;
        if (name.startsWith(query)) return 1;
        if (name.includes(query)) return 2;
        if (artist === query) return 3;
        if (artist.startsWith(query)) return 4;
        if (artist.includes(query)) return 5;

        return 6;
      };

      // Combine tracks and albums, then sort by relevance.
      // When relevance is equal, prioritise the shorter title.
      const spotifySearchData = [...tracks, ...albums].sort((a, b) => {
        return (
          getRelevanceScore(a) - getRelevanceScore(b) ||
          a.name.length - b.name.length
        );
      });

      setSearchData(spotifySearchData);
    };

    getSearchResult();
  }, [searchInput, isLoggedIn]);

  // Triggers Playlist update when user logs in
  useEffect(() => {
    if (!isLoggedIn) return;

    getPlayLists();
  }, [isLoggedIn]);

  const getPlayLists = async () => {
    const data = await getSpotifyPlaylist();

    if (data.success === false) {
      console.error(data.status, data.message);
      return;
    }

    const playlists = data.items.map((playlist) => ({
      id: playlist.id,
      name: playlist.name,
      image: playlist.images?.[0]?.url ?? null,
      tracks: playlist.items.total,
      owner: playlist.owner.display_name,
      ownerId: playlist.owner.id,
    }));

    setPlaylistData(playlists);
  };

  const handleCreatePlaylist = async ({ name, description, isPublic }) => {
    const data = await createSpotifyPlaylist({ name, description, isPublic });

    if (data.success === false) {
      console.error(data.status, data.message);
      return;
    }

    await getPlayLists();
  };

  const handleActivePage = (activePage) => {
    setActivePage(activePage);
  };

  const handleLogin = async () => {
    const result = await generateCodeVerifier();

    sessionStorage.setItem("code_verifier", result.verifier);

    const url = `https://accounts.spotify.com/authorize?${new URLSearchParams({
      client_id: import.meta.env.VITE_SPOTIFY_CLIENT_ID,
      response_type: "code",
      redirect_uri: window.location.origin + "/",
      code_challenge_method: "S256",
      code_challenge: result.challenge,
      scope:
        "playlist-read-private playlist-modify-public playlist-modify-private",
    })}`;

    window.location.assign(url);
  };

  // Clears session storage and resets states to handle a full logout
  const handleLogOut = () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("expires_at");
    sessionStorage.removeItem("code_verifier");
    setIsLoggedIn(false);
    setUserData(null);
    setPlaylistData([]);
  };

  // Tracks the SearchBar input field content in a state
  const updateSearchInput = (event) => {
    setSearchInput(event.target.value);
  };

  // Clears SearchBar input
  const clearSearchInput = (event) => {
    event.preventDefault();
    setSearchInput("");
  };

  return (
    <App
      handleActivePage={handleActivePage}
      activePage={activePage}
      isLoggedIn={isLoggedIn}
      handleLogin={handleLogin}
      handleLogOut={handleLogOut}
      userData={userData}
      updateSearchInput={updateSearchInput}
      searchInput={searchInput}
      clearSearchInput={clearSearchInput}
      searchData={searchData}
      playlistData={playlistData}
      handleCreatePlaylist={handleCreatePlaylist}
    />
  );
}

export default AppContainer;
