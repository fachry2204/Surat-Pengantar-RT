
import React, { useEffect, useState } from 'react';
import { mockApi } from '../../services/mockApi';
import { RW, RT } from '../../types';
import { Plus, Trash2, Edit2, Home } from 'lucide-react';

const AdminRTManager: React.FC = () => {
  const [rts, setRts] = useState<any[]>([]);
  const [rws, setRws] = useState<RW[]>([]);
  const [form, setForm] = useState({ nama: '', rw_id: '' });

  const fetch = async () => {
    const [rtList, rwList] = await Promise.all([mockApi.getRTs(), mockApi.getRWs()]);
    setRts(rtList);
    setRws(rwList);
  };

  useEffect(() => { fetch(); }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nama || !form.rw_id) return;
    await mockApi.addRT(form.nama, parseInt(form.rw_id));
    setForm({ nama: '', rw_id: '' });
    fetch();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Tambah RT Baru</h3>
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input 
            type="text" 
            placeholder="Nama RT (Contoh: RT 03)" 
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
            className="px-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <select 
            value={form.rw_id}
            onChange={(e) => setForm({ ...form, rw_id: e.target.value })}
            className="px-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
          >
            <option value="">Pilih RW</option>
            {rws.map(rw => <option key={rw.id} value={rw.id}>{rw.nama_rw}</option>)}
          </select>
          <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2">
            <Plus size={20} /> Simpan
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {rts.map(rt => (
          <div key={rt.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between hover:border-indigo-200 transition-colors">
            <div className="flex items-center gap-4">
              <div className="bg-slate-100 p-2 rounded-lg text-slate-500"><Home size={20} /></div>
              <div>
                <p className="font-bold text-slate-800">{rt.nama_rt}</p>
                <p className="text-xs text-indigo-600 font-semibold">{rt.rw_name}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="text-slate-400 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminRTManager;
