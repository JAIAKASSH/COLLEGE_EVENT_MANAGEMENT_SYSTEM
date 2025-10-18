import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { CheckCircle2, Download } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import type { Event } from '../user/HomePage';

interface QRModalProps {
  open: boolean;
  onClose: () => void;
  registrationId: string;
  event: Event;
}

export function QRModal({ open, onClose, registrationId, event }: QRModalProps) {
  const qrData = JSON.stringify({
    registrationId,
    eventId: event.id,
    eventName: event.name,
    date: event.date,
  });

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-green-500" />
            </div>
            <DialogTitle className="text-center">Registration Successful!</DialogTitle>
            <DialogDescription className="text-center">
              Your QR code for event entry
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 flex flex-col items-center">
            <QRCodeSVG 
              value={qrData}
              size={200}
              level="H"
              includeMargin={true}
            />
          </div>

          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Registration ID</span>
              <span className="font-mono">{registrationId}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Event</span>
              <span className="text-right line-clamp-1">{event.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Date</span>
              <span>{new Date(event.date).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="space-y-2">
            <Button 
              variant="outline" 
              className="w-full flex items-center gap-2"
              onClick={() => {
                const canvas = document.querySelector('canvas');
                if (canvas) {
                  const url = canvas.toDataURL();
                  const link = document.createElement('a');
                  link.download = `${registrationId}.png`;
                  link.href = url;
                  link.click();
                }
              }}
            >
              <Download className="w-4 h-4" />
              Download QR Code
            </Button>

            <Button 
              onClick={onClose}
              className="w-full bg-gradient-to-r from-primary to-secondary"
            >
              Done
            </Button>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            Please save this QR code. You'll need it for event entry.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
