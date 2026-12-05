'use client';

import { useCocktailStore } from '@/store';
import { Selection } from '@/types/types';

type SearchBarMenuSectionProps = {
  title: string;
  items: string[];
  type: 'cocktail' | 'glass' | 'ingredient';
  shouldShow: boolean;
};

export function SearchBarMenuSection({
  title,
  items,
  type,
  shouldShow,
}: SearchBarMenuSectionProps) {
  const { setIsSearchMenuOpen, setSearchQuery, setSelections, selections, searchType } =
    useCocktailStore();

  if (!shouldShow || items.length === 0) return null;

  const handleSelection = (value: string) => {
    if (type === 'cocktail') {
      setSearchQuery(value);
      setIsSearchMenuOpen(false);
      return;
    } else {
      setSearchQuery('');
    }

    setIsSearchMenuOpen(false);

    // For glass and ingredient selections (type is now guaranteed to be 'glass' or 'ingredient')
    setSearchQuery('');

    const newSelection: Selection = { type: type as 'glass' | 'ingredient', value };

    // Validate selection limits
    if (type === 'glass') {
      const hasGlass = selections.some(s => s.type === 'glass');
      if (hasGlass) {
        console.log('Only one glass type can be selected');
        return;
      }
    }

    // Only add if not already selected
    if (!selections.some(s => s.type === type && s.value === value)) {
      setSelections([...selections, newSelection]);
    }
  };

  return (
    <div className='border-b border-white/5 p-1 last:border-b-0'>
      {searchType === 'All' && <div className='eyebrow px-3 pt-2 pb-1'>{title}</div>}
      {items.map(item => (
        <button
          key={`${type}-${item}`}
          onClick={() => handleSelection(item)}
          className='w-full rounded-lg px-3 py-2 text-left text-sm text-gray-200 transition-colors hover:bg-white/5 hover:text-white'
        >
          {item}
        </button>
      ))}
    </div>
  );
}
