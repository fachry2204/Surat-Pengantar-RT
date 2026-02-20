
import React, { useEffect, useState } from 'react';
import { mockApi } from '../../services/mockApi';
import { User, Role } from '../../types';
import { Plus, Shield, UserCircle } from 'lucide-react';

const AdminUserManager: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);

  const fetch = () => mockApi.getUsers().then(setUsers);
  useEffect(() => { fetch(); }, []);

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-800">Manajemen Pengguna</h3>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 transition-all active:scale-95">
          <Plus size={20} /> Tambah User
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {users.map(u => (
          <div key={u.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 ${u.role === Role.ADMIN ? 'bg-indigo-600' : 'bg-slate-600'}`}></div>
            
            <div className="flex items-start gap-4 mb-6 relative z-10">
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400">
                {u.role === Role.ADMIN ? <Shield size={24} /> : <UserCircle size={24} />}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-800 truncate">{u.name}</h4>
                <p className="text-sm text-slate-500 truncate">{u.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 relative z-10">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Role</p>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${u.role === Role.ADMIN ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-700'}`}>
                  {u.role}
                </span>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Wilayah</p>
                <p className="text-xs font-semibold text-slate-700">
                  {u.rt_name || ''} {u.rw_name ? `(${u.rw_name})` : 'Pusat'}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-50 flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="text-sm font-bold text-indigo-600 hover:underline">Edit</button>
              <button className="text-sm font-bold text-red-600 hover:underline">Hapus</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminUserManager;
