import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const ThemeToggle = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-1 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white transition"
    >
      {darkMode ? "Dark" : "light"}
    </button>
  );
};

export default ThemeToggle;
