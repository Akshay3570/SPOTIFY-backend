import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="state-box">
      <h1>Page not found</h1>
      <p>The page you opened does not exist.</p>
      <Link className="button button-primary" to="/">
        Go home
      </Link>
    </div>
  );
}
