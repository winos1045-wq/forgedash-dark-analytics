import React, { useState } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  ShoppingBag, 
  TrendingUp, 
  Settings, 
  Bell, 
  Search, 
  Menu, 
  X 
} from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import Sales from './pages/Sales';
import Analytics from './pages/Analytics';

const SidebarItem = ({ to, icon: Icon, label, isOpen }) => (
  <NavLink 
    to={to} 
    className={({ isActive }) => `
      flex items-center p-3 rounded-lg transition-all
      ${isActive 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
    `}
  >
    <Icon size={20} />
    {isOpen && <span className="ml-3 font-medium">{label}</span>}
  </NavLink>
);

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex">
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 text-white transition-all duration-300 flex flex-col z-20 border-r border-slate-800`}>
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen && <span className="text-xl font-bold tracking-tight">ForgeDash</span>}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-1 hover:bg-slate-800 rounded">
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <SidebarItem to="/" icon={LayoutDashboard} label="Overview" isOpen={isSidebarOpen} />
          <SidebarItem to="/customers" icon={Users} label="Customers" isOpen={isSidebarOpen} />
          <SidebarItem to="/sales" icon={ShoppingBag} label="Sales" isOpen={isSidebarOpen} />
          <SidebarItem to="/analytics" icon={TrendingUp} label="Analytics" isOpen={isSidebarOpen} />
          <div className="pt-4 mt-4 border-t border-slate-800">
            <SidebarItem to="/settings" icon={Settings} label="Settings" isOpen={isSidebarOpen} />
          </div>
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <header className="bg-slate-900 h-16 border-b border-slate-800 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="relative w-96 hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search analytics..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-200"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:bg-slate-800 rounded-full relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-900"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
              JD
            </div>
          </div>
        </header>

        <div className="p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/sales" element={<Sales />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<div className="text-slate-500">Settings page coming soon...</div>} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
