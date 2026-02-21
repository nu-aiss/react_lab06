import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section>
      <h1>Welcome to the Student Portal</h1>
      <p>Use the navigation to explore pages.</p>

      <ul>
        <li>
          <Link to="/courses">Go to Courses</Link>
        </li>
        <li>
          <Link to="/about">Go to About</Link>
        </li>
      </ul>
    </section>
  );
}