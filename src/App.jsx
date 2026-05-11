import { useState } from 'react';
import Navbar from './components/Navbar';
import CustomerList from './components/CustomerList';
import LoginForm from './components/LoginForm';

// Root application component
function App() {
  const [activePage, setActivePage] = useState('login');

  return (
    <div className="min-h-screen bg-gray-100">
      {activePage !== 'login' && <Navbar onNavigate={setActivePage} />}
      <main>
        {activePage === 'login' && <LoginForm onSuccess={() => setActivePage('customers')} />}
        {activePage === 'customers' && (
          <div className="max-w-7xl mx-auto px-4 py-10">
            <CustomerList />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
