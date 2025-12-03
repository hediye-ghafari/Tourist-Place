import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../ui/Button";
import Sidebar from "./Sidebar";
import ThemeToggle from "./ThemeToggle";

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      className="
  min-h-screen
  flex flex-col 
  bg-white text-slate-900        
  dark:bg-slate-900 dark:text-white   
"
    >
      {/* Header */}
      <header
        className="
  bg-slate-100 text-slate-900     
  dark:bg-slate-800 dark:text-white  
  border-b border-slate-300 dark:border-slate-700
"
      >
        <div className="container mx-auto flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-xl flex items-center justify-center text-white font-bold overflow-hidden">
              <img
                src="/public/logo-tourist-place.jpg"
                alt="Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-semibold text-lg">Tourist Place</span>
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className="text-sm text-slate-800 dark:text-slate-200 hover:text-indigo-300 transition"
            >
              محصولات
            </Link>

            <ThemeToggle />
          </nav>

          {/* Hamburger Mobile */}
          <button
            className="md:hidden p-2 rounded-md bg-slate-700/50 dark:bg-slate-800/50"
            onClick={() => setSidebarOpen(true)}
          >
            <span className="block w-6 h-0.5 bg-white mb-1"></span>
            <span className="block w-6 h-0.5 bg-white mb-1"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
          </button>
        </div>
      </header>

      {/* Sidebar Mobile */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <main className="flex-1 container mx-auto py-8">{children}</main>

      {/* Footer */}
      <footer
        className="
            bg-slate-100 text-slate-600       
            dark:bg-slate-900 dark:text-slate-400 
            border-t border-slate-300 dark:border-slate-700
            "
      >
        <div className="container mx-auto py-6 text-sm text-slate-800 dark:text-slate-200 hover:text-indigo-300 flex flex-col md:flex-row justify-between items-center gap-3 md:gap-0">
          <div>developed by hedie⭐</div>
          <div className="flex items-center gap-2">
            <span>Built with React • Tailwind • shadcn ·</span>
            <a
              href="https://github.com/hedie"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1  text-slate-800 dark:text-slate-200 hover:text-indigo-3000 transition"
            >
              <svg
                xmlns="https://github.com/hediye-ghafari/Tourist-Place"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.26.82-.577v-2.234c-3.338.725-4.033-1.61-4.033-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.082-.73.082-.73 1.205.085 1.84 1.24 1.84 1.24 1.07 1.835 2.807 1.305 3.492.997.108-.775.418-1.305.76-1.605-2.665-.304-5.467-1.335-5.467-5.93 0-1.31.467-2.38 1.235-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.51 11.51 0 013-.405c1.02.005 2.045.138 3 .405 2.29-1.552 3.295-1.23 3.295-1.23.654 1.653.243 2.874.12 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.807 5.624-5.48 5.922.43.37.823 1.102.823 2.222v3.293c0 .32.218.694.825.576C20.565 21.796 24 17.3 24 12c0-6.63-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
