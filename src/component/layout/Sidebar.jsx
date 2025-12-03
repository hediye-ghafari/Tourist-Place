import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const Sidebar = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50" onClick={onClose}></div>

      {/* Sidebar */}
      <div className="relative bg-slate-800 dark:bg-slate-900 w-64 p-6 flex flex-col">
        <button className="self-end mb-4 text-white text-2xl" onClick={onClose}>
          &times;
        </button>

        <Link
          to="/"
          className="mb-4 text-white hover:text-indigo-300"
          onClick={onClose}
        >
          محصولات
        </Link>
        <Link
          to="/add"
          className="mb-4 text-white hover:text-indigo-300"
          onClick={onClose}
        >
          افزودن محصول
        </Link>

        <div className="mt-auto">
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
