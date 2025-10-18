import { useState } from 'react';
import { HomePage } from './HomePage';
import { MyRegistrations } from './MyRegistrations';
import { Profile } from './Profile';
import { EventsPage } from './EventsPage';
import { GraduationCap, Home, Calendar, Ticket, User, LogOut } from 'lucide-react';
import { Button } from '../ui/button';

interface UserDashboardProps {
  onLogout: () => void;
}

export function UserDashboard({ onLogout }: UserDashboardProps) {
  const [activeTab, setActiveTab] = useState<'home' | 'events' | 'registrations' | 'profile'>('home');

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border/50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Campus Events
              </span>
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-1">
              <Button
                variant={activeTab === 'home' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('home')}
                className="flex items-center gap-2"
              >
                <Home className="w-4 h-4" />
                Home
              </Button>
              <Button
                variant={activeTab === 'events' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('events')}
                className="flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Events
              </Button>
              <Button
                variant={activeTab === 'registrations' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('registrations')}
                className="flex items-center gap-2"
              >
                <Ticket className="w-4 h-4" />
                My Registrations
              </Button>
              <Button
                variant={activeTab === 'profile' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('profile')}
                className="flex items-center gap-2"
              >
                <User className="w-4 h-4" />
                Profile
              </Button>
            </div>

            {/* Logout Button */}
            <Button
              variant="outline"
              onClick={onLogout}
              className="flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex gap-1 pb-3 overflow-x-auto">
            <Button
              variant={activeTab === 'home' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('home')}
            >
              <Home className="w-4 h-4" />
            </Button>
            <Button
              variant={activeTab === 'events' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('events')}
            >
              <Calendar className="w-4 h-4" />
            </Button>
            <Button
              variant={activeTab === 'registrations' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('registrations')}
            >
              <Ticket className="w-4 h-4" />
            </Button>
            <Button
              variant={activeTab === 'profile' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('profile')}
            >
              <User className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {activeTab === 'home' && <HomePage />}
        {activeTab === 'events' && <EventsPage />}
        {activeTab === 'registrations' && <MyRegistrations />}
        {activeTab === 'profile' && <Profile />}
      </main>
    </div>
  );
}
