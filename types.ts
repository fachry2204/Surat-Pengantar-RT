
export enum Role {
  RT = 'RT',
  RW = 'RW',
  OPERATOR = 'OPERATOR',
  ADMIN = 'ADMIN'
}

export enum Status {
  PENDING = 'PENDING_TTD_RW',
  VERIFIED = 'VERIFIED'
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  rt_id?: number;
  rw_id?: number;
  created_at: string;
}

export interface RW {
  id: number;
  nama_rw: string;
}

export interface RT {
  id: number;
  nama_rt: string;
  rw_id: number;
}

export interface Letter {
  id: number;
  nomor_surat: string;
  judul_surat: string;
  keterangan: string;
  file_path: string;
  signed_file_path?: string;
  status: Status;
  rt_id: number;
  rw_id: number;
  tanggal_verifikasi?: string;
  created_at: string;
  // Joins
  rt_name?: string;
  rw_name?: string;
}
