import PropTypes from "prop-types";

export default function SortControls({ sortOption, onSortChange }) {
  return (
    <label className="sort-control">
      <span>Sort students</span>
      <select
        value={sortOption}
        onChange={(event) => onSortChange(event.target.value)}
      >
        <option value="default">Default order</option>
        <option value="name">Name A-Z</option>
        <option value="gpa">GPA: highest first</option>
      </select>
    </label>
  );
}

SortControls.propTypes = {
  sortOption: PropTypes.oneOf(["default", "name", "gpa"]).isRequired,
  onSortChange: PropTypes.func.isRequired,
};
