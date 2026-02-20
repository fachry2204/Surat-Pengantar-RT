
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockApi } from '../../services/mockApi';
import { User } from '../../types';
import { Save, ArrowLeft, Upload, Info } from 'lucide-react';

const CreateLetter: React.FC<{ user: User }> = ({ user }) => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    nomor_surat: '',
    judul_surat: '',
    keterangan: '',
    file: null as File | null
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await mockApi.createLetter({
        nomor_surat: formData.nomor_surat,
        judul_surat: formData.judul_surat,
        keterangan: formData.keterangan,
        file_path: 'https://picsum.photos/400/600', // Mock upload
        rt_id: user.rt_id!,
        rw_id: user.rw_id!
      });
      navigate('/');
    } catch (err) {
      alert("Gagal membuat surat");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-2xl font-bold text-slate-800">Buat Surat Pengantar Baru</h2>
      </div>

      <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 flex gap-3 text-indigo-700">
        <Info className="shrink-0" size={20} />
        <p className="text-sm">Surat yang anda buat akan otomatis dikirim ke <strong>RW {user.rw_id}</strong> untuk diverifikasi.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Nomor Surat</label>
          <input
            type="text"
            required
            placeholder="Contoh: 001/RT01/2024"
            value={formData.nomor_surat}
            onChange={(e) => setFormData({ ...formData, nomor_surat: e.target.value })}
            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Judul Surat</label>
          <input
            type="text"
            required
            placeholder="Contoh: Surat Pengantar Domisili"
            value={formData.judul_surat}
            onChange={(e) => setFormData({ ...formData, judul_surat: e.target.value })}
            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Keterangan / Keperluan</label>
          <textarea
            required
            rows={4}
            placeholder="Jelaskan detail keperluan surat..."
            value={formData.keterangan}
            onChange={(e) => setFormData({ ...formData, keterangan: e.target.value })}
            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Lampiran Dokumen (Foto/Scan)</label>
          <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center text-slate-500 hover:border-indigo-400 hover:bg-indigo-50/30 transition-all cursor-pointer">
            <input 
              type="file" 
              className="hidden" 
              id="file-upload" 
              onChange={(e) => setFormData({ ...formData, file: e.target.files?.[0] || null })}
            />
            <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
              <Upload className="mb-2 text-indigo-500" size={32} />
              <p className="font-medium">{formData.file ? formData.file.name : 'Klik atau seret file ke sini'}</p>
              <p className="text-xs mt-1">PNG, JPG, PDF (Max 2MB)</p>
            </label>
          </div>
        </div>

        <div className="pt-4 flex gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex-1 py-3 px-6 border border-slate-200 rounded-xl text-slate-600 font-semibold hover:bg-slate-50 transition-colors"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="flex-[2] py-3 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
          >
            <Save size={20} />
            {isLoading ? 'Menyimpan...' : 'Simpan & Kirim'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateLetter;
