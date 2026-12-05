type DrinkInstructionsProps = {
  instructions: string;
};

export function DrinkInstructions({ instructions }: DrinkInstructionsProps) {
  const steps = instructions
    .split(/(?<=[.!?])\s+/)
    .map(step => step.trim())
    .filter(Boolean);

  return (
    <section className='glass rounded-3xl p-6 md:p-8'>
      <h2 className='mb-6 font-display text-2xl text-white'>Method</h2>
      <ol className='space-y-5'>
        {steps.map((step, index) => (
          <li key={index} className='flex gap-4'>
            <span className='flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-amber-400/40 text-xs font-medium text-amber-300'>
              {index + 1}
            </span>
            <p className='pt-0.5 leading-relaxed text-gray-300'>{step}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
