import { Link } from "react-router-dom";
import { Library } from "lucide-react";
import { getArtistName } from "../../utils/formatters";

export default function AlbumCard({ album }) {
  return (
    <Link className="album-card" to={`/albums/${album._id || album.id}`}>
      <div className="album-icon">
        <Library size={28} />
      </div>
      <div>
        <h3>{album.title}</h3>
        <p>{getArtistName(album.artist)}</p>
      </div>
    </Link>
  );
}
