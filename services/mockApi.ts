
import { User, Role, Status, RW, RT, Letter } from '../types';

// In-memory "Database"
let rws: RW[] = [
  { id: 1, nama_rw: 'RW 01' },
  { id: 2, nama_rw: 'RW 02' }
];

let rts: RT[] = [
  { id: 1, nama_rt: 'RT 01', rw_id: 1 },
  { id: 2, nama_rt: 'RT 02', rw_id: 1 },
  { id: 3, nama_rt: 'RT 01', rw_id: 2 }
];

let users: User[] = [
  { id: 1, name: 'Admin Pusat', email: 'admin@mail.com', role: Role.ADMIN, created_at: new Date().toISOString() },
  { id: 2, name: 'Bpk. Ahmad (RT 01)', email: 'rt1@mail.com', role: Role.RT, rt_id: 1, rw_id: 1, created_at: new Date().toISOString() },
  { id: 3, name: 'Bpk. Budi (RW 01)', email: 'rw1@mail.com', role: Role.RW, rw_id: 1, created_at: new Date().toISOString() },
  { id: 4, name: 'Siti Operator', email: 'op@mail.com', role: Role.OPERATOR, created_at: new Date().toISOString() }
];

let letters: Letter[] = [
  { 
    id: 1, 
    nomor_surat: '001/RT01/RW01/2024', 
    judul_surat: 'Surat Keterangan Domisili', 
    keterangan: 'Kebutuhan buka rekening bank', 
    file_path: 'https://picsum.photos/seed/doc1/400/600', 
    status: Status.PENDING, 
    rt_id: 1, 
    rw_id: 1, 
    created_at: new Date().toISOString(),
    rt_name: 'RT 01',
    rw_name: 'RW 01'
  },
  { 
    id: 2, 
    nomor_surat: '002/RT01/RW01/2024', 
    judul_surat: 'Surat Pengantar Nikah', 
    keterangan: 'Warga a.n Bambang', 
    file_path: 'https://picsum.photos/seed/doc2/400/600', 
    signed_file_path: 'https://picsum.photos/seed/signed2/400/600',
    status: Status.VERIFIED, 
    rt_id: 1, 
    rw_id: 1, 
    tanggal_verifikasi: new Date().toISOString(),
    created_at: new Date().toISOString(),
    rt_name: 'RT 01',
    rw_name: 'RW 01'
  }
];

export const mockApi = {
  // Auth
  login: async (email: string): Promise<User> => {
    const user = users.find(u => u.email === email);
    if (!user) throw new Error("Email tidak terdaftar");
    return user;
  },

  // Letters
  getLetters: async (filters: { role?: Role, rt_id?: number, rw_id?: number, status?: Status }): Promise<Letter[]> => {
    return letters.filter(l => {
      if (filters.status && l.status !== filters.status) return false;
      if (filters.rt_id && l.rt_id !== filters.rt_id) return false;
      if (filters.rw_id && l.rw_id !== filters.rw_id) return false;
      return true;
    });
  },

  createLetter: async (data: Omit<Letter, 'id' | 'status' | 'created_at' | 'rt_name' | 'rw_name'>): Promise<Letter> => {
    const rt = rts.find(r => r.id === data.rt_id);
    const rw = rws.find(r => r.id === data.rw_id);
    const newLetter: Letter = {
      ...data,
      id: letters.length + 1,
      status: Status.PENDING,
      created_at: new Date().toISOString(),
      rt_name: rt?.nama_rt,
      rw_name: rw?.nama_rw
    };
    letters.push(newLetter);
    return newLetter;
  },

  verifyLetter: async (id: number, signedPath?: string): Promise<Letter> => {
    const idx = letters.findIndex(l => l.id === id);
    if (idx === -1) throw new Error("Surat tidak ditemukan");
    letters[idx].status = Status.VERIFIED;
    letters[idx].tanggal_verifikasi = new Date().toISOString();
    if (signedPath) {
      letters[idx].signed_file_path = signedPath;
    }
    return letters[idx];
  },

  // Admin CRUD
  getRWs: async () => rws,
  getRTs: async () => rts.map(rt => ({ ...rt, rw_name: rws.find(r => r.id === rt.rw_id)?.nama_rw })),
  getUsers: async () => users.map(u => ({ 
    ...u, 
    rt_name: rts.find(r => r.id === u.rt_id)?.nama_rt, 
    rw_name: rws.find(r => r.id === u.rw_id)?.nama_rw 
  })),

  addRW: async (nama: string) => {
    const newRW = { id: rws.length + 1, nama_rw: nama };
    rws.push(newRW);
    return newRW;
  },

  addRT: async (nama: string, rw_id: number) => {
    const newRT = { id: rts.length + 1, nama_rt: nama, rw_id };
    rts.push(newRT);
    return newRT;
  },

  addUser: async (data: any) => {
    const newUser = { ...data, id: users.length + 1, created_at: new Date().toISOString() };
    users.push(newUser);
    return newUser;
  },

  getStats: async () => {
    return {
      total: letters.length,
      pending: letters.filter(l => l.status === Status.PENDING).length,
      verified: letters.filter(l => l.status === Status.VERIFIED).length,
      rtCount: rts.length,
      rwCount: rws.length
    };
  }
};
