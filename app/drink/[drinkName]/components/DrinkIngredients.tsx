type Ingredient = {
  name: string;
  measure: string | null;
};

interface DrinkIngredientsProps {
  ingredients: Ingredient[];
}

export function DrinkIngredients({ ingredients }: DrinkIngredientsProps) {
  return (
    <section className='glass rounded-3xl p-6 md:p-8'>
      <div className='mb-6 flex items-baseline justify-between'>
        <h2 className='font-display text-2xl text-white'>Ingredients</h2>
        <span className='text-sm text-gray-500'>{ingredients.length} items</span>
      </div>
      <ul className='divide-y divide-white/5'>
        {ingredients.map((ingredient, index) => (
          <li key={index} className='flex items-baseline justify-between gap-4 py-3'>
            <span className='text-white'>{ingredient.name}</span>
            {ingredient.measure && (
              <span className='whitespace-nowrap text-sm text-amber-200/80'>
                {ingredient.measure.trim()}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
