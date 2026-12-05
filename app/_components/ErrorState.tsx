'use client';

import Link from 'next/link';

type ErrorStateProps = {
  title?: string;
  message?: string;
};

export function ErrorState({
  title = 'Error loading cocktails',
  message = 'Please try again later',
}: ErrorStateProps) {
  return (
    <div className='mx-auto flex max-w-md flex-col items-center gap-3 px-4 py-24 text-center'>
      <h2 className='font-display text-3xl text-white'>{title}</h2>
      <p className='text-gray-400'>{message}</p>
      <Link
        href='/'
        className='focus-ring mt-4 rounded-full bg-amber-400 px-5 py-2 text-sm font-medium text-ink transition-colors hover:bg-amber-300'
      >
        Back to home
      </Link>
    </div>
  );
}
