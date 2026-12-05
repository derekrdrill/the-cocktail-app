'use client';

import Link from 'next/link';
import { Cocktail } from '@/types/types';
import { DifficultyChip } from './DifficultyChip';
import { useCocktailStore } from '@/store';

type CocktailCardProps = {
  cocktail: Cocktail;
};

export function CocktailCard({ cocktail }: CocktailCardProps) {
  const { setSelections, setSearchQuery, setSearchType } = useCocktailStore();

  const ingredientCount = Array.from({ length: 15 }, (_, i) => i + 1).filter(
    i => cocktail[`strIngredient${i}`],
  ).length;

  const drinkUrl = `/drink/${cocktail.strDrink.toLowerCase().replaceAll(' ', '-')}`;

  const handleCocktailCardClick = () => {
    setSearchQuery(cocktail.strDrink);
    setSearchType('Cocktail name');
    setSelections([]);
  };

  return (
    <Link
      href={drinkUrl}
      className='focus-ring group block h-full rounded-2xl'
      onClick={handleCocktailCardClick}
    >
      <article className='glass flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 group-hover:-translate-y-1 group-hover:border-white/20 group-hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]'>
        <div className='relative aspect-[4/5] overflow-hidden'>
          <img
            src={cocktail.strDrinkThumb}
            alt={cocktail.strDrink}
            loading='lazy'
            className='h-full w-full object-cover transition-transform duration-700 group-hover:scale-105'
          />
          <div className='absolute inset-0 bg-gradient-to-t from-ink via-ink/60 via-25% to-transparent to-60%' />
          <div className='absolute right-3 top-3'>
            <DifficultyChip difficulty={cocktail.difficulty} />
          </div>
          <div className='absolute inset-x-0 bottom-0 p-5'>
            <h3 className='font-display text-2xl leading-tight text-white'>{cocktail.strDrink}</h3>
            <p className='mt-1.5 text-sm text-gray-300'>
              {cocktail.strGlass}
              <span className='mx-2 text-gray-500'>·</span>
              {ingredientCount} ingredients
            </p>
          </div>
        </div>
      </article>
    </Link>
  );
}
