import { useNavigate } from 'react-router-dom';

export default function MealCards({ meals = [] }) {
  const navigate = useNavigate();

  return (
    <div id="mealCards">
      {meals.map((meal) => (
        <div
          key={meal.idMeal}
          className="meals-cards"
          onClick={() => navigate(`/meal/${meal.idMeal}`)}
        >
          <div className="image">
            <img src={meal.strMealThumb} alt={meal.strMeal} />
          </div>
          <div className="title">{meal.strMeal}</div>
        </div>
      ))}
    </div>
  );
}
