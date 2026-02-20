
import React, { useEffect, useState } from 'react';
import { mockApi } from '../../services/mockApi';
import { RW } from '../../types';
import { Plus, Trash2, Edit2 } from 'lucide-react';

const AdminRWManager: React.FC = () => {
  const [rws, setRws] = useState<RW[]>([]);
  const [newRW, setNewRW] = useState('');

  const fetch = () => mockApi.getRWs().then(setRws);
  useEffect(() => { fetch(); }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRW) return;
    await mockApi.addRW(newRW);
    setNewRW('');
    fetch();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Tambah RW Baru</h3>
        <form onSubmit={handleAdd} className="flex gap-4">
          <input 
            type="text" 
            placeholder="Nama RW (Contoh: RW 05)" 
            value={newRW}
            onChange={(e) => setNewRW(e.target.value)}
            className="flex-1 px-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2">
            <Plus size={20} /> Simpan
          </button>
        </form>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold tracking-wider">
            <tr>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">Nama RW</th>
              <th className="px-6 py-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rws.map(rw => (
              <tr key={rw.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 text-slate-400 font-mono text-sm">{rw.id}</td>
                <td className="px-6 py-4 font-bold text-slate-700">{rw.nama_rw}</td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Edit2 size={18} /></button>
                  <button className="p-2 text-slate-400 hover:text-red-600 transition-colors"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminRWManager;
