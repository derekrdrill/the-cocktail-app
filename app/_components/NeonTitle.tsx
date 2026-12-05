type NeonTitleProps = {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

export function NeonTitle({ size = 'lg', className = '' }: NeonTitleProps) {
  const sizeClasses = {
    sm: 'text-4xl',
    md: 'text-6xl',
    lg: 'text-7xl',
  };

  return (
    <h1 className={`neon-font neon-glow ${sizeClasses[size]} ${className}`}>Cocktail Finder</h1>
  );
}
