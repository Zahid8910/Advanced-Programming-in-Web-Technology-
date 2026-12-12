"use client";

import { useContext } from "react";
import PropTypes from "prop-types";
import { StudentContext } from "../context/StudentContext";
import { ThemeContext } from "../context/ThemeContext";

export default function DashboardHeader({ title, tagline }) {
  const { favoriteIds } = useContext(StudentContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className="dashboard-header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="brand-mark" aria-hidden="true">
            S
          </div>
          <div>
            <h1 className="dashboard-title">{title}</h1>
            <p className="dashboard-tagline">{tagline}</p>
          </div>
        </div>
        <nav className="dashboard-nav" aria-label="Main navigation">
          <a href="#overview">Overview</a>
          <a href="#students">Students</a>
          <a href="#courses">Courses</a>
          <span className="favorite-count" aria-live="polite">
            Favorites: <strong>{favoriteIds.length}</strong>
          </span>
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            aria-pressed={theme === "dark"}
            onClick={toggleTheme}
          >
            {theme === "light" ? "Dark mode" : "Light mode"}
          </button>
        </nav>
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
};
