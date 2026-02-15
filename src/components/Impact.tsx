import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ImpactSection() {
  // Configuration
  const testimonials = [
    {
      quote:
        'Gracias a la fundación, mis días tienen un nuevo sentido. Aquí encontré amigos, actividades que me llenan y el cariño que necesitaba.',
      author: 'María Elena, 72 años',
      role: 'Beneficiaria del programa de adultos mayores',
    },
    {
      quote:
        'Hace un año que estoy en las clases de lunes a viernes. La actividad física me ha dado más energía, me siento fuerte y parte de un grupo que realmente se cuida.',
      author: 'Flor Arias, 65 años',
      role: 'Beneficiaria del programa de adultos mayores',
    },
  ];

  const stats = [
    { value: '4000+', label: 'Adultos mayores beneficiados' },
    { value: '200+', label: 'Niños en programas educativos' },
    { value: '17+', label: 'Años de servicio comunitario' },
    { value: '20+', label: 'Actividades mensuales' },
  ];

  const renderImpactImageSection = () => (
    <div
      className={cn(
        'relative aspect-4/5 overflow-hidden rounded-lg lg:aspect-auto'
      )}
    >
      <img
        src="/images/impact-community.webp"
        alt="Actividad cultural de danza con adultos mayores"
        className={cn('h-full w-full object-cover')}
      />
    </div>
  );

  const renderImpactLabel = () => (
    <p
      className={cn(
        'text-sm font-medium uppercase tracking-widest text-muted-foreground'
      )}
    >
      Nuestro Impacto
    </p>
  );

  const renderImpactHeading = () => (
    <h2
      className={cn(
        'mt-4 font-serif text-3xl font-medium md:text-4xl text-balance'
      )}
    >
      Transformando vidas con amor y dedicación
    </h2>
  );

  const renderImpactDescription = () => (
    <p className={cn('mt-6 leading-relaxed text-muted-foreground text-pretty')}>
      Cada día trabajamos para que adultos mayores y niños encuentren en nuestra
      fundación un espacio de crecimiento, alegría y bienestar. Estos son
      algunos testimonios de quienes hacen parte de nuestra comunidad.
    </p>
  );

  const renderTestimonialCard = (testimonial) => (
    <Card className={cn('border-0 shadow-none')}>
      <CardContent className={cn('pt-6')}>
        <Quote className={cn('size-8 text-primary/30')} />
        <blockquote
          className={cn('mt-4 text-lg leading-relaxed text-foreground')}
        >
          {testimonial.quote}
        </blockquote>
        <div className={cn('mt-4')}>
          <p className={cn('font-medium')}>{testimonial.author}</p>
          <p className={cn('text-sm text-muted-foreground')}>
            {testimonial.role}
          </p>
        </div>
      </CardContent>
    </Card>
  );

  const renderTestimonialsGrid = () => (
    <div className={cn('mt-12 grid gap-6')}>
      {testimonials.map((testimonial) => (
        <div key={testimonial.author}>{renderTestimonialCard(testimonial)}</div>
      ))}
    </div>
  );

  const renderImpactContentSection = () => (
    <div>
      {renderImpactLabel()}
      {renderImpactHeading()}
      {renderImpactDescription()}
      {renderTestimonialsGrid()}
    </div>
  );

  const renderStatItem = (stat) => (
    <div className={cn('text-center')}>
      <p className={cn('font-serif text-4xl font-medium text-primary')}>
        {stat.value}
      </p>
      <p className={cn('mt-2 text-sm text-muted-foreground')}>{stat.label}</p>
    </div>
  );

  const renderStatsGrid = () => (
    <div className={cn('mt-24 grid gap-8 sm:grid-cols-2 lg:grid-cols-4')}>
      {stats.map((stat) => (
        <div key={stat.label}>{renderStatItem(stat)}</div>
      ))}
    </div>
  );

  return (
    <section id="impacto" className={cn('py-24 md:py-32')}>
      <div className={cn('mx-auto max-w-6xl px-4 md:px-6')}>
        <div
          className={cn(
            'flex flex-col-reverse gap-16 lg:grid lg:grid-cols-2 lg:gap-24'
          )}
        >
          {renderImpactImageSection()}
          {renderImpactContentSection()}
        </div>

        {renderStatsGrid()}
      </div>
    </section>
  );
}
