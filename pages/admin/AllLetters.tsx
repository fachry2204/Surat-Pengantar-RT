
import React, { useEffect, useState } from 'react';
import { mockApi } from '../../services/mockApi';
import { Letter, Status } from '../../types';
import { Search, Filter, ExternalLink } from 'lucide-react';

const AllLetters: React.FC = () => {
  const [letters, setLetters] = useState<Letter[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  useEffect(() => {
    mockApi.getLetters({}).then(res => {
      setLetters(res);
      setLoading(false);
    });
  }, []);

  const filtered = letters.filter(l => {
    const matchesSearch = l.nomor_surat.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'ALL' || l.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Cari surat..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setFilter('ALL')}
            className={`px-4 py-3 rounded-xl font-bold text-sm transition-all ${filter === 'ALL' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'}`}
          >
            Semua
          </button>
          <button 
            onClick={() => setFilter(Status.PENDING)}
            className={`px-4 py-3 rounded-xl font-bold text-sm transition-all ${filter === Status.PENDING ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600'}`}
          >
            Pending
          </button>
          <button 
            onClick={() => setFilter(Status.VERIFIED)}
            className={`px-4 py-3 rounded-xl font-bold text-sm transition-all ${filter === Status.VERIFIED ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'}`}
          >
            Verified
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden overflow-x-auto">
        <table className="w-full text-left min-w-[800px]">
          <thead className="bg-slate-50 text-slate-500 text-[10px] uppercase font-bold tracking-widest border-b">
            <tr>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">No. Surat</th>
              <th className="px-6 py-4">Judul</th>
              <th className="px-6 py-4">Asal RT/RW</th>
              <th className="px-6 py-4">Tanggal Buat</th>
              <th className="px-6 py-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(letter => (
              <tr key={letter.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <span className={`
                    inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase
                    ${letter.status === Status.PENDING ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}
                  `}>
                    {letter.status === Status.PENDING ? 'PENDING' : 'VERIFIED'}
                  </span>
                </td>
                <td className="px-6 py-4 font-mono text-xs font-semibold text-slate-500">{letter.nomor_surat}</td>
                <td className="px-6 py-4 font-bold text-slate-800">{letter.judul_surat}</td>
                <td className="px-6 py-4">
                  <p className="text-sm font-semibold text-indigo-600">{letter.rt_name}</p>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{letter.rw_name}</p>
                </td>
                <td className="px-6 py-4 text-xs text-slate-500">{new Date(letter.created_at).toLocaleDateString('id-ID')}</td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                    <ExternalLink size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllLetters;
