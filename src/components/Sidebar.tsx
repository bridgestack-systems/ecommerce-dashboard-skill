import { LayoutDashboard, Package, Users, BarChart3, X, ShoppingCart, Tag, HelpCircle, TrendingUp } from 'lucide-react';
import type { NavSection } from '../types';
import clsx from 'clsx';

interface SidebarProps {
  active: NavSection;
  onChange: (section: NavSection) => void;
  mobileOpen: boolean;
  onClose: () => void;
}

const navItems: { id: NavSection; label: string; icon: React.ElementType; badge?: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package, badge: '248' },
  { id: 'customers', label: 'Customers', icon: Users, badge: '4.8k' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

const secondaryItems = [
  { label: 'Orders', icon: ShoppingCart },
  { label: 'Promotions', icon: Tag },
  { label: 'Growth', icon: TrendingUp },
  { label: 'Help', icon: HelpCircle },
];

export default function Sidebar({ active, onChange, mobileOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={clsx(
          'fixed top-0 left-0 h-full w-64 bg-gray-900 text-white z-50 flex flex-col transition-transform duration-300',
          'md:translate-x-0 md:static md:z-auto',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Logo area */}
        <div className="h-16 flex items-center px-5 border-b border-gray-800 gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold text-white text-sm flex-shrink-0">
            S
          </div>
          <div>
            <p className="font-semibold text-white text-sm">StoreSight</p>
            <p className="text-xs text-gray-400">Analytics Pro</p>
          </div>
          <button onClick={onClose} className="ml-auto md:hidden p-1 rounded text-gray-400 hover:text-white">
            <X size={18} />
          </button>
        </div>

        {/* Main nav */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest px-3 mb-2">Main</p>
          <ul className="space-y-0.5">
            {navItems.map(({ id, label, icon: Icon, badge }) => (
              <li key={id}>
                <button
                  onClick={() => { onChange(id); onClose(); }}
                  className={clsx(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    active === id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  )}
                >
                  <Icon size={18} className="flex-shrink-0" />
                  <span className="flex-1 text-left">{label}</span>
                  {badge && (
                    <span className={clsx(
                      'text-xs px-2 py-0.5 rounded-full',
                      active === id ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-300'
                    )}>
                      {badge}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>

          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest px-3 mb-2 mt-6">More</p>
          <ul className="space-y-0.5">
            {secondaryItems.map(({ label, icon: Icon }) => (
              <li key={label}>
                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">
                  <Icon size={18} className="flex-shrink-0" />
                  <span className="text-left">{label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom user card */}
        <div className="px-3 py-4 border-t border-gray-800">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-gray-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
              AJ
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">Alex Johnson</p>
              <p className="text-xs text-gray-400 truncate">alex@storesight.io</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
