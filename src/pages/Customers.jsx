import React from 'react';

export default function Customers() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-50">Customer Management</h1>
        <p className="text-slate-400">Manage your client base and track lifetime value.</p>
      </div>
      <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-950 text-slate-400 text-xs uppercase border-b border-slate-800">
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {[1,2,3,4,5].map(i => (
              <tr key={i} className="hover:bg-slate-800/50">
                <td className="px-6 py-4 text-sm">Customer {i}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 rounded-full text-xs bg-green-500/10 text-green-400">Active</span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-400">$1,200.00</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
