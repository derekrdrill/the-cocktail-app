import { ChevronDown } from 'lucide-react';
import { useCocktailStore } from '@/store';
import { SortOption } from '@/types/types';

const sortOptions: { label: string; value: SortOption }[] = [
  { label: 'Alphabetical (A-Z)', value: 'name-asc' },
  { label: 'Alphabetical (Z-A)', value: 'name-desc' },
  { label: 'Ingredients (Low to High)', value: 'ingredients-asc' },
  { label: 'Ingredients (High to Low)', value: 'ingredients-desc' },
  { label: 'Difficulty (Low to High)', value: 'difficulty-asc' },
  { label: 'Difficulty (High to Low)', value: 'difficulty-desc' },
];

export function SortBar() {
  const { activeSearch, setSortOption, sortOption } = useCocktailStore();

  if (!activeSearch) return null;

  return (
    <label className='flex min-w-0 items-center gap-3'>
      <span className='hidden text-sm text-gray-400 sm:inline'>Sort by</span>
      <span className='relative min-w-0'>
        <select
          value={sortOption}
          onChange={e => setSortOption(e.target.value as SortOption)}
          aria-label='Sort by'
          className='focus-ring glass glass-hover w-full max-w-full cursor-pointer appearance-none truncate rounded-full py-2 pl-4 pr-9 text-base text-white sm:py-1.5 sm:text-sm'
        >
          {sortOptions.map(option => (
            <option key={option.value} value={option.value} className='bg-ink-800'>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className='pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
      </span>
    </label>
  );
}
