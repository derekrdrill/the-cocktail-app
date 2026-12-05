type PageShellProps = {
  children: React.ReactNode;
  className?: string;
};

export function PageShell({ children, className = '' }: PageShellProps) {
  return (
    <main className={`relative min-h-screen bg-ink text-white ${className}`}>
      <div
        aria-hidden
        className='pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(251,191,36,0.08),transparent_70%)]'
      />
      <div className='relative'>{children}</div>
    </main>
  );
}
