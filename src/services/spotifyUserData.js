import { spotifyRequest } from "./spotifyRequest";

export async function getSpotifyUserData() {
  return await spotifyRequest("https://api.spotify.com/v1/me");
}
