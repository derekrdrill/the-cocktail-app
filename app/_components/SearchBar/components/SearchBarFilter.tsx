'use client';

import { useEffect, useRef } from 'react';
import classNames from 'classnames';
import { Check, ChevronDown } from 'lucide-react';

import { useCocktailStore } from '@/store';
import { SearchType } from '@/types/types';

const searchTypeOptions: SearchType[] = ['All', 'Cocktail name', 'Glass types', 'Ingredients'];

export function SearchBarFilter() {
  const searchBarFilterRef = useRef<HTMLDivElement>(null);
  const {
    isSearchTypeMenuOpen,
    searchType,
    setIsSearchTypeMenuOpen,
    setSearchType,
    setSearchQuery,
    setSelections,
  } = useCocktailStore();

  const handleOptionClick = (newSearchType: SearchType) => {
    if (newSearchType !== searchType) {
      setSearchQuery('');
      setSelections([]);
    }
    setSearchType(newSearchType);
    setIsSearchTypeMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchBarFilterRef.current &&
        !searchBarFilterRef.current.contains(event.target as Node)
      ) {
        setIsSearchTypeMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className='relative flex-shrink-0' ref={searchBarFilterRef}>
      <button
        onClick={() => setIsSearchTypeMenuOpen(!isSearchTypeMenuOpen)}
        className='focus-ring flex h-11 w-36 flex-col justify-center rounded-xl bg-white/5 px-3 text-left text-sm text-white transition-colors hover:bg-white/10'
        aria-expanded={isSearchTypeMenuOpen}
      >
        <span className='text-[10px] uppercase tracking-wider text-gray-500'>Search by</span>
        <span className='flex items-center justify-between gap-1'>
          <span className='truncate'>{searchType}</span>
          <ChevronDown
            className={classNames('h-4 w-4 flex-shrink-0 text-gray-400 transition-transform', {
              'rotate-180': isSearchTypeMenuOpen,
            })}
          />
        </span>
      </button>
      {isSearchTypeMenuOpen && (
        <div className='absolute left-0 top-full z-50 mt-2 w-48 rounded-xl border border-white/10 bg-ink-800/95 p-1 shadow-2xl backdrop-blur-xl'>
          {searchTypeOptions.map(option => (
            <button
              key={option}
              onClick={() => handleOptionClick(option)}
              className={classNames(
                'flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-white/5',
                searchType === option ? 'text-amber-300' : 'text-gray-200',
              )}
            >
              {option}
              {searchType === option && <Check className='h-4 w-4' />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
