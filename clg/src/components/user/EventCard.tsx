import { Calendar, MapPin, Users } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardFooter } from '../ui/card';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import type { Event } from './HomePage';

interface EventCardProps {
  event: Event;
  onRegister: () => void;
}

export function EventCard({ event, onRegister }: EventCardProps) {
  const filledPercentage = (event.registered / event.capacity) * 100;

  return (
    <Card className="overflow-hidden hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 group border-border/50">
      <div className="relative h-48 overflow-hidden">
        <ImageWithFallback
          src={event.image}
          alt={event.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <Badge className="absolute top-3 right-3 bg-primary/90 backdrop-blur-sm">
          {event.category}
        </Badge>
      </div>

      <CardContent className="p-5">
        <h3 className="mb-3 line-clamp-2 group-hover:text-primary transition-colors">
          {event.name}
        </h3>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {event.description}
        </p>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4 text-primary" />
            <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} • {event.time}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-secondary" />
            <span>{event.location}</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Users className="w-4 h-4 text-accent" />
            <span className="text-muted-foreground">
              {event.registered} / {event.capacity} registered
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300"
              style={{ width: `${filledPercentage}%` }}
            />
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Button 
          onClick={onRegister}
          className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90"
          disabled={event.registered >= event.capacity}
        >
          {event.registered >= event.capacity ? 'Event Full' : 'Register Now'}
        </Button>
      </CardFooter>
    </Card>
  );
}
