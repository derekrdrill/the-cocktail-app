'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Cocktail } from '@/types/types';
import { DifficultyChip } from '@/app/_components/DifficultyChip';

type DrinkRowProps = {
  drink: Cocktail;
};

export function DrinkRow({ drink }: DrinkRowProps) {
  const ingredients = Array.from({ length: 15 }, (_, i) => i + 1)
    .map(i => ({
      name: drink[`strIngredient${i}`],
      measure: drink[`strMeasure${i}`],
    }))
    .filter((ing): ing is { name: string; measure: string | null } => ing.name !== null);

  return (
    <Link
      href={`/drink/${drink.strDrink.replaceAll(' ', '-')}`}
      className='focus-ring glass glass-hover group block w-full min-w-0 rounded-2xl'
    >
      <div className='flex items-center gap-4 p-3 sm:gap-6 sm:p-4'>
        <div className='relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl sm:h-28 sm:w-28'>
          <Image
            src={drink.strDrinkThumb}
            alt={drink.strDrink}
            fill
            className='object-cover transition-transform duration-500 group-hover:scale-105'
            sizes='(max-width: 640px) 80px, 112px'
          />
        </div>
        <div className='min-w-0 flex-grow space-y-2 sm:space-y-3'>
          <div>
            <div className='flex flex-wrap items-center gap-x-3 gap-y-1'>
              <h2 className='min-w-0 break-words font-display text-xl text-white sm:text-2xl'>
                {drink.strDrink}
              </h2>
              <DifficultyChip difficulty={drink.difficulty} />
            </div>
            <p className='mt-1 truncate text-xs text-gray-400 sm:text-sm'>
              {drink.strGlass}
              <span className='mx-2 text-gray-600'>·</span>
              {drink.strAlcoholic || 'Alcoholic'}
            </p>
          </div>
          <div className='hidden flex-wrap gap-1.5 sm:flex'>
            {ingredients.map((ingredient, index) => (
              <span
                key={index}
                className='max-w-full truncate rounded-full bg-white/5 px-2.5 py-0.5 text-xs text-gray-300'
              >
                {ingredient.measure && (
                  <span className='text-gray-500'>{ingredient.measure.trim()} </span>
                )}
                {ingredient.name}
              </span>
            ))}
          </div>
          <p className='truncate text-xs text-gray-500 sm:hidden'>
            {ingredients.map(i => i.name).join(', ')}
          </p>
        </div>
        <ChevronRight className='h-5 w-5 flex-shrink-0 text-gray-600 transition-all group-hover:translate-x-0.5 group-hover:text-amber-300' />
      </div>
    </Link>
  );
}
