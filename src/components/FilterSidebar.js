import React from 'react';
import './FilterSidebar.css';

function FilterSidebar({ filters, setFilters }) {
  const cuisines = ["", "Italian", "Asian", "American", "Mexican", "Mediterranean", "Japanese", "Greek", "Pakistani", "Thai"];
  const difficulties = ["", "Easy", "Medium"];
  const mealTypes = ["", "Breakfast", "Lunch", "Dinner", "Snack", "Dessert", "Side Dish", "Appetizer", "Beverage"];

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="filter-sidebar">
      <h3>Filters</h3>
      
      <div className="filter-group">
        <label>Cuisine</label>
        <select name="cuisine" value={filters.cuisine} onChange={handleChange}>
          {cuisines.map((cuisine, index) => (
            <option key={index} value={cuisine}>{cuisine || "All"}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Difficulty</label>
        <select name="difficulty" value={filters.difficulty} onChange={handleChange}>
          {difficulties.map((diff, index) => (
            <option key={index} value={diff}>{diff || "All"}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Meal Type</label>
        <select name="mealType" value={filters.mealType} onChange={handleChange}>
          {mealTypes.map((type, index) => (
            <option key={index} value={type}>{type || "All"}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default FilterSidebar;
