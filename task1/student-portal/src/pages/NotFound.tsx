import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section>
      <h1>404 — Page Not Found</h1>
      <p>Sorry, this page does not exist.</p>
      <Link to="/">Back to Home</Link>
    </section>
  );
}