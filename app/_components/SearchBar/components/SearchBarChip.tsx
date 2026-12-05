'use client';

import { X } from 'lucide-react';
import { Selection } from '@/types/types';

type SearchBarChipProps = {
  label: string;
  selection: Selection;
  handleRemoveSelection: (selectionToRemove: Selection) => void;
};

export function SearchBarChip({ label, selection, handleRemoveSelection }: SearchBarChipProps) {
  return (
    <div className='flex h-8 min-w-0 max-w-full items-center rounded-full border border-amber-400/30 bg-amber-400/10 pl-3 pr-1 text-sm sm:h-7'>
      <span className='truncate text-amber-100' title={label}>
        {label}
      </span>
      <button
        onClick={() => handleRemoveSelection(selection)}
        className='focus-ring ml-1 flex-shrink-0 rounded-full p-1.5 text-amber-200/70 hover:bg-amber-400/20 hover:text-white sm:p-1'
        aria-label={`Remove ${label}`}
      >
        <X className='h-3.5 w-3.5 sm:h-3 sm:w-3' />
      </button>
    </div>
  );
}
