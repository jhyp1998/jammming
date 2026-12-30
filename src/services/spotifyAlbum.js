import { spotifyRequest } from "./spotifyRequest";

// Retrieves all tracks belonging to an album, including additional pages.
export async function getSpotifyAlbumTracks(albumId) {
  let url = `https://api.spotify.com/v1/albums/${albumId}/tracks?limit=50`;
  const tracks = [];

  while (url) {
    const data = await spotifyRequest(url);

    if (data.success === false) {
      return data;
    }

    tracks.push(...data.items);
    url = data.next;
  }

  return { items: tracks };
}
