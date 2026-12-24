export async function spotifyAuth(body) {
  let status = null;

  try {
    const response = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body,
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
