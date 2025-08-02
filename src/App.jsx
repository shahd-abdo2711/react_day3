import { Routes, Route } from 'react-router-dom';
import MealSelector from './components/MealSelector';
import MealCards from './components/MealCards';
import MealDetails from './pages/MealDetails';
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [selectedCategory, setSelectedCategory] = useState(
    localStorage.getItem('selectedCategory') || ''
  );
  const [meals, setMeals] = useState(() => {
    const saved = localStorage.getItem('meals');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (!selectedCategory) return;

    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectedCategory}`)
      .then((res) => res.json())
      .then((data) => {
        setMeals(data.meals || []);
        localStorage.setItem('meals', JSON.stringify(data.meals));
        localStorage.setItem('selectedCategory', selectedCategory);
      });
  }, [selectedCategory]);

  return (
    <div className="container">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <MealSelector value={selectedCategory} onChange={setSelectedCategory} />
              <MealCards meals={meals} />
            </>
          }
        />
        <Route path="/meal/:id" element={<MealDetails />} />
      </Routes>
    </div>
  );
}

export default App;
