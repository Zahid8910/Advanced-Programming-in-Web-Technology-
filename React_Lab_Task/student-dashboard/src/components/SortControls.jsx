"use client";

import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

export default function SortControls() {
  const { sortOption, setSortOption } = useContext(StudentContext);

  return (
    <label className="sort-control">
      <span>Sort students</span>
      <select
        value={sortOption}
        onChange={(event) => setSortOption(event.target.value)}
      >
        <option value="default">Default order</option>
        <option value="name">Name A-Z</option>
        <option value="gpa">GPA: highest first</option>
      </select>
    </label>
  );
}
