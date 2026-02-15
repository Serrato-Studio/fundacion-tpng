import { useState } from 'react';
import { Heart, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import FacebookIcon from '@/assets/icons/FacebookIcon';
import InstagramIcon from '@/assets/icons/InstagramIcon';
import YouTubeIcon from '@/assets/icons/YouTubeIcon';
import TikTokIcon from '@/assets/icons/TikTokIcon';
import DonationModal from '@/components/Donations';

export default function Footer() {
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  const SOCIAL_LINKS = [
    {
      icon: FacebookIcon,
      href: 'https://www.facebook.com/fundacionTNG/',
      label: 'Facebook',
    },
    {
      icon: InstagramIcon,
      href: 'https://instagram.com/fundacioneducativay',
      label: 'Instagram',
    },
    {
      icon: YouTubeIcon,
      href: 'https://www.youtube.com/@orlandoacosta7603',
      label: 'YouTube',
    },
    {
      icon: TikTokIcon,
      href: 'https://www.tiktok.com/@acosta12or',
      label: 'TikTok',
    },
  ];

  const QUICK_LINKS = [
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Actividades', href: '#programas' },
    { label: 'Impacto', href: '#impacto' },
  ];

  const BRAND_DESCRIPTION =
    'Organización sin ánimo de lucro que desde 2009 propende por la ayuda y defensa de derechos de adultos mayores y niños, promoviendo su desarrollo integral mediante iniciativas educativas, sociales y culturales.';

  const renderSocialLinks = () => (
    <div className={cn('space-y-4')}>
      <p
        className={cn(
          'text-xs font-semibold uppercase tracking-wide text-muted-foreground/60'
        )}
      >
        Síguenos
      </p>
      <div className={cn('flex gap-3')}>
        {SOCIAL_LINKS.map((social) => {
          const Icon = social.icon;
          return (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className={cn(
                'group flex h-11 w-11 items-center justify-center rounded-lg bg-muted hover:bg-primary transition-colors duration-300'
              )}
            >
              <Icon
                className={cn(
                  'h-5 w-5 group-hover:text-primary-foreground transition-colors'
                )}
              />
            </a>
          );
        })}
      </div>
    </div>
  );

  const renderQuickLinks = () => (
    <div className={cn('space-y-4')}>
      <h3 className={cn('text-sm font-semibold uppercase tracking-wide')}>
        Explorar
      </h3>
      <ul className={cn('space-y-3')}>
        {QUICK_LINKS.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className={cn(
                'text-sm text-muted-foreground hover:text-foreground flex items-center gap-2 group transition-colors'
              )}
            >
              {link.label}
              <ArrowUpRight
                className={cn(
                  'h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity'
                )}
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  const renderBrandSection = () => (
    <div className={cn('lg:col-span-2 space-y-6')}>
      <div>
        <h2 className={cn('text-2xl md:text-3xl font-bold leading-tight')}>
          Fundación Educativa y
          <br />
          Cultural Todo Por Nuestra Gente
        </h2>
      </div>

      <p
        className={cn(
          'text-sm text-muted-foreground/80 leading-relaxed max-w-md'
        )}
      >
        {BRAND_DESCRIPTION}
      </p>

      {renderSocialLinks()}
    </div>
  );

  const renderDonationSection = () => (
    <div className={cn('space-y-4')}>
      <h3 className={cn('text-sm font-semibold uppercase tracking-wide')}>
        Participa
      </h3>
      <p className={cn('text-sm text-muted-foreground/80')}>
        Tu donación hace la diferencia en nuestras comunidades.
      </p>
      <Button
        onClick={() => setIsDonationModalOpen(true)}
        className={cn('cursor-pointer')}
      >
        <Heart className={cn('h-4 w-4 fill-current')} />
        Donar
      </Button>
    </div>
  );

  const renderFooterBottom = () => (
    <div
      className={cn(
        'flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-muted-foreground/60'
      )}
    >
      <p>
        © {currentYear} Fundación Educativa y Cultural Todo Por Nuestra Gente.{' '}
        <span className={cn('hidden sm:inline')}>
          Todos los derechos reservados.
        </span>
      </p>

      <p className={cn('flex items-center gap-1')}>
        Hecho con <Heart className={cn('h-3 w-3 text-primary fill-accent')} />{' '}
        por{' '}
        <a
          href="https://www.linkedin.com/in/anggelserrato"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'hover:text-primary underline underline-offset-2 transition-colors'
          )}
        >
          Ángel Serrato
        </a>
      </p>
    </div>
  );

  return (
    <footer id="contacto" className={cn('bg-muted text-foreground')}>
      <div
        className={cn('container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20')}
      >
        <div className={cn('grid gap-12 md:gap-16 lg:grid-cols-4 mb-12')}>
          {renderBrandSection()}
          {renderQuickLinks()}
          {renderDonationSection()}
        </div>

        <div className={cn('h-px bg-border mb-8')} />

        {renderFooterBottom()}
      </div>

      <DonationModal
        isOpen={isDonationModalOpen}
        onClose={() => setIsDonationModalOpen(false)}
      />
    </footer>
  );
}
