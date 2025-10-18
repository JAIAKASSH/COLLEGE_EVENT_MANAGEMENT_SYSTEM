import { useState } from 'react';
import { DashboardView } from './DashboardView';
import { EventsView } from './EventsView';
import { ParticipantsView } from './ParticipantsView';
import { PaymentsView } from './PaymentsView';
import { Button } from '../ui/button';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  DollarSign, 
  LogOut, 
  Menu,
  X,
  Shield
} from 'lucide-react';

interface AdminDashboardProps {
  onLogout: () => void;
}

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeView, setActiveView] = useState<'dashboard' | 'events' | 'participants' | 'payments'>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard' as const, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'events' as const, label: 'Events', icon: Calendar },
    { id: 'participants' as const, label: 'Participants', icon: Users },
    { id: 'payments' as const, label: 'Payments', icon: DollarSign },
  ];

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-card border-r border-border/50
        transform transition-transform duration-200 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center justify-between px-6 border-b border-border/50">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Admin Panel
                </div>
                <div className="text-xs text-muted-foreground">Campus Events</div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <Button
                  key={item.id}
                  variant={isActive ? 'default' : 'ghost'}
                  className="w-full justify-start gap-3"
                  onClick={() => {
                    setActiveView(item.id);
                    setSidebarOpen(false);
                  }}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </Button>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="p-3 border-t border-border/50">
            <Button
              variant="outline"
              className="w-full justify-start gap-3"
              onClick={onLogout}
            >
              <LogOut className="w-5 h-5" />
              Logout
            </Button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-card/50 backdrop-blur-xl border-b border-border/50 flex items-center px-6">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden mr-2"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </Button>
          <h1 className="text-xl">
            {menuItems.find(item => item.id === activeView)?.label}
          </h1>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">
          {activeView === 'dashboard' && <DashboardView />}
          {activeView === 'events' && <EventsView />}
          {activeView === 'participants' && <ParticipantsView />}
          {activeView === 'payments' && <PaymentsView />}
        </main>
      </div>
    </div>
  );
}
