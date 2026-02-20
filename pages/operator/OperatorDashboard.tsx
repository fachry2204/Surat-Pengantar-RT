
import React, { useEffect, useState } from 'react';
import { mockApi } from '../../services/mockApi';
import { Letter, Status } from '../../types';
import { Search, Printer, FileText, Download } from 'lucide-react';

const OperatorDashboard: React.FC = () => {
  const [letters, setLetters] = useState<Letter[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mockApi.getLetters({ status: Status.VERIFIED }).then(res => {
      setLetters(res);
      setLoading(false);
    });
  }, []);

  const filtered = letters.filter(l => 
    l.nomor_surat.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.judul_surat.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Arsip Surat Terverifikasi</h2>
            <p className="text-slate-500 text-sm mt-1">Gunakan fitur pencarian untuk menemukan arsip surat pengantar.</p>
          </div>
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Cari nomor atau judul surat..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(letter => (
          <div key={letter.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
                <FileText size={20} />
              </div>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-md">VERIFIED</span>
            </div>
            
            <h4 className="font-bold text-slate-800 line-clamp-1">{letter.judul_surat}</h4>
            <p className="text-xs font-mono text-slate-400 mt-1 mb-4">{letter.nomor_surat}</p>
            
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Asal</span>
                <span className="font-semibold text-slate-700">{letter.rt_name} / {letter.rw_name}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Verifikasi</span>
                <span className="font-semibold text-slate-700">{new Date(letter.tanggal_verifikasi!).toLocaleDateString('id-ID')}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-50 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white py-2 rounded-lg text-xs font-bold hover:bg-indigo-700">
                <Printer size={14} /> Cetak
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 bg-slate-100 text-slate-600 py-2 rounded-lg text-xs font-bold hover:bg-slate-200">
                <Download size={14} /> Unduh
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && !loading && (
          <div className="col-span-full py-12 text-center">
            <div className="inline-block p-4 bg-slate-100 rounded-full text-slate-400 mb-4">
              <Search size={32} />
            </div>
            <p className="text-slate-500 font-medium">Tidak ada surat terverifikasi yang ditemukan.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OperatorDashboard;
