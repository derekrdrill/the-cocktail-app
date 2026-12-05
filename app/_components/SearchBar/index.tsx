'use client';

import classNames from 'classnames';
import { useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

import { useCocktailStore } from '@/store';
import { SearchBarMenu } from './components/SearchBarMenu';
import { SearchBarChips } from './components/SearchBarChips';
import { SearchBarFilter } from './components/SearchBarFilter';

type SearchBarProps = {
  isHeader?: boolean;
};

export function SearchBar({ isHeader }: SearchBarProps) {
  const router = useRouter();
  const searchBarRef = useRef<HTMLDivElement>(null);
  const {
    isSearchMenuOpen,
    isSearchTypeMenuOpen,
    searchQuery,
    selections,
    searchType,
    clearSearchState,
    closeSearchMenu,
    setIsSearchMenuOpen,
    setSearchQuery,
    setActiveSearch,
  } = useCocktailStore();

  const hasSelections = !!selections.length;

  const getPlaceholder = () => {
    if (selections.length > 0 && (searchType === 'Cocktail name' || searchQuery)) {
      return '';
    }

    switch (searchType) {
      case 'Cocktail name':
        return 'Search cocktail names...';
      case 'Glass types':
        return 'Search glass types...';
      case 'Ingredients':
        return 'Search ingredients...';
      default:
        return 'Search cocktails, glasses, or ingredients...';
    }
  };

  const handleSearch = () => {
    setActiveSearch();
    router.push('/drinks');
    setIsSearchMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchBarRef.current && !searchBarRef.current.contains(event.target as Node)) {
        setIsSearchMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle enter key press
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === 'Enter' && !isSearchTypeMenuOpen) {
        handleSearch();
      }
    };

    document.addEventListener('keypress', handleKeyPress);
    return () => document.removeEventListener('keypress', handleKeyPress);
  }, [searchType, searchQuery, selections, isSearchTypeMenuOpen]);

  return (
    <div
      className={classNames('container max-w-3xl mx-auto relative z-50', {
        'py-8': !isHeader,
        'py-0': isHeader,
      })}
      ref={searchBarRef}
    >
      <div className='relative'>
        <div className='glass rounded-2xl shadow-[0_8px_40px_-12px_rgba(0,0,0,0.6)] transition-colors focus-within:border-amber-400/40'>
          <div className='flex flex-col gap-2 p-1.5 sm:flex-row sm:items-center'>
            <div className='flex flex-1 items-center relative min-w-0'>
              <SearchBarFilter />
              <Search className='ml-3 h-4 w-4 flex-shrink-0 text-gray-500' />
              <input
                className='bg-transparent flex-1 h-11 min-w-0 outline-none px-3 text-white placeholder:text-gray-500'
                onChange={e => setSearchQuery(e.target.value)}
                onClick={() => setIsSearchMenuOpen(true)}
                onFocus={() => setIsSearchMenuOpen(true)}
                placeholder={getPlaceholder()}
                value={searchQuery}
                aria-label='Search'
              />
            </div>
            <button
              onClick={handleSearch}
              className='focus-ring bg-amber-400 hover:bg-amber-300 h-11 px-6 rounded-xl text-ink font-semibold transition-colors duration-200 flex items-center justify-center gap-2'
            >
              Search
            </button>
          </div>

          {hasSelections && (
            <div className='relative flex flex-wrap items-center gap-2 border-t border-white/10 px-3 py-2.5 sm:static'>
              <SearchBarChips />
              <button
                onClick={() => {
                  clearSearchState();
                  closeSearchMenu();
                }}
                className='focus-ring ml-auto flex-shrink-0 rounded px-1 py-1.5 text-sm text-gray-400 transition-colors hover:text-white sm:py-0 sm:text-xs'
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {isSearchMenuOpen && !isSearchTypeMenuOpen && <SearchBarMenu />}
      </div>
    </div>
  );
}
