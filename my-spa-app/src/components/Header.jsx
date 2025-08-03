import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/Сontacts">contacts</Link> <Link to="/about">about</Link>{" "}
      </nav>
      <ThemeToggle />
    </header>
  );
}
