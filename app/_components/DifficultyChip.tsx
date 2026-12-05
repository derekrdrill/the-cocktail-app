import { Cocktail } from '@/types/types';

type DifficultyChipProps = {
  difficulty: Cocktail['difficulty'];
};

function getDifficultyColor(difficulty: Cocktail['difficulty']): string {
  switch (difficulty) {
    case 'Beginner':
      return 'border-emerald-400/40 bg-emerald-950/70 text-emerald-200';
    case 'Intermediate':
      return 'border-amber-400/40 bg-amber-950/70 text-amber-200';
    case 'Advanced':
      return 'border-rose-400/40 bg-rose-950/70 text-rose-200';
  }
}
export function DifficultyChip({ difficulty }: DifficultyChipProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium backdrop-blur-md ${getDifficultyColor(difficulty)}`}
    >
      {difficulty}
    </span>
  );
}
