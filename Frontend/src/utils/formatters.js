export function getArtistName(artist) {
  if (!artist) return "Unknown artist";
  return artist.username || artist.email || "Unknown artist";
}
