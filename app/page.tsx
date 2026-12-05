import { SearchBar } from './_components/SearchBar';
import { CocktailGrid } from './_components/CocktailGrid';
import { CocktailCategories } from './_components/CocktailCategories';
import { AnimatedMartiniPattern } from './_components/AnimatedMartiniPattern';
import { AnimatedMartiniPatternMobile } from './_components/AnimatedMartiniPatternMobile';
import { NeonTitle } from './_components/NeonTitle';
import { PageShell } from './_components/PageShell';
import { DirectoryLink } from './_components/DirectoryLink';

export default function Home() {
  return (
    <PageShell>
      <section className='relative overflow-hidden'>
        <div className='hidden sm:block'>
          <AnimatedMartiniPattern />
        </div>
        <div className='sm:hidden'>
          <AnimatedMartiniPatternMobile />
        </div>
        <div className='container relative mx-auto max-w-[2000px] px-6 pt-20 pb-4 text-center lg:px-8'>
          <NeonTitle className='text-4xl sm:text-5xl' />
          <p className='mt-5 text-lg text-gray-400'>What can I get for you?</p>
        </div>
      </section>
      <div className='container mx-auto max-w-[2000px] px-6 lg:px-8'>
        <SearchBar />
        <div className='-mt-2 mb-16 flex justify-center'>
          <DirectoryLink variant='compact' label='Browse the A–Z directory' />
        </div>
        <div className='flex flex-col gap-20 pb-24'>
          <CocktailCategories />
          <CocktailGrid />
        </div>
      </div>
    </PageShell>
  );
}
