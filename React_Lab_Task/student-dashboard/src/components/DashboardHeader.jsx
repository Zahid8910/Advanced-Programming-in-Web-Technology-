import PropTypes from "prop-types";

export default function DashboardHeader({ title, tagline }) {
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
        </nav>
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
};
