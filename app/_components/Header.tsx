'use client';

import Link from 'next/link';
import classNames from 'classnames';
import { usePathname } from 'next/navigation';
import { NeonTitle } from './NeonTitle';
import { SearchBar } from './SearchBar';
import { SortBar } from './SortBar';
import { DirectoryLink } from './DirectoryLink';
import { useEffect, useState } from 'react';
import { useCocktailStore } from '@/store';

type HeaderProps = {
  showSearch?: boolean;
};

export function Header({ showSearch = true }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isResultsPage = pathname === '/drinks';
  const isDirectoryPage = pathname === '/drinks/directory';
  const { totalResults, activeSearch } = useCocktailStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={classNames(
        'relative top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 lg:sticky',
        isScrolled ? 'border-white/10 bg-ink/85 py-3' : 'border-transparent bg-ink/60 py-5',
      )}
    >
      <div className='container mx-auto max-w-[2000px] px-4 lg:px-8'>
        <div className='flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8'>
          <div className='flex flex-shrink-0 items-center justify-between gap-4'>
            <Link href='/' className='focus-ring block rounded transition-opacity hover:opacity-80'>
              <NeonTitle
                size='sm'
                className={classNames('!mb-0 origin-left transition-transform duration-300', {
                  'scale-90': isScrolled,
                })}
              />
            </Link>
            {!isDirectoryPage && (
              <DirectoryLink variant='compact' className='lg:hidden' showIcon={false} />
            )}
          </div>
          {showSearch && (
            <div className='w-full lg:max-w-3xl lg:flex-1'>
              <SearchBar isHeader />
            </div>
          )}
          {!isDirectoryPage && (
            <DirectoryLink
              variant='gradient'
              className='hidden !px-4 !py-2 !text-sm lg:inline-flex'
            />
          )}
        </div>
        {isResultsPage && activeSearch && (
          <div className='mt-4 flex items-center justify-between gap-4 border-t border-white/10 pt-3'>
            <p className='flex-shrink-0 text-sm text-gray-400'>
              {totalResults > 0 && (
                <>
                  <span className='font-medium text-white'>{totalResults}</span>{' '}
                  {totalResults === 1 ? 'drink' : 'drinks'}
                </>
              )}
            </p>
            <SortBar />
          </div>
        )}
      </div>
    </header>
  );
}
