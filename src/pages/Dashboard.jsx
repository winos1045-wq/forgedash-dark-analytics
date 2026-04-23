import React from 'react';
import { DollarSign, Users, ShoppingBag, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const StatCard = ({ title, value, change, trend, icon: Icon }) => (
  <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <div className="p-2 bg-blue-500/10 rounded-lg">
        <Icon className="w-6 h-6 text-blue-500" />
      </div>
      <div className={`flex items-center text-sm ${trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
        {trend === 'up' ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
        {change}
      </div>
    </div>
    <h3 className="text-slate-400 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-50 mt-1">{value}</p>
  </div>
);

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-50">Executive Overview</h1>
        <p className="text-slate-400">Welcome back. Here is your current business status.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value="$54,230" change="+12.5%" trend="up" icon={DollarSign} />
        <StatCard title="Active Users" value="12,450" change="+3.2%" trend="up" icon={Users} />
        <StatCard title="Total Sales" value="1,205" change="-2.1%" trend="down" icon={ShoppingBag} />
        <StatCard title="Avg. Order Value" value="$45.10" change="+5.4%" trend="up" icon={TrendingUp} />
      </div>
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {[1,2,3].map(i => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600" />
                <span className="text-sm">User #{i} completed a purchase of $120.00</span>
              </div>
              <span className="text-xs text-slate-500">2h ago</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
