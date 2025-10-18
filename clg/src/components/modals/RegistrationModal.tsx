import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { QRModal } from './QRModal';
import { Calendar, MapPin, CreditCard } from 'lucide-react';
import type { Event } from '../user/HomePage';

interface RegistrationModalProps {
  event: Event;
  open: boolean;
  onClose: () => void;
}

export function RegistrationModal({ event, open, onClose }: RegistrationModalProps) {
  const [step, setStep] = useState<'register' | 'payment' | 'success'>('register');
  const [registrationId, setRegistrationId] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `REG${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    setRegistrationId(id);
    setStep('success');
  };

  const handleClose = () => {
    setStep('register');
    setRegistrationId('');
    onClose();
  };

  if (step === 'success') {
    return <QRModal open={open} onClose={handleClose} registrationId={registrationId} event={event} />;
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {step === 'register' ? 'Register for Event' : 'Payment Details'}
          </DialogTitle>
          <DialogDescription>
            {step === 'register' 
              ? 'Fill in your details to register for this event' 
              : 'Complete your payment to confirm registration'}
          </DialogDescription>
        </DialogHeader>

        {step === 'register' && (
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="bg-muted/50 rounded-lg p-4 space-y-2">
              <h4 className="line-clamp-1">{event.name}</h4>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>{new Date(event.date).toLocaleDateString()} • {event.time}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{event.location}</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input id="fullName" placeholder="John Doe" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="john@college.edu" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="+1 234 567 8900" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="studentId">Student ID</Label>
              <Input id="studentId" placeholder="STU123456" required />
            </div>

            <Button type="submit" className="w-full bg-gradient-to-r from-primary to-secondary">
              Continue to Payment
            </Button>
          </form>
        )}

        {step === 'payment' && (
          <form onSubmit={handlePayment} className="space-y-4">
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4 border border-primary/20">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Registration Fee</span>
                <span className="text-2xl">$25.00</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="cardNumber">Card Number</Label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="cardNumber" placeholder="1234 5678 9012 3456" className="pl-10" required />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiry">Expiry Date</Label>
                <Input id="expiry" placeholder="MM/YY" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvv">CVV</Label>
                <Input id="cvv" placeholder="123" maxLength={3} required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="cardName">Cardholder Name</Label>
              <Input id="cardName" placeholder="John Doe" required />
            </div>

            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => setStep('register')} className="flex-1">
                Back
              </Button>
              <Button type="submit" className="flex-1 bg-gradient-to-r from-primary to-secondary">
                Complete Payment
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
