'use client';

import { useParams } from 'next/navigation';
import { useMemo } from 'react';
import { useCocktailData } from '@/hooks/useCocktailData';
import { useCocktailVideoData } from '@/hooks/useCocktailVideoData';
import { Header } from '@/app/_components/Header';
import { PageShell } from '@/app/_components/PageShell';
import { LoadingState } from '@/app/_components/LoadingState';
import { ErrorState } from '@/app/_components/ErrorState';
import { VideoPlayer } from '@/app/_components/VideoPlayer';
import { DrinkHero } from './components/DrinkHero';
import { DrinkIngredients } from './components/DrinkIngredients';
import { DrinkInstructions } from './components/DrinkInstructions';

export default function DrinkPage() {
  const params = useParams();
  const drinkName = decodeURIComponent(params.drinkName as string).replaceAll('-', ' ');
  const { data, isLoading, error } = useCocktailData();

  const drinkDetails = useMemo(() => {
    if (!data) return null;
    return data.cocktailData.find(
      cocktail => cocktail.strDrink.toLowerCase() === drinkName.toLowerCase(),
    );
  }, [data, drinkName]);

  const {
    data: videoData,
    isLoading: isVideoLoading,
    error: videoError,
  } = useCocktailVideoData(drinkDetails?.idDrink ?? '');

  console.log(videoData);

  if (isLoading) {
    return (
      <PageShell>
        <Header />
        <LoadingState message='Loading drink details...' />
      </PageShell>
    );
  }

  if (error || !drinkDetails) {
    return (
      <PageShell>
        <Header />
        <ErrorState
          title='Drink Not Found'
          message="We couldn't find the drink you're looking for. Please try another one."
        />
      </PageShell>
    );
  }

  // Get all ingredients and measures, properly typed
  const ingredients = Array.from({ length: 15 }, (_, i) => i + 1)
    .map(i => ({
      name: drinkDetails[`strIngredient${i}`],
      measure: drinkDetails[`strMeasure${i}`],
    }))
    .filter((ing): ing is { name: string; measure: string | null } => ing.name !== null);

  return (
    <PageShell>
      <Header />
      <DrinkHero
        drinkName={drinkDetails.strDrink}
        imageUrl={drinkDetails.strDrinkThumb}
        glassType={drinkDetails.strGlass}
        alcoholic={drinkDetails.strAlcoholic || 'Alcoholic'}
        difficulty={drinkDetails.difficulty}
      />
      <div className='container mx-auto max-w-6xl px-6 pb-24'>
        <div className='grid gap-6 lg:grid-cols-[2fr_3fr]'>
          <DrinkIngredients ingredients={ingredients} />
          <DrinkInstructions instructions={drinkDetails.strInstructions} />
        </div>
      </div>
    </PageShell>
  );
}
