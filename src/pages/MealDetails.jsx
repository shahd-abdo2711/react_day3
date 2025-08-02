import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function MealDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => res.json())
      .then((data) => setMeal(data.meals[0]));
  }, [id]);

  if (!meal) return <p>Loading...</p>;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const meas = meal[`strMeasure${i}`];
    if (ing && ing.trim()) ingredients.push(`${ing} - ${meas}`);
  }

  return (
    <div className="meal-detail-page">
      <button onClick={() => navigate(-1)} className="back-button">← Back</button>
      <h2>{meal.strMeal}</h2>
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h3>Ingredients</h3>
      <ul>
        {ingredients.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
      <h3>Instructions</h3>
      <p>{meal.strInstructions}</p>
      {meal.strYoutube && (
        <a href={meal.strYoutube} target="_blank" rel="noopener noreferrer" className="video-link">
          Watch on YouTube
        </a>
      )}
    </div>
  );
}
