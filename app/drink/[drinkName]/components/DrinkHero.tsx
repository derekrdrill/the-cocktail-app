import { DifficultyChip } from '@/app/_components/DifficultyChip';
import { Cocktail } from '@/types/types';

type DrinkHeroProps = {
  drinkName: string;
  imageUrl: string;
  glassType: string;
  alcoholic: string;
  difficulty: Cocktail['difficulty'];
};

export function DrinkHero({
  drinkName,
  imageUrl,
  glassType,
  alcoholic,
  difficulty,
}: DrinkHeroProps) {
  return (
    <section className='relative overflow-hidden'>
      <img
        src={imageUrl}
        alt=''
        aria-hidden
        className='absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-3xl'
      />
      <div className='absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/70 to-ink' />
      <div className='container relative mx-auto max-w-6xl px-6 py-10 md:py-16'>
        <div className='flex flex-col items-center gap-8 md:flex-row md:items-end md:gap-12'>
          <img
            src={imageUrl}
            alt={drinkName}
            className='aspect-square w-56 flex-shrink-0 rounded-3xl object-cover shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/10 md:w-72'
          />
          <div className='text-center md:pb-2 md:text-left'>
            <p className='eyebrow mb-3'>{alcoholic}</p>
            <h1 className='font-display text-4xl leading-[1.05] text-white md:text-6xl'>
              {drinkName}
            </h1>
            <div className='mt-5 flex flex-wrap items-center justify-center gap-2 md:justify-start'>
              <span className='glass rounded-full px-3 py-1 text-xs font-medium text-gray-200'>
                {glassType}
              </span>
              <DifficultyChip difficulty={difficulty} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
