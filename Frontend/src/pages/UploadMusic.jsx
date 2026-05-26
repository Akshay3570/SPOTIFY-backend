import { useState } from "react";
import { toast } from "react-toastify";
import TextField from "../components/forms/TextField.jsx";
import { uploadMusic } from "../services/musicService";

export default function UploadMusic() {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Song title is required.");
      return;
    }
    if (!file) {
      setError("Choose an audio file to upload.");
      return;
    }

    setSubmitting(true);
    try {
      await uploadMusic({ title, file });
      toast.success("Music uploaded successfully");
      setTitle("");
      setFile(null);
      event.target.reset();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="narrow-page">
      <form className="form-card wide-form" onSubmit={handleSubmit}>
        <div className="form-header">
          <p className="eyebrow">Artist tools</p>
          <h1>Upload Music</h1>
          <p>Add a track to the public music library.</p>
        </div>
        <TextField
          label="Song title"
          name="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Track name"
        />
        <label className="field">
          <span>Audio file</span>
          <input
            type="file"
            accept="audio/*"
            onChange={(event) => setFile(event.target.files?.[0] || null)}
          />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button className="button button-primary full-width" type="submit" disabled={submitting}>
          {submitting ? "Uploading..." : "Upload track"}
        </button>
      </form>
    </div>
  );
}
