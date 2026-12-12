"use client";

import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useContext(StudentContext);

  return (
    <label className="search-control">
      <span>Search students</span>
      <input
        type="search"
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        placeholder="Search by name or major"
      />
    </label>
  );
}
