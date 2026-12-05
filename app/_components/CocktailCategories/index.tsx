'use client';

import { useRouter } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { useCocktailStore } from '@/store';
import { CocktailCategory } from '@/types/types';
import { categoryIngredientMap } from '@/constants/constants';

const categories: CocktailCategory[] = [
  {
    name: 'Vodka',
    description: 'Clear, neutral spirits perfect for mixing',
    slug: 'vodka',
    gradient: 'from-sky-400/70',
    glow: 'hover:border-sky-400/40',
  },
  {
    name: 'Rum',
    description: 'From light to dark, perfect for tropical drinks',
    slug: 'rum',
    gradient: 'from-orange-400/70',
    glow: 'hover:border-orange-400/40',
  },
  {
    name: 'Gin',
    description: 'Botanical spirits with complex flavors',
    slug: 'gin',
    gradient: 'from-emerald-400/70',
    glow: 'hover:border-emerald-400/40',
  },
  {
    name: 'Whiskey',
    description: 'Bourbon, Scotch, and more',
    slug: 'whiskey',
    gradient: 'from-amber-400/70',
    glow: 'hover:border-amber-400/40',
  },
  {
    name: 'Tequila',
    description: 'Agave spirits from Mexico',
    slug: 'tequila',
    gradient: 'from-lime-400/70',
    glow: 'hover:border-lime-400/40',
  },
  {
    name: 'Liqueurs',
    description: 'Sweet, flavored spirits for cocktails',
    slug: 'liqueur',
    gradient: 'from-fuchsia-400/70',
    glow: 'hover:border-fuchsia-400/40',
  },
];

export function CocktailCategories() {
  const router = useRouter();
  const { setSearchType, setSelections, setActiveSearch } = useCocktailStore();

  const handleCategoryClick = (e: React.MouseEvent, category: CocktailCategory) => {
    e.preventDefault(); // Prevent the default Link navigation

    // Set search type to Ingredients
    setSearchType('Ingredients');

    // Get ingredients for this category from the constants file
    const ingredients =
      categoryIngredientMap[category.slug as keyof typeof categoryIngredientMap] || [];

    // Create selections for each ingredient
    const selections = ingredients.map(ingredient => ({
      type: 'ingredient' as const,
      value: ingredient,
    }));

    // Set the selections and activate search
    setSelections(selections);
    setActiveSearch();

    // Navigate to results page
    router.push('/drinks');
  };

  return (
    <section>
      <div className='mb-6'>
        <p className='eyebrow mb-2'>Browse by spirit</p>
        <h2 className='font-display text-3xl text-white'>Popular Categories</h2>
      </div>
      <div className='grid gap-4 grid-cols-2 lg:grid-cols-3 xl:grid-cols-6'>
        {categories.map(category => (
          <button
            key={category.slug}
            onClick={e => handleCategoryClick(e, category)}
            className={`focus-ring glass group relative overflow-hidden rounded-2xl p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.07] ${category.glow}`}
          >
            <span
              aria-hidden
              className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r to-transparent ${category.gradient}`}
            />
            <div className='mb-2 flex items-center justify-between'>
              <h3 className='text-lg font-semibold text-white'>{category.name}</h3>
              <ArrowUpRight className='h-4 w-4 text-gray-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white' />
            </div>
            <p className='text-sm leading-relaxed text-gray-400'>{category.description}</p>
          </button>
        ))}
      </div>
    </section>
  );
}
