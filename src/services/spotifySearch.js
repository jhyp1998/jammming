import { spotifyRequest } from "./spotifyRequest";

export async function spotifySearch(userInput) {
  const url = `https://api.spotify.com/v1/search?q=${encodeURIComponent(userInput)}&type=track,album&limit=7`;

  return await spotifyRequest(url);
}
