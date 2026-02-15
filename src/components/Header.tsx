import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Heart } from 'lucide-react';
import { ModeToggle } from '@/components/mode-toggle';
import DonationModal from '@/components/Donations';
import logo from '@/assets/images/logo.svg';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Actividades', href: '#programas' },
  { label: 'Impacto', href: '#impacto' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  const handleDonate = () => {
    setIsMenuOpen(false);
    setIsDonationModalOpen(true);
  };

  const renderHeaderLogo = () => (
    <a
      href="#inicio"
      className={cn(
        'flex items-center gap-3 hover:opacity-80',
        'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-md'
      )}
    >
      <img
        src={logo}
        alt="Fundación Educativa y Cultural Todo Por Nuestra Gente"
        className="h-10 md:h-12 w-auto object-contain"
      />
      <span className="hidden sm:block text-sm font-semibold text-foreground">
        TPNG
      </span>
    </a>
  );

  const renderHeaderNav = () => (
    <nav className={cn('hidden lg:flex items-center gap-8')}>
      {NAV_ITEMS.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className={cn(
            'text-sm font-medium',
            'text-muted-foreground',
            'hover:text-foreground',
            'focus:outline-none focus:ring-2 focus:ring-ring rounded px-2 py-1',
            'dark:text-muted-foreground dark:hover:text-foreground'
          )}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );

  const renderDonateButton = (mobileOnly = false) => (
    <Button
      onClick={handleDonate}
      variant="default"
      className={cn(
        mobileOnly
          ? 'md:hidden w-full mt-4 cursor-pointer'
          : 'hidden md:flex cursor-pointer'
      )}
    >
      <Heart className="h-4 w-4 fill-current" />
      <span className={cn(mobileOnly ? '' : 'hidden sm:inline')}>Donar</span>
    </Button>
  );

  const renderMobileMenuToggle = () => (
    <button
      onClick={() => setIsMenuOpen(!isMenuOpen)}
      className={cn(
        'p-2 rounded-lg md:hidden',
        'text-foreground',
        'hover:bg-muted',
        'focus:outline-none focus:ring-2 focus:ring-ring',
        'dark:hover:bg-muted/80'
      )}
      aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
      aria-expanded={isMenuOpen}
    >
      {isMenuOpen ? (
        <X className="h-6 w-6" aria-hidden="true" />
      ) : (
        <Menu className="h-6 w-6" aria-hidden="true" />
      )}
    </button>
  );

  const renderMobileMenu = () => (
    <div
      className={cn(
        'md:hidden overflow-hidden transition-all duration-300 ease-in-out',
        isMenuOpen
          ? 'max-h-96 opacity-100 visible'
          : 'max-h-0 opacity-0 invisible'
      )}
    >
      <nav
        className={cn(
          'py-4 space-y-1',
          'border-t border-border',
          'bg-background'
        )}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={handleNavClick}
            className={cn(
              'block px-3 py-2 rounded-lg text-sm font-medium',
              'text-muted-foreground',
              'hover:text-foreground hover:bg-muted',
              'focus:outline-none focus:ring-2 focus:ring-ring',
              'dark:text-muted-foreground dark:hover:text-foreground dark:hover:bg-muted/80'
            )}
          >
            {item.label}
          </a>
        ))}
        {renderDonateButton(true)}
      </nav>
    </div>
  );

  const renderHeaderActions = () => (
    <div className={cn('hidden md:flex items-center gap-3')}>
      <ModeToggle />
      {renderDonateButton()}
    </div>
  );

  const renderHeaderMobileControls = () => (
    <div className={cn('flex md:hidden items-center gap-2')}>
      <ModeToggle />
      {renderMobileMenuToggle()}
    </div>
  );

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 w-full',
          'border-b border-border',
          'bg-background/80 backdrop-blur-xl',
          'supports-backdrop-filter:bg-background/60',
          'dark:border-border dark:bg-background/80'
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 md:h-20 items-center justify-between gap-4">
            {renderHeaderLogo()}
            {renderHeaderNav()}
            {renderHeaderActions()}
            {renderHeaderMobileControls()}
          </div>

          {renderMobileMenu()}
        </div>
      </header>

      <DonationModal
        isOpen={isDonationModalOpen}
        onClose={() => setIsDonationModalOpen(false)}
      />
    </>
  );
}
