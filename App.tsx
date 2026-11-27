import React, { useState, useEffect } from 'react';
import { User, View } from './types';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import Teleconsultation from './components/Teleconsultation';
import HealthRecords from './components/HealthRecords';
import HealthAwareness from './components/HealthAwareness';
import { IconLogout, IconChevronLeft, IconMessage, IconEmergency, IconX } from './components/icons';

const App: React.FC = () => {
  // Load user from localStorage if exists
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [view, setView] = useState<View>(View.DASHBOARD);
  const [page, setPage] = useState<'login' | 'register'>('login'); // controls login/register switching
  const [isFeedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [isEmergencyModalOpen, setEmergencyModalOpen] = useState(false);

  // Persist user in localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    setView(View.DASHBOARD);
  };

  const handleRegister = (registeredUser: User) => {
    setUser(registeredUser);
    setView(View.DASHBOARD);
  };

  const handleLogout = () => {
    setUser(null);
    setPage('login'); // go back to login page after logout
  };

  const renderView = () => {
    switch (view) {
      case View.DASHBOARD:
        return user && <Dashboard user={user} setView={setView} />;
      case View.TELECONSULTATION:
        return <Teleconsultation />;
      case View.RECORDS:
        return <HealthRecords />;
      case View.AWARENESS:
        return <HealthAwareness />;
      default:
        return user && <Dashboard user={user} setView={setView} />;
    }
  };

  // Show Login/Register if not logged in
  if (!user) {
    return page === 'login' ? (
      <Login onLogin={handleLogin} onSwitchToRegister={() => setPage('register')} />
    ) : (
      <Register onRegister={handleRegister} onSwitchToLogin={() => setPage('login')} />
    );
  }

  // Header after login
  const Header = () => (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            {view !== View.DASHBOARD && (
              <button
                onClick={() => setView(View.DASHBOARD)}
                className="mr-4 p-2 rounded-full hover:bg-gray-100"
              >
                <IconChevronLeft className="h-6 w-6 text-gray-600" />
              </button>
            )}
            <div className="text-xl font-bold text-teal-600">Rural Health Access</div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setFeedbackModalOpen(true)}
              className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-teal-600"
            >
              <IconMessage className="h-5 w-5" />
              <span className="hidden sm:inline">Feedback</span>
            </button>
            <button
              onClick={() => setEmergencyModalOpen(true)}
              className="flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-700 bg-red-100 px-3 py-1.5 rounded-full"
            >
              <IconEmergency className="h-5 w-5" />
              <span className="hidden sm:inline">Emergency</span>
            </button>
            <div className="flex items-center space-x-3">
              <img className="h-10 w-10 rounded-full" src={user.avatar} alt="User avatar" />
              <div>
                <div className="font-semibold text-gray-800">{user.name}</div>
                <div className="text-xs text-gray-500">{user.role}</div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 rounded-full hover:bg-gray-100"
              aria-label="Logout"
            >
              <IconLogout className="h-6 w-6 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );

  const FeedbackModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Submit Feedback</h2>
          <button onClick={() => setFeedbackModalOpen(false)}>
            <IconX className="w-6 h-6" />
          </button>
        </div>
        <textarea
          className="w-full h-32 p-2 border rounded-md"
          placeholder="Share your experience or suggestions..."
        ></textarea>
        <button className="w-full mt-4 bg-teal-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-700">
          Submit
        </button>
      </div>
    </div>
  );

  const EmergencyModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-8 text-center">
        <IconEmergency className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900">Emergency Contact</h2>
        <p className="text-gray-600 mt-2 mb-6">
          In case of a medical emergency, please call the number below immediately.
        </p>
        <a
          href="tel:108"
          className="text-4xl font-bold text-red-600 block py-4 bg-red-50 rounded-lg border-2 border-red-500"
        >
          108
        </a>
        <p className="text-sm text-gray-500 mt-4">
          This is the national ambulance service number.
        </p>
        <button
          onClick={() => setEmergencyModalOpen(false)}
          className="mt-8 w-full bg-gray-200 py-2 rounded-lg"
        >
          Close
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{renderView()}</div>
      </main>
      {isFeedbackModalOpen && <FeedbackModal />}
      {isEmergencyModalOpen && <EmergencyModal />}
      <footer className="bg-white mt-auto py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Rural Healthcare Access System. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
