const categories = [
  "Beef", "Chicken", "Dessert", "Lamb", "Miscellaneous", "Pasta",
  "Pork", "Seafood", "Side", "Starter", "Vegan", "Vegetarian",
  "Breakfast", "Goat"
];

export default function MealSelector({ value, onChange }) {
  return (
    <div className="meal-explorar">
      <h1><i className="fa-solid fa-bowl-food"></i> Meal Explorer</h1>
      <p>Discover delicious recipes from around the world</p>
      <select className="meal" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Select a category</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
    </div>
  );
}
