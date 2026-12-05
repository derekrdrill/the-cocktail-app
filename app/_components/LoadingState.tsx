'use client';

type LoadingStateProps = {
  message?: string;
};

export function LoadingState({ message = 'Loading...' }: LoadingStateProps) {
  return (
    <div className='flex flex-col items-center justify-center gap-4 py-24 text-gray-400'>
      <span className='h-8 w-8 animate-spin rounded-full border-2 border-white/10 border-t-amber-400' />
      <p className='text-sm'>{message}</p>
    </div>
  );
}
