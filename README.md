# Shopster — React Shopping List App

## Project Description

Shopster is a React shopping list application built with Vite. It demonstrates core React concepts including state management (`useState`), passing data and callback functions via props, and controlled form components.

### Features
- **Dynamic Search**: Filter shopping list items in real time as you type using a controlled search input (`onSearchChange`).
- **Category Filter**: Filter items by category (`All`, `Produce`, `Dairy`, `Dessert`).
- **Add New Items**: Use the controlled `ItemForm` component (`onItemFormSubmit`) to add new items with a name and category to the shopping list.
- **Cart & Dark Mode Toggle**: Mark items as added to cart and switch between light and dark themes.

### Component Tree
```text
App (state: items, isDarkMode)
├── Header
└── ShoppingList (state: selectedCategory, search)
    ├── ItemForm (state: name, category)
    ├── Filter
    └── Item (state: isInCart)
```

## Setup Instructions

1. Navigate into the project directory:
   ```bash
   cd React-Forms-Vite-Lab
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Running Tests

Run the test suite with Vitest:
```bash
npm test
```

To run the tests once without watch mode:
```bash
npm test -- --run
```
