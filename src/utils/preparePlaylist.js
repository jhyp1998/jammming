export function preparePlaylist(playlist, tracks) {
  return {
    id: playlist.id,
    name: playlist.name,
    image: playlist.images?.[0]?.url ?? null,
    tracks,
    owner: playlist.owner.display_name,
    ownerId: playlist.owner.id,
  };
}
