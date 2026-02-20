
import React, { useEffect, useState } from 'react';
import { mockApi } from '../../services/mockApi';
import { Letter, User, Status } from '../../types';
import { FileText, Clock, CheckCircle, Plus, Eye, X, FileSearch } from 'lucide-react';
import { Link } from 'react-router-dom';

const RTDashboard: React.FC<{ user: User }> = ({ user }) => {
  const [letters, setLetters] = useState<Letter[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null);

  useEffect(() => {
    mockApi.getLetters({ rt_id: user.rt_id }).then(res => {
      setLetters(res);
      setLoading(false);
    });
  }, [user.rt_id]);

  if (loading) return <div className="flex items-center justify-center h-64 text-slate-500 font-medium">Memuat data...</div>;

  const stats = {
    total: letters.length,
    pending: letters.filter(l => l.status === Status.PENDING).length,
    verified: letters.filter(l => l.status === Status.VERIFIED).length,
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="bg-indigo-100 p-3 rounded-xl text-indigo-600">
            <FileText size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Total Surat</p>
            <p className="text-2xl font-bold">{stats.total}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="bg-amber-100 p-3 rounded-xl text-amber-600">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Menunggu TTD RW</p>
            <p className="text-2xl font-bold">{stats.pending}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600">
            <CheckCircle size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Sudah Terverifikasi</p>
            <p className="text-2xl font-bold">{stats.verified}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800">Daftar Surat Pengantar</h3>
          <Link to="/rt/create" className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-lg shadow-indigo-100">
            <Plus size={18} />
            Buat Surat
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[700px]">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider font-semibold">
              <tr>
                <th className="px-6 py-4">Nomor Surat</th>
                <th className="px-6 py-4">Judul</th>
                <th className="px-6 py-4">Tanggal Buat</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {letters.map((letter) => (
                <tr key={letter.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4 font-mono text-sm text-slate-500">{letter.nomor_surat}</td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-slate-800">{letter.judul_surat}</p>
                    <p className="text-xs text-slate-400 truncate max-w-[200px]">{letter.keterangan}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {new Date(letter.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`
                      inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                      ${letter.status === Status.PENDING ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}
                    `}>
                      <span className={`w-1.5 h-1.5 rounded-full ${letter.status === Status.PENDING ? 'bg-amber-500' : 'bg-emerald-500'}`}></span>
                      {letter.status === Status.PENDING ? 'PENDING RW' : 'VERIFIED'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => setSelectedLetter(letter)}
                      className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-900 font-bold text-sm transition-colors"
                    >
                      <Eye size={16} />
                      Detail
                    </button>
                  </td>
                </tr>
              ))}
              {letters.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic">Belum ada surat yang dibuat.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Detail Surat */}
      {selectedLetter && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4 transition-all animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b flex justify-between items-center bg-slate-50/50">
              <div>
                <h4 className="text-xl font-bold text-slate-800">Detail Surat Pengantar</h4>
                <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest font-semibold">Arsip Digital SISP</p>
              </div>
              <button 
                onClick={() => setSelectedLetter(null)} 
                className="p-2 hover:bg-slate-200 text-slate-400 hover:text-slate-600 rounded-full transition-all"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-3">Informasi Utama</h5>
                  <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-100">
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Nomor Surat</p>
                      <p className="font-mono text-sm font-bold text-indigo-600 mt-0.5">{selectedLetter.nomor_surat}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Judul Surat</p>
                      <p className="font-bold text-slate-800 text-lg leading-tight mt-0.5">{selectedLetter.judul_surat}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Keterangan / Keperluan</p>
                      <p className="text-slate-600 text-sm leading-relaxed mt-1">{selectedLetter.keterangan || '-'}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-3">Status Verifikasi</h5>
                  <div className={`p-5 rounded-2xl border flex flex-col items-center text-center ${selectedLetter.status === Status.PENDING ? 'bg-amber-50 border-amber-100' : 'bg-emerald-50 border-emerald-100'}`}>
                    {selectedLetter.status === Status.PENDING ? (
                      <>
                        <Clock className="text-amber-500 mb-2" size={32} />
                        <p className="text-amber-800 font-bold">Menunggu Verifikasi RW</p>
                        <p className="text-[10px] text-amber-600 mt-1 leading-tight">Surat telah terkirim dan sedang menunggu tanda tangan digital dari Ketua RW terkait.</p>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="text-emerald-500 mb-2" size={32} />
                        <p className="text-emerald-800 font-bold">Terverifikasi & Selesai</p>
                        <p className="text-[10px] text-emerald-600 mt-1 leading-tight">
                          Diverifikasi pada {new Date(selectedLetter.tanggal_verifikasi!).toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' })}
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div>
                   <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-3">Lampiran Dokumen (Asli)</h5>
                   <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 relative group h-48">
                    <img 
                      src={selectedLetter.file_path} 
                      alt="Lampiran" 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <a href={selectedLetter.file_path} target="_blank" rel="noreferrer" className="bg-white p-2 rounded-full shadow-xl text-slate-800">
                        <FileSearch size={20} />
                      </a>
                    </div>
                  </div>
                </div>

                {selectedLetter.signed_file_path && (
                  <div>
                    <h5 className="text-[10px] font-bold text-emerald-500 uppercase tracking-[0.2em] mb-3">Hasil Tanda Tangan RW</h5>
                    <div className="rounded-2xl overflow-hidden border-2 border-emerald-100 bg-white shadow-md relative group h-48">
                      <img 
                        src={selectedLetter.signed_file_path} 
                        alt="Signed Letter" 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-emerald-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <a href={selectedLetter.signed_file_path} target="_blank" rel="noreferrer" className="bg-white p-2 rounded-full shadow-xl text-slate-800">
                          <FileSearch size={20} />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 border-t bg-slate-50/50 flex justify-end gap-3">
              <button 
                onClick={() => setSelectedLetter(null)}
                className="px-8 py-2.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 font-bold rounded-xl transition-all shadow-sm"
              >
                Tutup
              </button>
              {selectedLetter.status === Status.VERIFIED && (
                <button className="px-8 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 transition-all flex items-center gap-2">
                  <FileText size={18} />
                  Cetak Surat
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RTDashboard;
