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
    <div className='flex h-7 items-center rounded-full border border-amber-400/30 bg-amber-400/10 pl-3 pr-2 text-sm'>
      <span className='text-amber-100' title={label}>
        {label}
      </span>
      <button
        onClick={() => handleRemoveSelection(selection)}
        className='focus-ring ml-1.5 flex-shrink-0 rounded-full p-0.5 text-amber-200/70 hover:bg-amber-400/20 hover:text-white'
        aria-label={`Remove ${label}`}
      >
        <X className='h-3 w-3' />
      </button>
    </div>
  );
}
