import PropTypes from "prop-types";

export default function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <label className="search-control">
      <span>Search students</span>
      <input
        type="search"
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search by name or major"
      />
    </label>
  );
}

SearchBar.propTypes = {
  searchQuery: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
};
