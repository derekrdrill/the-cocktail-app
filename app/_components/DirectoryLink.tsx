import Link from 'next/link';
import { BookOpen } from 'lucide-react';

type DirectoryLinkProps = {
  variant?: 'default' | 'compact' | 'gradient';
  className?: string;
  showIcon?: boolean;
  iconSize?: number;
  label?: string;
};

export function DirectoryLink({
  variant = 'default',
  className = '',
  showIcon = true,
  iconSize = 16,
  label = 'Directory',
}: DirectoryLinkProps) {
  const variants = {
    default:
      'px-4 py-2 bg-amber-400 hover:bg-amber-300 text-ink rounded-full transition-colors duration-200 text-sm font-medium',
    compact:
      'px-3 py-1.5 text-gray-400 hover:text-amber-300 rounded-full transition-colors duration-200 text-sm',
    gradient: 'px-6 py-3 glass glass-hover text-white rounded-full text-base font-medium',
  };

  return (
    <Link
      href='/drinks/directory'
      className={`focus-ring group inline-flex items-center gap-2 ${variants[variant]} ${className}`}
    >
      {showIcon && (
        <BookOpen
          size={iconSize}
          className='transition-transform duration-300 group-hover:scale-110'
        />
      )}
      {label}
    </Link>
  );
}
