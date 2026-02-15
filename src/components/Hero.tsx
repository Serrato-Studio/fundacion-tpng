import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function Hero() {
  const overlayOpacityMap = {
    light: 'bg-black/10 dark:bg-black/15',
    medium: 'bg-black/20 dark:bg-black/25',
    dark: 'bg-black/40 dark:bg-black/50',
  };

  const renderHeroBackground = () => (
    <>
      <img
        src="/images/hero-community.webp"
        alt="Comunidad de adultos mayores y niños compartiendo en actividades de la fundación"
        loading="lazy"
        fetchPriority="high"
        className={cn('absolute inset-0 h-full w-full object-cover')}
      />
      <div
        className={cn('absolute inset-0', overlayOpacityMap.medium)}
        aria-hidden="true"
      />
    </>
  );

  const renderHeroTitle = () => (
    <h1
      className={cn(
        'font-serif text-4xl font-medium leading-tight',
        'md:text-5xl lg:text-6xl text-balance',
        'text-white dark:text-white',
        'drop-shadow-lg dark:drop-shadow-lg'
      )}
    >
      Fundación Educativa y Cultural Todo Por Nuestra Gente
    </h1>
  );

  const renderHeroDescription = () => (
    <p
      className={cn(
        'mt-6 text-lg leading-relaxed text-pretty',
        'text-white/90 dark:text-white/85',
        'drop-shadow-md dark:drop-shadow-md'
      )}
    >
      Fundación dedicada a la protección y desarrollo integral de adultos
      mayores y niños a través de la educación, la cultura y los valores
      humanos.
    </p>
  );

  const renderHeroActions = () => (
    <div className={cn('mt-8 flex flex-wrap gap-4')}>
      <Button size="lg" asChild>
        <a href="#programas">Conoce nuestros programas</a>
      </Button>
      <Button variant="secondary" size="lg" asChild>
        <a href="#nosotros">Quiénes somos</a>
      </Button>
    </div>
  );

  const renderHeroContent = () => (
    <div className={cn('max-w-2xl')}>
      {renderHeroTitle()}
      {renderHeroDescription()}
      {renderHeroActions()}
    </div>
  );

  return (
    <section id="inicio" className={cn('relative')}>
      <div className="relative h-[70vh] min-h-128">
        {renderHeroBackground()}
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            {renderHeroContent()}
          </div>
        </div>
      </div>
    </section>
  );
}
