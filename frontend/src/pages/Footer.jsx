import React from "react";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="w-full border-t border-(--base-border) bg-(--bg-head)/40 py-4 px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-(--text-muted)">
      <p>
        © {new Date().getFullYear()} CoffeeWithCode • Built for long-term mastery
      </p>

      <div className="flex items-center gap-4">
        <Link to="/practice" className="hover:text-white transition">
          Problems
        </Link>
        <Link to="/learn" className="hover:text-white transition">
          Notes
        </Link>
        <Link to="/dashboard" className="hover:text-white transition">
          Dashboard
        </Link>
      </div>
    </footer>
  );
};

export default Footer;