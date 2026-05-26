import AlbumCard from "../components/music/AlbumCard.jsx";
import EmptyState from "../components/common/EmptyState.jsx";
import ErrorState from "../components/common/ErrorState.jsx";
import LoadingState from "../components/common/LoadingState.jsx";
import MusicCard from "../components/music/MusicCard.jsx";
import useAsync from "../hooks/useAsync";
import { getAllAlbums, getAllMusics } from "../services/musicService";

export default function Home() {
  const {
    data,
    loading,
    error,
    refetch,
  } = useAsync(async () => {
    const [musics, albums] = await Promise.all([getAllMusics(), getAllAlbums()]);
    return { musics, albums };
  }, []);

  if (loading) return <LoadingState text="Loading music library..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  const musics = data?.musics || [];
  const albums = data?.albums || [];

  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Music Library</p>
          <h1>Browse songs and albums from your backend.</h1>
          <p>
            Listen to uploaded tracks, open albums, and manage artist-only content after signing in.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <h2>Albums</h2>
          <span>{albums.length} total</span>
        </div>
        {albums.length ? (
          <div className="album-grid">
            {albums.map((album) => (
              <AlbumCard key={album._id || album.id} album={album} />
            ))}
          </div>
        ) : (
          <EmptyState title="No albums yet" message="Albums created by artists will appear here." />
        )}
      </section>

      <section className="content-section">
        <div className="section-heading">
          <h2>Songs</h2>
          <span>{musics.length} total</span>
        </div>
        {musics.length ? (
          <div className="music-grid">
            {musics.map((music) => (
              <MusicCard key={music._id || music.id} music={music} />
            ))}
          </div>
        ) : (
          <EmptyState title="No songs yet" message="Uploaded songs will appear in this list." />
        )}
      </section>
    </div>
  );
}
