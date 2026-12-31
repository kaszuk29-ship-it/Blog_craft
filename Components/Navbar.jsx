import { Link } from "react-router-dom";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Blog feed", path: "/blog-feed" },
  { label: "About", path: "/about" },
  { label: "Posts", path: "/posts" },
];

function Navbar() {
  return (
    <nav>
      <Link to="/">
        <h2>Blog craft</h2>
      </Link>

      <ul>
        {navLinks.map((link) => (
          <li key={link.label}>
            <Link to={link.path}>{link.label}</Link>
          </li>
        ))}
      </ul>

      <Link to="/sign-in">Sign in</Link>
    </nav>
  );
}

export default Navbar;