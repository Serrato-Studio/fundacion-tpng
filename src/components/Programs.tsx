import {
  Palette,
  Music,
  Plane,
  HandHeart,
  BookOpen,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Programs() {
  const programs = [
    {
      icon: Palette,
      title: 'Manualidades y Arte',
      description:
        'Talleres de expresión artística que estimulan la creatividad y motricidad.',
    },
    {
      icon: Music,
      title: 'Danzas y Música',
      description:
        'Actividades musicales y de baile que promueven la alegría y el bienestar.',
    },
    {
      icon: Plane,
      title: 'Viajes Culturales',
      description:
        'Excursiones que enriquecen el conocimiento y fortalecen lazos comunitarios.',
    },
    {
      icon: HandHeart,
      title: 'Acompañamiento Social',
      description:
        'Apoyo a personas en situación de vulnerabilidad y enfermedad.',
    },
    {
      icon: BookOpen,
      title: 'Programas Educativos',
      description:
        'Formación en valores, habilidades y conocimientos para todas las edades.',
    },
    {
      icon: Users,
      title: 'Integración Comunitaria',
      description:
        'Espacios de encuentro que combaten el aislamiento y la soledad.',
    },
  ];

  const renderActivitiesLabel = () => (
    <p
      className={cn(
        'text-sm font-medium uppercase tracking-widest text-muted-foreground'
      )}
    >
      Programas y Actividades
    </p>
  );

  const renderActivitiesHeading = () => (
    <h2
      className={cn(
        'mt-4 font-serif text-3xl font-medium md:text-4xl text-balance'
      )}
    >
      Actividades que transforman vidas
    </h2>
  );

  const renderActivitiesDescription = () => (
    <p className={cn('mt-6 leading-relaxed text-muted-foreground text-pretty')}>
      Desarrollamos programas integrales que atienden las necesidades
      culturales, educativas, recreativas y sociales de nuestra comunidad,
      siempre con un enfoque humano y cercano.
    </p>
  );

  const renderProgramItem = (program) => {
    const Icon = program.icon;
    return (
      <div className={cn('flex gap-4')}>
        <div
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10'
          )}
        >
          <Icon className={cn('size-5 text-primary')} />
        </div>
        <div>
          <h3 className={cn('font-medium')}>{program.title}</h3>
          <p
            className={cn('mt-1 text-sm leading-relaxed text-muted-foreground')}
          >
            {program.description}
          </p>
        </div>
      </div>
    );
  };

  const renderProgramsGrid = () => (
    <div className={cn('mt-12 grid gap-8 sm:grid-cols-2')}>
      {programs.map((program) => (
        <div key={program.title}>{renderProgramItem(program)}</div>
      ))}
    </div>
  );

  const renderActivitiesContentSection = () => (
    <div>
      {renderActivitiesLabel()}
      {renderActivitiesHeading()}
      {renderActivitiesDescription()}
      {renderProgramsGrid()}
    </div>
  );

  const renderActivitiesImageSection = () => (
    <div
      className={cn(
        'relative aspect-4/5 overflow-hidden rounded-lg lg:aspect-auto'
      )}
    >
      <img
        src="/images/programs-community.webp"
        alt="Taller de manualidades con adultos mayores"
        className={cn('h-full w-full object-cover')}
      />
    </div>
  );

  return (
    <section id="programas" className={cn('bg-muted py-24 md:py-32')}>
      <div className={cn('mx-auto max-w-6xl px-4 md:px-6')}>
        <div className={cn('grid gap-16 lg:grid-cols-2 lg:gap-24')}>
          {renderActivitiesContentSection()}
          {renderActivitiesImageSection()}
        </div>
      </div>
    </section>
  );
}
