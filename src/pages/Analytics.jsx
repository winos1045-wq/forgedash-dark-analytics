import React from 'react';
import { ChartBarMultiple } from '../components/charts/BarMultiple';
import { ChartRadarLinesOnly } from '../components/charts/RadarLines';
import { ChartRadialGrid } from '../components/charts/RadialGrid';
import { Activity, Target, Zap, TrendingUp } from 'lucide-react';

export default function Analytics() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-50">Advanced Analytics</h1>
        <p className="text-slate-400">Conversion funnels and detailed traffic analysis.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Conversion Rate', value: '4.2%', icon: Target, color: 'text-blue-400', bg: 'bg-blue-400/10' },
          { label: 'Bounce Rate', value: '31.5%', icon: Activity, color: 'text-red-400', bg: 'bg-red-400/10' },
          { label: 'Avg Session', value: '4m 12s', icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
          { label: 'LTV Growth', value: '+18.4%', icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-400/10' },
        ].map((stat, i) => (
          <div key={i} className="bg-slate-900 p-6 rounded-xl border border-slate-800 flex items-center gap-4">
            <div className={`p-3 ${stat.bg} ${stat.color} rounded-lg`}><stat.icon size={20} /></div>
            <div>
              <p className="text-xs text-slate-400 font-medium">{stat.label}</p>
              <p className="text-xl font-bold text-slate-100">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <ChartBarMultiple />
        <ChartRadarLinesOnly />
        <ChartRadialGrid />
      </div>
    </div>
  );
}
