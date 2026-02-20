
import React, { useEffect, useState, useRef } from 'react';
import { mockApi } from '../../services/mockApi';
import { Letter, User, Status } from '../../types';
import { ShieldCheck, Clock, CheckCircle, FileSearch, Eye, Upload, X, Loader2 } from 'lucide-react';

const RWDashboard: React.FC<{ user: User }> = ({ user }) => {
  const [letters, setLetters] = useState<Letter[]>([]);
  const [loading, setLoading] = useState(true);
  const [isVerifying, setIsVerifying] = useState(false);
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchLetters = () => {
    setLoading(true);
    mockApi.getLetters({ rw_id: user.rw_id }).then(res => {
      setLetters(res);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchLetters();
  }, [user.rw_id]);

  const handleVerifyClick = () => {
    fileInputRef.current?.click();
  };

  const onFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedLetter) return;

    if (confirm(`Apakah Anda yakin ingin memverifikasi surat "${selectedLetter.judul_surat}" dengan lampiran tanda tangan ini?`)) {
      setIsVerifying(true);
      
      // Simulate file upload by converting to DataURL
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        try {
          await mockApi.verifyLetter(selectedLetter.id, base64String);
          setSelectedLetter(null);
          fetchLetters();
          alert("Surat berhasil diverifikasi dan ditandatangani!");
        } catch (err) {
          alert("Gagal memverifikasi surat. Silakan coba lagi.");
        } finally {
          setIsVerifying(false);
          if (fileInputRef.current) fileInputRef.current.value = '';
        }
      };
      reader.readAsDataURL(file);
    } else {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  if (loading && letters.length === 0) return (
    <div className="flex flex-col items-center justify-center h-64 text-slate-500">
      <Loader2 className="animate-spin mb-2" size={32} />
      <p>Memuat data...</p>
    </div>
  );

  const stats = {
    pending: letters.filter(l => l.status === Status.PENDING).length,
    verified: letters.filter(l => l.status === Status.VERIFIED).length,
  };

  return (
    <div className="space-y-6">
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*,application/pdf"
        onChange={onFileSelected}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="bg-amber-100 p-4 rounded-xl text-amber-600">
            <Clock size={32} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Perlu Verifikasi</p>
            <p className="text-3xl font-bold">{stats.pending}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="bg-emerald-100 p-4 rounded-xl text-emerald-600">
            <CheckCircle size={32} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Selesai Diverifikasi</p>
            <p className="text-3xl font-bold">{stats.verified}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-slate-800">Surat Pengantar dari RT Wilayah Anda</h3>
          {loading && <Loader2 className="animate-spin text-slate-400" size={20} />}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider font-semibold">
              <tr>
                <th className="px-6 py-4">Asal RT</th>
                <th className="px-6 py-4">Nomor Surat</th>
                <th className="px-6 py-4">Judul</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {letters.map((letter) => (
                <tr key={letter.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <span className="font-bold text-indigo-600">{letter.rt_name}</span>
                  </td>
                  <td className="px-6 py-4 font-mono text-sm">{letter.nomor_surat}</td>
                  <td className="px-6 py-4 font-medium text-slate-800">{letter.judul_surat}</td>
                  <td className="px-6 py-4">
                    <span className={`
                      inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                      ${letter.status === Status.PENDING ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}
                    `}>
                      <span className={`w-1.5 h-1.5 rounded-full ${letter.status === Status.PENDING ? 'bg-amber-500' : 'bg-emerald-500'}`}></span>
                      {letter.status === Status.PENDING ? 'PENDING' : 'VERIFIED'}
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
            </tbody>
          </table>
        </div>
      </div>

      {selectedLetter && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95">
            <div className="p-6 border-b flex justify-between items-center bg-slate-50/50">
              <h4 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <ShieldCheck className="text-indigo-600" />
                Detail Verifikasi Surat
              </h4>
              <button 
                onClick={() => setSelectedLetter(null)} 
                className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-200 rounded-full transition-all"
                disabled={isVerifying}
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-8">
                <div>
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Informasi Dokumen</h5>
                  <div className="space-y-5">
                    <div>
                      <p className="text-xs text-slate-400 font-bold uppercase">Nomor Surat</p>
                      <p className="font-bold text-slate-800 text-lg font-mono">{selectedLetter.nomor_surat}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-bold uppercase">Judul / Keperluan</p>
                      <p className="font-bold text-slate-800 text-lg leading-tight">{selectedLetter.judul_surat}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-bold uppercase">Keterangan Tambahan</p>
                      <p className="text-slate-600 text-sm leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">{selectedLetter.keterangan || '-'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-bold uppercase">Asal Wilayah</p>
                      <p className="font-bold text-indigo-600">{selectedLetter.rt_name} - {selectedLetter.rw_name}</p>
                    </div>
                  </div>
                </div>
                
                {selectedLetter.status === Status.PENDING ? (
                  <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 shadow-inner">
                    <p className="text-sm text-indigo-900 font-medium mb-5 leading-relaxed">
                      Langkah Verifikasi: Periksa surat di samping, lalu klik tombol di bawah untuk <strong>mengunggah foto surat yang sudah Anda tandatangani</strong>.
                    </p>
                    <button 
                      onClick={handleVerifyClick}
                      disabled={isVerifying}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 transition-all transform active:scale-95 flex items-center justify-center gap-3 disabled:opacity-70"
                    >
                      {isVerifying ? (
                        <>
                          <Loader2 className="animate-spin" size={20} />
                          Memproses...
                        </>
                      ) : (
                        <>
                          <Upload size={20} />
                          Verifikasi & Unggah TTD
                        </>
                      )}
                    </button>
                    <p className="text-[10px] text-center text-indigo-400 mt-3 italic">*Pilih file untuk memicu verifikasi otomatis.</p>
                  </div>
                ) : (
                  <div className="bg-emerald-50 p-8 rounded-2xl border border-emerald-100 flex flex-col items-center text-center shadow-inner">
                    <div className="bg-white p-3 rounded-full shadow-sm mb-4">
                      <CheckCircle size={48} className="text-emerald-500" />
                    </div>
                    <p className="text-emerald-800 text-xl font-bold">Surat Sudah Terverifikasi</p>
                    <p className="text-sm text-emerald-600 mt-2">
                      Telah ditandatangani dan diverifikasi pada:<br/>
                      <span className="font-bold">{new Date(selectedLetter.tanggal_verifikasi!).toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' })}</span>
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-6 overflow-y-auto pr-2">
                <div>
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Lampiran RT (Asli)</h5>
                  <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-lg relative group h-64">
                    <img 
                      src={selectedLetter.file_path} 
                      alt="Lampiran dari RT" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <a href={selectedLetter.file_path} target="_blank" rel="noreferrer" className="bg-white/95 p-3 rounded-full shadow-2xl text-slate-800 hover:scale-110 transition-transform">
                        <FileSearch size={24} />
                      </a>
                    </div>
                  </div>
                </div>

                {selectedLetter.signed_file_path && (
                  <div>
                    <h5 className="text-[10px] font-bold text-emerald-500 uppercase tracking-[0.2em] mb-4">Hasil Tanda Tangan RW</h5>
                    <div className="rounded-2xl overflow-hidden border-2 border-emerald-100 bg-white shadow-lg relative group h-64">
                      <img 
                        src={selectedLetter.signed_file_path} 
                        alt="Tanda Tangan RW" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-emerald-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <a href={selectedLetter.signed_file_path} target="_blank" rel="noreferrer" className="bg-white/95 p-3 rounded-full shadow-2xl text-emerald-800 hover:scale-110 transition-transform">
                          <FileSearch size={24} />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 border-t bg-slate-50/80 text-right">
              <button 
                onClick={() => setSelectedLetter(null)}
                disabled={isVerifying}
                className="px-8 py-3 bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 font-bold rounded-xl transition-all shadow-sm active:scale-95 disabled:opacity-50"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RWDashboard;
