import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import RecipeCard from './components/RecipeCard';
import FilterSidebar from './components/FilterSidebar';
import recipesData from './data/recipes.json';

function App() {
  const [filters, setFilters] = useState({
    cuisine: '',
    difficulty: '',
    mealType: ''
  });

  const recipes = recipesData.recipes.filter(recipe => {
    return (
      (filters.cuisine === '' || recipe.cuisine === filters.cuisine) &&
      (filters.difficulty === '' || recipe.difficulty === filters.difficulty) &&
      (filters.mealType === '' || recipe.mealType.includes(filters.mealType))
    );
  });

  return (
    <div className="App">
      <Navbar />
      <div className="main-content">
        <FilterSidebar filters={filters} setFilters={setFilters} />
        <div className="recipes-container">
          {recipes.length > 0 ? (
            recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))
          ) : (
            <p>No recipes match your filter.</p>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;
