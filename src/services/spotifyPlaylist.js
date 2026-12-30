import { spotifyRequest } from "./spotifyRequest";

const BASE_URL = "https://api.spotify.com/v1";

// Retrieves the logged-in user's playlists
export async function getSpotifyPlaylist() {
  return spotifyRequest(`${BASE_URL}/me/playlists`);
}

// Creates a new playlist
export async function createSpotifyPlaylist({ name, description, isPublic }) {
  return spotifyRequest(`${BASE_URL}/me/playlists`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      description,
      public: isPublic,
    }),
  });
}

// Adds one or more tracks to an existing playlist
export async function addTracksToPlaylist(playlistId, trackUris) {
  return spotifyRequest(`${BASE_URL}/playlists/${playlistId}/items`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      uris: trackUris,
    }),
  });
}

// Fetches the current item count rather than relying on cached playlist metadata
export async function getSpotifyPlaylistItemCount(playlistId) {
  return spotifyRequest(
    `${BASE_URL}/playlists/${playlistId}/items?fields=total`,
    { cache: "no-store" },
  );
}
