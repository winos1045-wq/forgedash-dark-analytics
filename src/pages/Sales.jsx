import React from 'react';

export default function Sales() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-50">Sales Performance</h1>
        <p className="text-slate-400">Deep dive into revenue streams and product velocity.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <p className="text-sm text-slate-400">Revenue</p>
          <p className="text-2xl font-bold">$124,500</p>
        </div>
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <p className="text-sm text-slate-400">Units</p>
          <p className="text-2xl font-bold">3,420</p>
        </div>
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <p className="text-sm text-slate-400">Conversion</p>
          <p className="text-2xl font-bold">3.2%</p>
        </div>
      </div>
    </div>
  );
}
