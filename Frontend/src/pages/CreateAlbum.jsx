import { useMemo, useState } from "react";
import { toast } from "react-toastify";
import EmptyState from "../components/common/EmptyState.jsx";
import ErrorState from "../components/common/ErrorState.jsx";
import LoadingState from "../components/common/LoadingState.jsx";
import TextField from "../components/forms/TextField.jsx";
import useAsync from "../hooks/useAsync";
import { useAuth } from "../context/AuthContext.jsx";
import { createAlbum, getAllMusics } from "../services/musicService";
import { getArtistName } from "../utils/formatters";

export default function CreateAlbum() {
  const [title, setTitle] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const { user } = useAuth();
  const { data: musics, loading, error, refetch } = useAsync(getAllMusics, []);

  const artistTracks = useMemo(() => {
    return (musics || []).filter((music) => {
      const artistId = music.artist?._id || music.artist?.id || music.artist;
      return artistId === user?.id;
    });
  }, [musics, user]);

  function toggleMusic(id) {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((musicId) => musicId !== id) : [...current, id]
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) {
      toast.error("Album title is required");
      return;
    }
    if (!selectedIds.length) {
      toast.error("Select at least one song");
      return;
    }

    setSubmitting(true);
    try {
      await createAlbum({ title, musicIds: selectedIds, artistId: user.id });
      toast.success("Album created successfully");
      setTitle("");
      setSelectedIds([]);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <LoadingState text="Loading your songs..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  return (
    <div className="narrow-page">
      <form className="form-card wide-form" onSubmit={handleSubmit}>
        <div className="form-header">
          <p className="eyebrow">Artist tools</p>
          <h1>Create Album</h1>
          <p>Select your uploaded tracks and publish a new album.</p>
        </div>
        <TextField
          label="Album title"
          name="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Album name"
        />
        <div className="field">
          <span>Songs</span>
          {artistTracks.length ? (
            <div className="selection-list">
              {artistTracks.map((music) => {
                const id = music._id || music.id;
                return (
                  <label className="selection-row" key={id}>
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(id)}
                      onChange={() => toggleMusic(id)}
                    />
                    <span>
                      <strong>{music.title}</strong>
                      <small>{getArtistName(music.artist)}</small>
                    </span>
                  </label>
                );
              })}
            </div>
          ) : (
            <EmptyState
              title="No uploaded songs"
              message="Upload music first, then come back to create an album."
            />
          )}
        </div>
        <button
          className="button button-primary full-width"
          type="submit"
          disabled={submitting || !artistTracks.length}
        >
          {submitting ? "Creating..." : "Create album"}
        </button>
      </form>
    </div>
  );
}
