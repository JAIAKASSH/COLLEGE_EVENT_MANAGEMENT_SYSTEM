import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Plus, Calendar, MapPin, Users, Edit, Trash2 } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface Event {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  image: string;
  category: string;
  capacity: number;
  registered: number;
  status: 'upcoming' | 'ongoing' | 'completed';
}

const events: Event[] = [
  {
    id: '1',
    name: 'Annual Music Concert 2025',
    date: '2025-11-15',
    time: '6:00 PM',
    location: 'Main Auditorium',
    image: 'https://images.unsplash.com/photo-1719650932798-bda508a2b209?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwY29uY2VydCUyMG11c2ljfGVufDF8fHx8MTc1OTk4OTcwNnww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Music',
    capacity: 500,
    registered: 342,
    status: 'upcoming',
  },
  {
    id: '2',
    name: 'Tech Workshop: AI & ML',
    date: '2025-11-20',
    time: '10:00 AM',
    location: 'Computer Science Lab',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwd29ya3Nob3AlMjBjb2Rpbmd8ZW58MXx8fHwxNzU5OTg5NzA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Technology',
    capacity: 80,
    registered: 67,
    status: 'upcoming',
  },
  {
    id: '3',
    name: 'Inter-College Sports Meet',
    date: '2025-11-25',
    time: '8:00 AM',
    location: 'Sports Complex',
    image: 'https://images.unsplash.com/photo-1759022484952-6b5cab43a99e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjB0b3VybmFtZW50JTIwY29sbGVnZXxlbnwxfHx8fDE3NTk5ODk3MDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Sports',
    capacity: 1000,
    registered: 789,
    status: 'upcoming',
  },
  {
    id: '4',
    name: 'Cultural Fest 2025',
    date: '2025-12-01',
    time: '5:00 PM',
    location: 'Open Air Theatre',
    image: 'https://images.unsplash.com/photo-1709105492643-14a3595e3b31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMGZlc3RpdmFsJTIwcGVyZm9ybWFuY2V8ZW58MXx8fHwxNzU5OTg5NzA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Cultural',
    capacity: 800,
    registered: 623,
    status: 'upcoming',
  },
];

export function EventsView() {
  return (
    <div className="space-y-6">
      <Card className="border-border/50">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle>Event Management</CardTitle>
              <CardDescription>Create and manage campus events</CardDescription>
            </div>
            <Button className="flex items-center gap-2 bg-gradient-to-r from-primary to-secondary">
              <Plus className="w-4 h-4" />
              Create Event
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {events.map((event) => {
              const filledPercentage = (event.registered / event.capacity) * 100;
              return (
                <Card key={event.id} className="overflow-hidden border-border/50 hover:shadow-lg transition-shadow">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="sm:w-40 h-40 relative flex-shrink-0">
                      <ImageWithFallback
                        src={event.image}
                        alt={event.name}
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-2 left-2 bg-primary/90 backdrop-blur-sm">
                        {event.category}
                      </Badge>
                    </div>

                    <div className="flex-1 p-4 pl-0 sm:pr-4">
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <h4 className="line-clamp-1">{event.name}</h4>
                        <Badge variant="outline" className="capitalize">
                          {event.status}
                        </Badge>
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4 text-primary" />
                          <span>
                            {new Date(event.date).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric', 
                              year: 'numeric' 
                            })} • {event.time}
                          </span>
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
                        <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300"
                            style={{ width: `${filledPercentage}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex items-center gap-2">
                          <Edit className="w-4 h-4" />
                          Edit
                        </Button>
                        <Button size="sm" variant="outline" className="flex items-center gap-2 text-destructive hover:text-destructive">
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
