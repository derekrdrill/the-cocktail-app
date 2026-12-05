'use client';

import { useCocktailData } from '@/hooks/useCocktailData';
import { CocktailCard } from './CocktailCard';
import { LoadingState } from './LoadingState';
import { ErrorState } from './ErrorState';

export function CocktailGrid() {
  const { data, isLoading, error } = useCocktailData();

  if (isLoading) {
    return <LoadingState message='Mixing up some favorites...' />;
  }

  if (error) {
    return <ErrorState />;
  }

  return (
    <section>
      <div className='mb-6'>
        <p className='eyebrow mb-2'>Tonight&apos;s pours</p>
        <h2 className='font-display text-3xl text-white'>Featured Drinks</h2>
        <p className='mt-2 text-gray-400'>
          A handpicked selection of classic and contemporary cocktails
        </p>
      </div>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'>
        {data?.randomCocktails.map(cocktail => (
          <CocktailCard key={cocktail.idDrink} cocktail={cocktail} />
        ))}
      </div>
    </section>
  );
}
