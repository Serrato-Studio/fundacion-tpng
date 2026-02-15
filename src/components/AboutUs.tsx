import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

export default function AboutUs() {
  const renderAboutUsLabel = () => (
    <p
      className={cn(
        'text-sm font-medium uppercase tracking-widest text-muted-foreground'
      )}
    >
      Quiénes Somos
    </p>
  );

  const renderAboutUsHeading = () => (
    <h2
      className={cn(
        'mt-4 font-serif text-3xl font-medium md:text-4xl text-balance'
      )}
    >
      Una fundación con propósito social y corazón humano
    </h2>
  );

  const renderAboutUsHeadingSection = () => (
    <div>
      {renderAboutUsLabel()}
      {renderAboutUsHeading()}
    </div>
  );

  const renderAboutUsMainDescription = () => (
    <p
      className={cn(
        'text-lg leading-relaxed text-muted-foreground text-pretty'
      )}
    >
      La Fundación Educativa y Cultural Todo Por Nuestra Gente es una
      organización sin ánimo de lucro establecida en Bogotá D.C., Colombia. Nos
      dedicamos a defender y apoyar a los adultos mayores y niños, promoviendo
      su bienestar moral, cultural, recreativo y material.
    </p>
  );

  const renderAboutUsSecondaryDescription = () => (
    <p className={cn('leading-relaxed text-muted-foreground text-pretty')}>
      Con una duración indefinida y un compromiso permanente, trabajamos para
      construir una sociedad más justa y solidaria, donde cada persona tenga
      acceso a oportunidades de desarrollo integral.
    </p>
  );

  const renderAboutUsContentSection = () => (
    <div className={cn('flex flex-col justify-center')}>
      {renderAboutUsMainDescription()}
      <Separator className={cn('my-8')} />
      {renderAboutUsSecondaryDescription()}
    </div>
  );

  return (
    <section id="nosotros" className={cn('py-24 md:py-32')}>
      <div className={cn('mx-auto max-w-6xl px-4 md:px-6')}>
        <div className={cn('grid gap-16 lg:grid-cols-2 lg:gap-24')}>
          {renderAboutUsHeadingSection()}
          {renderAboutUsContentSection()}
        </div>
      </div>
    </section>
  );
}
