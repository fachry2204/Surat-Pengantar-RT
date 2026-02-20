
import React, { useEffect, useState } from 'react';
import { mockApi } from '../../services/mockApi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { FileText, Clock, CheckCircle, Users, Home } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    mockApi.getStats().then(setStats);
  }, []);

  if (!stats) return <div>Loading statistics...</div>;

  const chartData = [
    { name: 'Pending', value: stats.pending, color: '#f59e0b' },
    { name: 'Verified', value: stats.verified, color: '#10b981' },
    { name: 'Total', value: stats.total, color: '#4f46e5' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard icon={FileText} label="Total Surat" value={stats.total} color="bg-indigo-600" />
        <StatCard icon={Clock} label="Pending" value={stats.pending} color="bg-amber-500" />
        <StatCard icon={CheckCircle} label="Verified" value={stats.verified} color="bg-emerald-500" />
        <StatCard icon={Home} label="Total RT" value={stats.rtCount} color="bg-slate-700" />
        <StatCard icon={Users} label="Total RW" value={stats.rwCount} color="bg-slate-700" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Ringkasan Status Surat</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl flex flex-col justify-center">
          <h3 className="text-2xl font-bold mb-4">Efisiensi Sistem</h3>
          <p className="text-slate-400 mb-8">Sistem pengantar digital telah memangkas waktu verifikasi rata-rata hingga 85% dibanding cara manual.</p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-3xl font-bold text-indigo-400">2 Menit</p>
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mt-1">Rata-rata Respon RW</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-emerald-400">100%</p>
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mt-1">Uptime Sistem</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
    <div className={`${color} w-10 h-10 rounded-lg flex items-center justify-center text-white mb-4 shadow-lg shadow-indigo-100`}>
      <Icon size={20} />
    </div>
    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</p>
    <p className="text-3xl font-bold text-slate-800 mt-1">{value}</p>
  </div>
);

export default AdminDashboard;
