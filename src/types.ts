export type LetterStyle = 'formal' | 'fresh_graduate' | 'english';

export interface ApplicationFormData {
  kotaTanggal: string;
  namaLengkap: string;
  tempatTanggalLahir: string;
  pendidikanTerakhir: string;
  alamat: string;
  nomorHp: string;
  email: string;
  posisiDilamar: string;
  namaPerusahaan: string;
  keunggulanPengalaman: string;
}
