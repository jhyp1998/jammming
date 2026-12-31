export function prepareSearchResults(data, searchInput) {
  const tracks = data.tracks.items.map((track) => ({
    id: track.id,
    name: track.name,
    artist: track.artists[0].name,
    image: track.album.images[1].url,
    duration: track.duration_ms,
    tracks: null,
    type: track.type,
  }));

  const albums = data.albums.items.map((album) => ({
    id: album.id,
    name: album.name,
    artist: album.artists[0].name,
    image: album.images[1].url,
    duration: null,
    tracks: album.total_tracks,
    type: album.type,
  }));

  const query = searchInput.trim().toLowerCase();

  // Scores 0–2 favour title matches, 3–5 artist matches, 6 no match.
  const getRelevanceScore = (item) => {
    const name = item.name.toLowerCase();
    const artist = item.artist.toLowerCase();

    if (name === query) return 0;
    if (name.startsWith(query)) return 1;
    if (name.includes(query)) return 2;
    if (artist === query) return 3;
    if (artist.startsWith(query)) return 4;
    if (artist.includes(query)) return 5;

    return 6;
  };

  // Sort by relevance, then prioritise shorter titles.
  return [...tracks, ...albums].sort((a, b) => {
    return (
      getRelevanceScore(a) - getRelevanceScore(b) ||
      a.name.length - b.name.length
    );
  });
}
