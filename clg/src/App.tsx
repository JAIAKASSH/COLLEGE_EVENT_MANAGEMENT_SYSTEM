import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { UserDashboard } from './components/user/UserDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { QRScanner } from './components/QRScanner';
import { Toaster } from './components/ui/sonner';

type View = 'login' | 'user' | 'admin' | 'scanner';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('login');

  const handleLogin = (role: 'user' | 'admin') => {
    setCurrentView(role);
  };

  const handleLogout = () => {
    setCurrentView('login');
  };

  return (
    <div className="dark size-full">
      {currentView === 'login' && <LoginPage onLogin={handleLogin} />}
      {currentView === 'user' && <UserDashboard onLogout={handleLogout} />}
      {currentView === 'admin' && <AdminDashboard onLogout={handleLogout} />}
      {currentView === 'scanner' && <QRScanner onBack={() => setCurrentView('admin')} />}
      <Toaster />
    </div>
  );
}
