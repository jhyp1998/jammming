// Retrieves Spotify playlist for the logged in user
export async function getSpotifyPlaylist() {
  const accessToken = sessionStorage.getItem("access_token");
  let status = null;
  const url = "https://api.spotify.com/v1/me/playlists";

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    status = response.status;

    if (!response.ok) {
      throw new Error(`Spotify returned ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    return {
      success: false,
      status: status,
      message: error.message,
    };
  }
}

// Creates Spotify playlist for the logged in user
export async function createSpotifyPlaylist({ name, description, isPublic }) {
  const accessToken = sessionStorage.getItem("access_token");
  let status = null;
  const url = "https://api.spotify.com/v1/me/playlists";

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: name,
        description: description,
        public: isPublic,
      }),
    });

    status = response.status;

    if (!response.ok) {
      throw new Error(`Spotify returned ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    return {
      success: false,
      status: status,
      message: error.message,
    };
  }
}

// Adds Song(s) to playlist for the logged in user
export async function addTracksToPlaylist(playlistId, trackUris) {
  const accessToken = sessionStorage.getItem("access_token");
  let status = null;
  const url = `https://api.spotify.com/v1/playlists/${playlistId}/items`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        uris: trackUris,
      }),
    });

    status = response.status;

    if (!response.ok) {
      throw new Error(`Spotify returned ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    return {
      success: false,
      status: status,
      message: error.message,
    };
  }
}

// Retrieves the actual number of items in a playlist
export async function getSpotifyPlaylistItemCount(playlistId) {
  const accessToken = sessionStorage.getItem("access_token");
  let status = null;
  const url = `https://api.spotify.com/v1/playlists/${playlistId}/items?fields=total`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    });

    status = response.status;

    if (!response.ok) {
      throw new Error(`Spotify returned ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    return {
      success: false,
      status: status,
      message: error.message,
    };
  }
}
