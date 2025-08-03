import { useState, useEffect } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    document.body.className = dark ? "dark" : "light";
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button className={dark ? "dark" : "light"} onClick={() => setDark(!dark)}>
      {dark ? "Light theme" : "Dark theme"}
    </button>
  );
}
