import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Calendar, MapPin, QrCode, Ticket } from 'lucide-react';
import { QRModal } from '../modals/QRModal';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface Registration {
  id: string;
  registrationId: string;
  event: {
    id: string;
    name: string;
    date: string;
    time: string;
    location: string;
    image: string;
    category: string;
  };
  paymentStatus: 'paid' | 'pending';
  registeredOn: string;
}

const registrations: Registration[] = [
  {
    id: '1',
    registrationId: 'REGABC123XYZ',
    event: {
      id: '1',
      name: 'Annual Music Concert 2025',
      date: '2025-11-15',
      time: '6:00 PM',
      location: 'Main Auditorium',
      image: 'https://images.unsplash.com/photo-1719650932798-bda508a2b209?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwY29uY2VydCUyMG11c2ljfGVufDF8fHx8MTc1OTk4OTcwNnww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Music',
    },
    paymentStatus: 'paid',
    registeredOn: '2025-10-01',
  },
  {
    id: '2',
    registrationId: 'REGDEF456UVW',
    event: {
      id: '4',
      name: 'Cultural Fest 2025',
      date: '2025-12-01',
      time: '5:00 PM',
      location: 'Open Air Theatre',
      image: 'https://images.unsplash.com/photo-1709105492643-14a3595e3b31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMGZlc3RpdmFsJTIwcGVyZm9ybWFuY2V8ZW58MXx8fHwxNzU5OTg5NzA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Cultural',
    },
    paymentStatus: 'paid',
    registeredOn: '2025-10-03',
  },
];

export function MyRegistrations() {
  const [selectedRegistration, setSelectedRegistration] = useState<Registration | null>(null);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Ticket className="w-8 h-8 text-primary" />
            <h1 className="text-4xl">My Registrations</h1>
          </div>
          <p className="text-muted-foreground">View your registered events and QR codes</p>
        </div>

        {registrations.length > 0 ? (
          <div className="space-y-4">
            {registrations.map((registration) => (
              <Card key={registration.id} className="overflow-hidden hover:shadow-lg transition-shadow border-border/50">
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="md:w-48 h-48 md:h-auto relative">
                      <ImageWithFallback
                        src={registration.event.image}
                        alt={registration.event.name}
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-3 left-3 bg-primary/90 backdrop-blur-sm">
                        {registration.event.category}
                      </Badge>
                    </div>

                    <div className="flex-1 p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-4 mb-4">
                          <h3 className="mb-2">{registration.event.name}</h3>
                          <Badge variant={registration.paymentStatus === 'paid' ? 'default' : 'outline'}>
                            {registration.paymentStatus === 'paid' ? 'Paid' : 'Pending'}
                          </Badge>
                        </div>

                        <div className="space-y-2 mb-4">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4 text-primary" />
                            <span>
                              {new Date(registration.event.date).toLocaleDateString('en-US', { 
                                month: 'short', 
                                day: 'numeric', 
                                year: 'numeric' 
                              })} • {registration.event.time}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="w-4 h-4 text-secondary" />
                            <span>{registration.event.location}</span>
                          </div>
                        </div>

                        <div className="bg-muted/50 rounded-lg p-3 inline-block">
                          <p className="text-xs text-muted-foreground mb-1">Registration ID</p>
                          <code className="text-sm">{registration.registrationId}</code>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <Button
                          onClick={() => setSelectedRegistration(registration)}
                          className="flex items-center gap-2 bg-gradient-to-r from-primary to-secondary"
                        >
                          <QrCode className="w-4 h-4" />
                          View QR Code
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-dashed">
            <CardContent className="py-12 text-center">
              <Ticket className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="mb-2">No Registrations Yet</h3>
              <p className="text-muted-foreground mb-4">
                You haven't registered for any events. Browse events to get started!
              </p>
              <Button>Browse Events</Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* QR Code Modal */}
      {selectedRegistration && (
        <QRModal
          open={!!selectedRegistration}
          onClose={() => setSelectedRegistration(null)}
          registrationId={selectedRegistration.registrationId}
          event={{
            id: selectedRegistration.event.id,
            name: selectedRegistration.event.name,
            date: selectedRegistration.event.date,
            time: selectedRegistration.event.time,
            location: selectedRegistration.event.location,
            image: selectedRegistration.event.image,
            description: '',
            category: selectedRegistration.event.category,
            capacity: 0,
            registered: 0,
          }}
        />
      )}
    </div>
  );
}
