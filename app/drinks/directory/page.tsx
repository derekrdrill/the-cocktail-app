'use client';

import { useCocktailData } from '@/hooks/useCocktailData';
import Link from 'next/link';
import classNames from 'classnames';
import { Header } from '@/app/_components/Header';
import { PageShell } from '@/app/_components/PageShell';
import { LoadingState } from '@/app/_components/LoadingState';
import { ErrorState } from '@/app/_components/ErrorState';
import { useRef } from 'react';

// Generate array of all letters A-Z
const alphabet = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

export default function DirectoryPage() {
  const { data, isLoading, error } = useCocktailData();
  const letterRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const scrollToLetter = (letter: string) => {
    const element = letterRefs.current[letter];
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (isLoading) {
    return (
      <PageShell>
        <Header showSearch={false} />
        <LoadingState message='Loading the directory...' />
      </PageShell>
    );
  }

  if (error || !data) {
    return (
      <PageShell>
        <Header showSearch={false} />
        <ErrorState />
      </PageShell>
    );
  }

  // Organize cocktails by first letter
  const cocktailsByLetter = alphabet.reduce(
    (acc, letter) => {
      const cocktails = data.cocktailData
        .filter(cocktail => cocktail.strDrink.toUpperCase().startsWith(letter))
        .sort((a, b) => a.strDrink.localeCompare(b.strDrink));
      acc[letter] = cocktails;
      return acc;
    },
    {} as Record<string, typeof data.cocktailData>,
  );

  return (
    <PageShell>
      <Header showSearch={false} />
      <div className='container mx-auto max-w-[2000px] px-6 pb-24 lg:px-8'>
        <div className='py-12 text-center'>
          <p className='eyebrow mb-3'>A to Z</p>
          <h1 className='font-display text-4xl text-white md:text-5xl'>Drinks Directory</h1>
          <p className='mt-3 text-gray-400'>
            Browse the complete collection of {data.cocktailData.length} drinks
          </p>
        </div>

        {/* Jump to navigation */}
        <nav className='sticky top-[72px] z-40 mb-10'>
          <div className='glass mx-auto flex max-w-fit flex-wrap justify-center gap-0.5 rounded-2xl p-1.5 xl:rounded-full'>
            {alphabet.map(letter => {
              const hasCocktails = cocktailsByLetter[letter].length > 0;
              return (
                <button
                  key={letter}
                  onClick={() => scrollToLetter(letter)}
                  disabled={!hasCocktails}
                  className={classNames(
                    'focus-ring flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors',
                    hasCocktails
                      ? 'text-gray-200 hover:bg-amber-400 hover:text-ink'
                      : 'cursor-not-allowed text-gray-600',
                  )}
                  title={
                    hasCocktails ? `Jump to ${letter}` : `No cocktails starting with ${letter}`
                  }
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </nav>

        <div className='grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3'>
          {alphabet.map(letter => {
            const cocktails = cocktailsByLetter[letter];
            if (cocktails.length === 0) return null;

            return (
              <div
                key={letter}
                ref={(el: HTMLDivElement | null) => {
                  letterRefs.current[letter] = el;
                }}
                className='glass scroll-mt-44 rounded-3xl p-6'
              >
                <div className='mb-3 flex items-baseline justify-between border-b border-white/10 pb-3'>
                  <h2 className='font-display text-3xl text-amber-300'>{letter}</h2>
                  <span className='text-xs text-gray-500'>{cocktails.length}</span>
                </div>
                <ul className='-mx-2'>
                  {cocktails.map(cocktail => (
                    <li key={cocktail.idDrink}>
                      <Link
                        href={`/drink/${encodeURIComponent(cocktail.strDrink.replaceAll(' ', '-').toLowerCase())}`}
                        className='focus-ring flex items-baseline justify-between gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-white/5'
                      >
                        <span className='text-white'>{cocktail.strDrink}</span>
                        <span className='truncate text-xs text-gray-500'>{cocktail.strGlass}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
