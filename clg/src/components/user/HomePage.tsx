import { useState } from 'react';
import { EventCard } from './EventCard';
import { RegistrationModal } from '../modals/RegistrationModal';
import { Sparkles, TrendingUp, Users, Calendar } from 'lucide-react';

export interface Event {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  image: string;
  description: string;
  category: string;
  capacity: number;
  registered: number;
}

const events: Event[] = [
  {
    id: '1',
    name: 'Annual Music Concert 2025',
    date: '2025-11-15',
    time: '6:00 PM',
    location: 'Main Auditorium',
    image: 'https://images.unsplash.com/photo-1719650932798-bda508a2b209?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwY29uY2VydCUyMG11c2ljfGVufDF8fHx8MTc1OTk4OTcwNnww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Join us for an unforgettable evening of live performances',
    category: 'Music',
    capacity: 500,
    registered: 342,
  },
  {
    id: '2',
    name: 'Tech Workshop: AI & ML',
    date: '2025-11-20',
    time: '10:00 AM',
    location: 'Computer Science Lab',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwd29ya3Nob3AlMjBjb2Rpbmd8ZW58MXx8fHwxNzU5OTg5NzA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Learn the fundamentals of artificial intelligence and machine learning',
    category: 'Technology',
    capacity: 80,
    registered: 67,
  },
  {
    id: '3',
    name: 'Inter-College Sports Meet',
    date: '2025-11-25',
    time: '8:00 AM',
    location: 'Sports Complex',
    image: 'https://images.unsplash.com/photo-1759022484952-6b5cab43a99e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjB0b3VybmFtZW50JTIwY29sbGVnZXxlbnwxfHx8fDE3NTk5ODk3MDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Annual sports tournament featuring multiple games and competitions',
    category: 'Sports',
    capacity: 1000,
    registered: 789,
  },
  {
    id: '4',
    name: 'Cultural Fest 2025',
    date: '2025-12-01',
    time: '5:00 PM',
    location: 'Open Air Theatre',
    image: 'https://images.unsplash.com/photo-1709105492643-14a3595e3b31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMGZlc3RpdmFsJTIwcGVyZm9ybWFuY2V8ZW58MXx8fHwxNzU5OTg5NzA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Celebrate diversity with performances from around the world',
    category: 'Cultural',
    capacity: 800,
    registered: 623,
  },
  {
    id: '5',
    name: 'Entrepreneurship Summit',
    date: '2025-12-10',
    time: '9:00 AM',
    location: 'Conference Hall',
    image: 'https://images.unsplash.com/photo-1568983268695-74a04650c8b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHNlbWluYXIlMjBjb25mZXJlbmNlfGVufDF8fHx8MTc1OTkwOTM3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Network with industry leaders and learn about startups',
    category: 'Business',
    capacity: 200,
    registered: 156,
  },
  {
    id: '6',
    name: 'Art Exhibition & Gallery Walk',
    date: '2025-12-15',
    time: '11:00 AM',
    location: 'Arts Building',
    image: 'https://images.unsplash.com/photo-1719398026703-0d3f3d162e51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBleGhpYml0aW9uJTIwZ2FsbGVyeXxlbnwxfHx8fDE3NTk4OTc1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Explore stunning artwork created by talented students',
    category: 'Art',
    capacity: 150,
    registered: 98,
  },
];

export function HomePage() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/20 via-secondary/10 to-transparent">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDk5LCAxMDIsIDI0MSwgMC4xKSIvPjwvZz48L3N2Zz4=')] opacity-40"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary">Discover Amazing Events</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Welcome to Campus Events
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join exciting events, workshops, and activities happening across campus. 
              Register now and be part of something amazing!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="bg-card/50 backdrop-blur-sm rounded-xl p-4 border border-border/50">
                <Calendar className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="text-2xl mb-1">{events.length}</div>
                <div className="text-sm text-muted-foreground">Upcoming Events</div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm rounded-xl p-4 border border-border/50">
                <Users className="w-8 h-8 text-secondary mx-auto mb-2" />
                <div className="text-2xl mb-1">2,500+</div>
                <div className="text-sm text-muted-foreground">Active Students</div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm rounded-xl p-4 border border-border/50">
                <TrendingUp className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className="text-2xl mb-1">95%</div>
                <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl mb-2">Upcoming Events</h2>
            <p className="text-muted-foreground">Register for events that interest you</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard 
              key={event.id} 
              event={event} 
              onRegister={() => setSelectedEvent(event)}
            />
          ))}
        </div>
      </section>

      {/* Registration Modal */}
      {selectedEvent && (
        <RegistrationModal
          event={selectedEvent}
          open={!!selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </div>
  );
}
