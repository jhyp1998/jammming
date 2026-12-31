import { useState, useEffect, useCallback } from "react";
import App from "./src/App";
import generateCodeVerifier from "./src/services/spotifyPkce";
import { spotifyAuth } from "./src/services/spotifyAuth";
import { getSpotifyUserData } from "./src/services/spotifyUserData";
import { spotifySearch } from "./src/services/spotifySearch";
import {
  getSpotifyPlaylist,
  createSpotifyPlaylist,
  addTracksToPlaylist,
  getSpotifyPlaylistItemCount,
} from "./src/services/spotifyPlaylist";
import { getSpotifyAlbumTracks } from "./src/services/spotifyAlbum";
import { prepareSearchResults } from "./src/utils/prepareSearchResults";
import { preparePlaylist } from "./src/utils/preparePlaylist";

function AppContainer() {
  const [activePage, setActivePage] = useState("search");
  const [userData, setUserData] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [searchData, setSearchData] = useState([]);
  const [playlistData, setPlaylistData] = useState([]);

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const token = sessionStorage.getItem("access_token");
    const expiresAt = Number(sessionStorage.getItem("expires_at"));

    return Boolean(token) && expiresAt > Date.now();
  });

  // Clears session storage and resets user-specific state
  const handleLogOut = useCallback(() => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("expires_at");
    sessionStorage.removeItem("code_verifier");

    setIsLoggedIn(false);
    setUserData(null);
    setPlaylistData([]);
    setSearchData([]);
    setSearchInput("");
  }, []);

  // Shared Spotify API error handling
  const handleSpotifyError = useCallback(
    (error) => {
      if (error.status === 401) {
        handleLogOut();
      } else {
        console.error(error.status, error.message);
      }
    },
    [handleLogOut],
  );

  // This runs when Spotify auth returns a code param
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
          handleSpotifyError(data);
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
  }, [handleSpotifyError]);

  // Retrieves user data when the Spotify session becomes active
  useEffect(() => {
    if (!isLoggedIn) return;

    const getUserData = async () => {
      const data = await getSpotifyUserData();

      if (data.success === false) {
        handleSpotifyError(data);
        return;
      }

      const avatar = data.images?.[0]?.url ?? null;

      const spotifyUserData = {
        userName: data.display_name,
        hasAvatar: Boolean(avatar),
        avatar,
      };

      setUserData(spotifyUserData);
    };

    getUserData();
  }, [isLoggedIn, handleSpotifyError]);

  // Triggers search every time searchInput changes (live search)
  useEffect(() => {
    if (!isLoggedIn || !searchInput.trim()) return;

    const getSearchResult = async () => {
      const data = await spotifySearch(searchInput);

      if (data.success === false) {
        handleSpotifyError(data);
        return;
      }

      setSearchData(prepareSearchResults(data, searchInput));
    };

    getSearchResult();
  }, [searchInput, isLoggedIn, handleSpotifyError]);

  // Retrieves playlists and prepares their data for display
  const getPlayLists = useCallback(async () => {
    const data = await getSpotifyPlaylist();

    if (data.success === false) {
      handleSpotifyError(data);
      return;
    }

    const playlists = await Promise.all(
      data.items.map(async (playlist) => {
        const countData = await getSpotifyPlaylistItemCount(playlist.id);

        if (countData.success === false) {
          handleSpotifyError(countData);

          if (countData.status === 401) return null;
        }

        return preparePlaylist(
          playlist,
          countData.success === false ? playlist.items.total : countData.total,
        );
      }),
    );

    // Don't update playlist state if the session has expired.
    if (playlists.includes(null)) return;

    setPlaylistData(playlists);
  }, [handleSpotifyError]);

  // Refresh playlists when the Spotify session becomes active
  useEffect(() => {
    if (!isLoggedIn) return;

    const loadPlaylists = async () => {
      await getPlayLists();
    };

    loadPlaylists();
  }, [isLoggedIn, getPlayLists]);

  // Handles create playlist functionality
  const handleCreatePlaylist = async ({ name, description, isPublic }) => {
    const data = await createSpotifyPlaylist({ name, description, isPublic });

    if (data.success === false) {
      handleSpotifyError(data);
      return;
    }

    await getPlayLists();
  };

  // Handles adding song(s) to an existing playlist
  const handleAddTracksToPlaylist = async (playlistId, selectedItem) => {
    const trackUris = await getItemTrackUris(selectedItem);

    if (!trackUris?.length) return;

    const data = await addTracksToPlaylist(playlistId, trackUris);

    if (data.success === false) {
      handleSpotifyError(data);
      return;
    }

    setPlaylistData((previous) =>
      previous.map((playlist) =>
        playlist.id === playlistId
          ? {
              ...playlist,
              tracks: playlist.tracks + trackUris.length,
            }
          : playlist,
      ),
    );
  };

  // Handles playlist creation and adding song(s) to it
  const handleCreateAndAddTracks = async (playlistDetails, selectedItem) => {
    const trackUris = await getItemTrackUris(selectedItem);

    if (!trackUris?.length) return;

    const createdPlaylist = await createSpotifyPlaylist(playlistDetails);

    if (createdPlaylist.success === false) {
      handleSpotifyError(createdPlaylist);
      return;
    }

    const result = await addTracksToPlaylist(createdPlaylist.id, trackUris);

    if (result.success === false) {
      handleSpotifyError(result);
      return;
    }

    setPlaylistData((previous) => [
      preparePlaylist(createdPlaylist, trackUris.length),
      ...previous,
    ]);
  };

  // Retrieves and prepares an album's tracks for display
  const handleLoadAlbumTracks = async (album) => {
    const data = await getSpotifyAlbumTracks(album.id);

    if (data.success === false) {
      handleSpotifyError(data);
      return;
    }

    return data.items.map((track) => ({
      id: track.id,
      name: track.name,
      artist: track.artists.map((artist) => artist.name).join(", "),
      image: album.image,
      duration: track.duration_ms,
      type: "track",
    }));
  };

  const handleActivePage = (activePage) => {
    setActivePage(activePage);
  };

  // Handle login functionality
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

  // Automatically log out when the Spotify access token expires.
  useEffect(() => {
    if (!isLoggedIn) return;

    const expiresAt = Number(sessionStorage.getItem("expires_at"));
    const remainingTime = Math.max(0, expiresAt - Date.now());

    const timer = window.setTimeout(handleLogOut, remainingTime);

    return () => window.clearTimeout(timer);
  }, [isLoggedIn, handleLogOut]);

  // Tracks the SearchBar input field content in a state
  const updateSearchInput = (event) => {
    setSearchInput(event.target.value);
  };

  // Clears SearchBar input
  const clearSearchInput = (event) => {
    event.preventDefault();
    setSearchInput("");
  };

  // Converts a song or album into Spotify track URIs
  const getItemTrackUris = async (item) => {
    if (item.type === "track") {
      return [`spotify:track:${item.id}`];
    }

    if (item.type === "album") {
      const data = await getSpotifyAlbumTracks(item.id);

      if (data.success === false) {
        handleSpotifyError(data);
        return;
      }

      return data.items.map((track) => track.uri);
    }

    return null;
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
      handleAddTracksToPlaylist={handleAddTracksToPlaylist}
      handleCreateAndAddTracks={handleCreateAndAddTracks}
      handleLoadAlbumTracks={handleLoadAlbumTracks}
    />
  );
}

export default AppContainer;
