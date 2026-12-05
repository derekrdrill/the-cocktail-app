'use client';

import { useMemo, useEffect } from 'react';
import { useCocktailData } from '@/hooks/useCocktailData';
import { useCocktailStore } from '@/store';
import { Header } from '@/app/_components/Header';
import { PageShell } from '@/app/_components/PageShell';
import { DrinkRow } from './components/DrinkRow';
import { LoadingState } from '@/app/_components/LoadingState';
import { ErrorState } from '@/app/_components/ErrorState';
import { getFilteredDrinks, getSortedDrinks } from './helpers';

export default function DrinksPage() {
  const { data, isLoading, error } = useCocktailData();
  const { activeSearch, sortOption, setTotalResults } = useCocktailStore();

  const filteredAndSortedDrinks = useMemo(() => {
    if (!data?.cocktailData) return [];

    const filteredDrinks = getFilteredDrinks({ drinks: data.cocktailData, activeSearch });
    const filteredAndSortedDrinks = getSortedDrinks({ drinks: filteredDrinks, sortOption });

    return filteredAndSortedDrinks;
  }, [data, activeSearch, sortOption]);

  useEffect(() => {
    setTotalResults(filteredAndSortedDrinks.length);
  }, [filteredAndSortedDrinks.length, setTotalResults]);

  const renderContent = () => {
    if (isLoading) return <LoadingState message='Loading results...' />;

    if (error) {
      return (
        <ErrorState
          title='Error Loading Results'
          message='There was an error loading the search results. Please try again.'
        />
      );
    }

    if (!activeSearch) {
      return (
        <EmptyMessage
          title='Find your next drink'
          message='Use the search bar above to get started.'
        />
      );
    }

    if (filteredAndSortedDrinks.length === 0) {
      return (
        <EmptyMessage
          title='No matches'
          message='Try removing a filter or searching for something else.'
        />
      );
    }

    return (
      <div className='grid grid-cols-1 gap-3'>
        {filteredAndSortedDrinks.map(drink => (
          <DrinkRow key={drink.idDrink} drink={drink} />
        ))}
      </div>
    );
  };

  return (
    <PageShell>
      <Header />
      <div className='container mx-auto max-w-5xl px-4 py-5 sm:py-8'>{renderContent()}</div>
    </PageShell>
  );
}

function EmptyMessage({ title, message }: { title: string; message: string }) {
  return (
    <div className='py-24 text-center'>
      <h2 className='font-display text-3xl text-white'>{title}</h2>
      <p className='mt-2 text-gray-400'>{message}</p>
    </div>
  );
}
