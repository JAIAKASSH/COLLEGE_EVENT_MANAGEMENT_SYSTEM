import { useState } from 'react';
import { EventCard } from './EventCard';
import { RegistrationModal } from '../modals/RegistrationModal';
import { Search } from 'lucide-react';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import type { Event } from './HomePage';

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

const categories = ['All', 'Music', 'Technology', 'Sports', 'Cultural', 'Business', 'Art'];

export function EventsPage() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl mb-2">All Events</h1>
          <p className="text-muted-foreground">Browse and register for upcoming events</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                className="cursor-pointer hover:bg-primary/80"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <EventCard 
                key={event.id} 
                event={event} 
                onRegister={() => setSelectedEvent(event)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No events found matching your criteria</p>
          </div>
        )}
      </div>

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
