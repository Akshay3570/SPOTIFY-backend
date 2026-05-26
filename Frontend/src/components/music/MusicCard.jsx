import { Music } from "lucide-react";
import { getArtistName } from "../../utils/formatters";

export default function MusicCard({ music }) {
  return (
    <article className="music-card">
      <div className="music-art">
        <Music size={30} />
      </div>
      <div className="music-info">
        <h3>{music.title}</h3>
        <p>{getArtistName(music.artist)}</p>
      </div>
      <audio controls preload="none" src={music.uri || music.url}>
        <track kind="captions" />
      </audio>
    </article>
  );
}
