/* Retrieves all tracks belonging to a Spotify album */
export async function getSpotifyAlbumTracks(albumId) {
  const accessToken = sessionStorage.getItem("access_token");
  let status = null;
  let url = `https://api.spotify.com/v1/albums/${albumId}/tracks?limit=50`;

  const tracks = [];

  try {
    while (url) {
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

      const data = await response.json();

      tracks.push(...data.items);
      url = data.next;
    }

    return { items: tracks };
  } catch (error) {
    return {
      success: false,
      status: status,
      message: error.message,
    };
  }
}
