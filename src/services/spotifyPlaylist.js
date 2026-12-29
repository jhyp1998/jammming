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
