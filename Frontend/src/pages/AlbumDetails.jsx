import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ErrorState from "../components/common/ErrorState.jsx";
import LoadingState from "../components/common/LoadingState.jsx";
import EmptyState from "../components/common/EmptyState.jsx";
import MusicCard from "../components/music/MusicCard.jsx";
import useAsync from "../hooks/useAsync";
import { getAlbumById } from "../services/musicService";
import { getArtistName } from "../utils/formatters";

export default function AlbumDetails() {
  const { albumId } = useParams();
  const { data: album, loading, error, refetch } = useAsync(() => getAlbumById(albumId), [albumId]);

  if (loading) return <LoadingState text="Loading album..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  if (!album) return <EmptyState title="Album not found" message="This album is not available." />;

  const musics = album.musics || [];

  return (
    <div className="page-stack">
      <Link className="inline-link" to="/">
        <ArrowLeft size={16} />
        Back to browse
      </Link>
      <section className="hero-panel compact-hero">
        <div>
          <p className="eyebrow">Album</p>
          <h1>{album.title}</h1>
          <p>{getArtistName(album.artist)}</p>
        </div>
      </section>
      <section className="content-section">
        <div className="section-heading">
          <h2>Tracks</h2>
          <span>{musics.length} total</span>
        </div>
        {musics.length ? (
          <div className="music-grid">
            {musics.map((music) => (
              <MusicCard key={music._id || music.id} music={music} />
            ))}
          </div>
        ) : (
          <EmptyState title="No tracks in this album" message="The artist has not added songs yet." />
        )}
      </section>
    </div>
  );
}
