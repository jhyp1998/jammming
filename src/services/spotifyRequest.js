export async function spotifyRequest(url, options = {}) {
  const accessToken = sessionStorage.getItem("access_token");
  let status = null;

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        Authorization: `Bearer ${accessToken}`,
        ...options.headers,
      },
    });

    status = response.status;

    if (!response.ok) {
      throw new Error(`Spotify returned ${response.status}`);
    }

    // A successful request may not contain a response body.
    if (response.status === 204) {
      return null;
    }

    return await response.json();
  } catch (error) {
    return {
      success: false,
      status,
      message: error.message,
    };
  }
}
