import React from "react";

// Filter component with a controlled search bar and category dropdown
function Filter({ search, onSearchChange, selectedCategory, onCategoryChange }) {
  return (
    <div className="Filter">
      {/* Controlled text input for searching items by name */}
      <input
        type="text"
        name="search"
        placeholder="Search..."
        value={search}
        onChange={onSearchChange}
      />
      {/* Controlled dropdown for filtering items by category */}
      <select
        name="filter"
        value={selectedCategory}
        onChange={onCategoryChange}
      >
        <option value="All">Filter by category</option>
        <option value="Produce">Produce</option>
        <option value="Dairy">Dairy</option>
        <option value="Dessert">Dessert</option>
      </select>
    </div>
  );
}

export default Filter;