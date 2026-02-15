import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

export default function DonationModal({ isOpen, onClose }) {
  const renderDonationDescription = () => (
    <p className={cn('text-muted-foreground text-center')}>
      Escanea el código QR con tu app de Nequi para realizar una donación. Cada
      aporte hace la diferencia.
    </p>
  );

  const renderDonationQRCode = () => (
    <div className={cn('flex justify-center')}>
      <img
        src="/donation.webp"
        alt="Código QR Nequi para donaciones"
        className={cn('w-64 h-64 object-contain')}
        draggable={false}
      />
    </div>
  );

  const renderDonationNequiInfo = () => (
    <div className={cn('text-center')}>
      <p className={cn('text-sm font-medium')}>Nequi: Orlando Acosta</p>
      <p className={cn('text-xs text-muted-foreground mt-1')}>
        También puedes buscar nuestro nombre en la app
      </p>
    </div>
  );

  const renderDonationCloseButton = () => (
    <Button onClick={onClose} variant="outline" className={cn('w-full')}>
      Cerrar
    </Button>
  );

  const renderDonationDialogContent = () => (
    <DialogContent className={cn('sm:max-w-md')}>
      <DialogHeader>
        <DialogTitle>Apoya nuestra labor</DialogTitle>
      </DialogHeader>

      <div className={cn('space-y-6')}>
        {renderDonationDescription()}
        {renderDonationQRCode()}
        {renderDonationNequiInfo()}
      </div>

      {renderDonationCloseButton()}
    </DialogContent>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      {renderDonationDialogContent()}
    </Dialog>
  );
}
