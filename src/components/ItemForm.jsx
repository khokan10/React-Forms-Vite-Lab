import React, { useState } from "react";
import { v4 as uuid } from "uuid";

// Controlled form component for adding a new item to the shopping list
function ItemForm({ onItemFormSubmit }) {
  // State for each form input field ("Produce" is the first option in the dropdown)
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Produce");

  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleCategoryChange(event) {
    setCategory(event.target.value);
  }

  function handleSubmit(event) {
    // Stop the browser from reloading the page on submit
    event.preventDefault();

    // Build the new item object from our form state
    const newItem = {
      id: uuid(),
      name: name,
      category: category,
    };

    // Pass the new item up to the parent component
    onItemFormSubmit(newItem);

    // Clear the form after submitting
    setName("");
    setCategory("Produce");
  }

  return (
    <form className="NewItem" onSubmit={handleSubmit}>
      <label>
        Name:
        <input
          type="text"
          name="name"
          value={name}
          onChange={handleNameChange}
        />
      </label>

      <label>
        Category:
        <select
          name="category"
          value={category}
          onChange={handleCategoryChange}
        >
          <option value="Produce">Produce</option>
          <option value="Dairy">Dairy</option>
          <option value="Dessert">Dessert</option>
        </select>
      </label>

      <button type="submit">Add to List</button>
    </form>
  );
}

export default ItemForm;