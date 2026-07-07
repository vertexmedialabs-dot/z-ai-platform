'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function AdminPanel() {
  const [providers, setProviders] = useState([
    { id: '1', provider: 'ElevenLabs', apiKey: 'el_***************', isFallbackActive: true, fallback: 'OpenAI' },
    { id: '2', provider: 'OpenAI', apiKey: 'sk-***************', isFallbackActive: false, fallback: null },
    { id: '3', provider: 'HeyGen', apiKey: 'hg_***************', isFallbackActive: true, fallback: 'SyncLabs' },
  ]);

  const [payouts, setPayouts] = useState([
    { id: 'p1', user: 'agency_owner@z.ai', amount: 450.50, status: 'PENDING' },
    { id: 'p2', user: 'creator@z.ai', amount: 120.00, status: 'PENDING' },
  ]);

  const handleApprove = (id: string) => {
    setPayouts(payouts.map(p => p.id === id ? { ...p, status: 'APPROVED' } : p));
  };

  const handleReject = (id: string) => {
    setPayouts(payouts.map(p => p.id === id ? { ...p, status: 'REJECTED' } : p));
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-white">Master Admin Control Panel</h1>

      {/* Dynamic API Key Management & Failover */}
      <div className="glass-panel p-6">
        <h2 className="text-xl font-semibold text-neon-cyan mb-4">Dynamic API Management</h2>
        <div className="space-y-4">
          {providers.map((p) => (
            <div key={p.id} className="flex items-center justify-between border-b border-glass-border pb-4">
              <div>
                <h3 className="text-lg font-medium text-white">{p.provider}</h3>
                <p className="text-sm text-gray-400 font-mono">{p.apiKey}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <label className="text-sm text-gray-300">Fallback Active:</label>
                  <input type="checkbox" checked={p.isFallbackActive} readOnly className="accent-neon-cyan" />
                </div>
                <select defaultValue={p.fallback || ''} className="bg-deep-space border border-glass-border rounded-md p-1 text-sm text-gray-200">
                  <option value="">None</option>
                  <option>OpenAI</option>
                  <option>ElevenLabs</option>
                  <option>SyncLabs</option>
                </select>
                <button className="text-xs px-3 py-1 border border-red-500/50 text-red-400 rounded-md hover:bg-red-500/10">Revoke</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Affiliate Payout Approvals */}
      <div className="glass-panel p-6">
        <h2 className="text-xl font-semibold text-neon-cyan mb-4">Affiliate Payout Requests</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-glass-border text-gray-400 text-sm">
                <th className="py-3 px-4">User Email</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((payout) => (
                <motion.tr 
                  key={payout.id} 
                  className="border-b border-glass-border text-gray-200"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <td className="py-3 px-4">{payout.user}</td>
                  <td className="py-3 px-4 font-bold text-neon-cyan">${payout.amount.toFixed(2)}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${payout.status === 'APPROVED' ? 'bg-green-500/20 text-green-400' : payout.status === 'REJECTED' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                      {payout.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right space-x-2">
                    {payout.status === 'PENDING' && (
                      <>
                        <button onClick={() => handleApprove(payout.id)} className="text-xs px-3 py-1 bg-neon-cyan text-deep-space rounded-md font-bold">Approve</button>
                        <button onClick={() => handleReject(payout.id)} className="text-xs px-3 py-1 border border-red-500/50 text-red-400 rounded-md">Reject</button>
                      </>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}