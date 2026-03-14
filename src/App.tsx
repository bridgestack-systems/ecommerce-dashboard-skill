import { useState, useMemo } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import type { NavSection } from './types';
import { generateOrders } from './data/mockData';
import './index.css';

const orders = generateOrders(120);

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const memoOrders = useMemo(() => orders, []);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar
        active={activeSection}
        onChange={setActiveSection}
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
        <div className="flex-1 overflow-y-auto">
          {activeSection === 'dashboard' && <Dashboard orders={memoOrders} />}
          {activeSection !== 'dashboard' && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <p className="text-5xl font-bold text-gray-200 capitalize">{activeSection}</p>
                <p className="text-gray-400 mt-2 text-sm">This section is coming soon.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
