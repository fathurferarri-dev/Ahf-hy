import { ApplicationFormData, LetterStyle } from '../types';

export const DEFAULT_SAMPLE_DATA: ApplicationFormData = {
  kotaTanggal: 'Jakarta, 27 November 2026',
  namaLengkap: 'Azka Haziq F',
  tempatTanggalLahir: 'Jakarta, 15 Agustus 2001',
  pendidikanTerakhir: 'S1 Sistem Informasi',
  alamat: 'Jl. Pantai Indah Kapuk, Jakarta Utara',
  nomorHp: '0123456789',
  email: 'hello.ahf@gmail.com',
  posisiDilamar: 'Staff Administrasi',
  namaPerusahaan: 'ahf.company',
  keunggulanPengalaman:
    'Saya memiliki kemampuan komunikasi yang baik, teliti dalam pengelolaan dokumen, terbiasa mengoperasikan Microsoft Office serta perangkat kerja digital, dan mampu bekerja secara kolaboratif maupun mandiri untuk mendukung target perusahaan.',
};

export const EMPTY_FORM_DATA: ApplicationFormData = {
  kotaTanggal: '',
  namaLengkap: '',
  tempatTanggalLahir: '',
  pendidikanTerakhir: '',
  alamat: '',
  nomorHp: '',
  email: '',
  posisiDilamar: '',
  namaPerusahaan: '',
  keunggulanPengalaman: '',
};

export function valueOrPlaceholder(value: string, placeholder: string): { text: string; isEmpty: boolean } {
  const trimmed = value.trim();
  if (!trimmed) {
    return { text: `[${placeholder}]`, isEmpty: true };
  }
  return { text: trimmed, isEmpty: false };
}

export function buildPlainTextLetter(data: ApplicationFormData, style: LetterStyle = 'formal'): string {
  const v = (val: string, fallback: string) => (val.trim() ? val.trim() : `[${fallback}]`);

  if (style === 'english') {
    return `${v(data.kotaTanggal, 'City, Date')}

Subject    : Job Application - ${v(data.posisiDilamar, 'Position Applied')}
Attachment : Curriculum Vitae & Supporting Documents

To:
Hiring Manager / HR Department
${v(data.namaPerusahaan, 'Company Name')}

Dear Hiring Manager,

I am writing to express my strong interest in the ${v(data.posisiDilamar, 'Position Applied')} position at ${v(data.namaPerusahaan, 'Company Name')}. With my educational background in ${v(data.pendidikanTerakhir, 'Latest Education')} and relevant capabilities, I am confident in my ability to make a meaningful contribution to your team.

Full Name        : ${v(data.namaLengkap, 'Full Name')}
Place/Birth Date : ${v(data.tempatTanggalLahir, 'Place, Date of Birth')}
Education        : ${v(data.pendidikanTerakhir, 'Latest Education')}
Address          : ${v(data.alamat, 'Full Address')}
Phone Number     : ${v(data.nomorHp, 'Phone Number')}
Email            : ${v(data.email, 'Email Address')}

${v(data.keunggulanPengalaman, 'Brief description of your key strengths and experience.')}

I have enclosed my curriculum vitae and supporting documents for your review. I would welcome the opportunity to discuss how my background and skills align with the goals of ${v(data.namaPerusahaan, 'Company Name')} in an interview.

Thank you very much for your time and consideration.

Sincerely,



${v(data.namaLengkap, 'Full Name')}`;
  }

  if (style === 'fresh_graduate') {
    return `${v(data.kotaTanggal, 'Kota, Tanggal')}

Perihal  : Lamaran Pekerjaan - ${v(data.posisiDilamar, 'Posisi yang Dilamar')}
Lampiran : 1 (Satu) Berkas

Kepada Yth.
Tim Rekrutmen / HRD
${v(data.namaPerusahaan, 'Nama Perusahaan Tujuan')}
Di Tempat

Dengan hormat,

Saya yang bertanda tangan di bawah ini merupakan lulusan baru dari jenjang ${v(data.pendidikanTerakhir, 'Pendidikan Terakhir')} yang memiliki semangat tinggi untuk belajar dan berkontribusi secara profesional. Melalui surat ini, saya bermaksud mengajukan lamaran untuk menempati posisi ${v(data.posisiDilamar, 'Posisi yang Dilamar')} di ${v(data.namaPerusahaan, 'Nama Perusahaan Tujuan')}. Berikut adalah data diri saya:

Nama Lengkap          : ${v(data.namaLengkap, 'Nama Lengkap')}
Tempat, Tanggal Lahir : ${v(data.tempatTanggalLahir, 'Tempat, Tanggal Lahir')}
Pendidikan Terakhir   : ${v(data.pendidikanTerakhir, 'Pendidikan Terakhir')}
Alamat                : ${v(data.alamat, 'Alamat Lengkap')}
Nomor HP              : ${v(data.nomorHp, 'Nomor HP')}
Email                 : ${v(data.email, 'Alamat Email')}

${v(data.keunggulanPengalaman, 'Deskripsi singkat keunggulan dan pengalaman diri Anda.')}

Meskipun baru menyelesaikan masa studi, saya siap beradaptasi dengan cepat, bekerja tekun, serta terus mengembangkan kompetensi sesuai kebutuhan perusahaan. Sebagai bahan pertimbangan, turut saya lampirkan daftar riwayat hidup (CV), ijazah atau transkrip nilai, serta dokumen pendukung lainnya.

Besar harapan saya untuk dapat diberikan kesempatan berdiskusi lebih lanjut melalui tahap wawancara. Atas perhatian dan kesempatan yang Bapak/Ibu berikan, saya ucapkan terima kasih.

Hormat saya,



${v(data.namaLengkap, 'Nama Lengkap')}`;
  }

  return `${v(data.kotaTanggal, 'Kota, Tanggal')}

Perihal  : Lamaran Pekerjaan
Lampiran : 1 (Satu) Berkas

Kepada Yth.
HRD / Bapak/Ibu Pimpinan
${v(data.namaPerusahaan, 'Nama Perusahaan Tujuan')}
Di Tempat

Dengan hormat,

Berdasarkan informasi lowongan pekerjaan yang saya peroleh, dengan ini saya mengajukan permohonan lamaran pekerjaan untuk mengisi posisi ${v(data.posisiDilamar, 'Posisi yang Dilamar')} di ${v(data.namaPerusahaan, 'Nama Perusahaan Tujuan')}. Adapun data diri saya adalah sebagai berikut:

Nama Lengkap          : ${v(data.namaLengkap, 'Nama Lengkap')}
Tempat, Tanggal Lahir : ${v(data.tempatTanggalLahir, 'Tempat, Tanggal Lahir')}
Pendidikan Terakhir   : ${v(data.pendidikanTerakhir, 'Pendidikan Terakhir')}
Alamat                : ${v(data.alamat, 'Alamat Lengkap')}
Nomor HP              : ${v(data.nomorHp, 'Nomor HP')}
Email                 : ${v(data.email, 'Alamat Email')}

${v(data.keunggulanPengalaman, 'Deskripsi singkat keunggulan dan pengalaman diri Anda.')}

Sebagai bahan pertimbangan Bapak/Ibu, bersama surat ini turut saya lampirkan daftar riwayat hidup (CV) serta dokumen pendukung lainnya.

Demikian surat lamaran pekerjaan ini saya sampaikan dengan sebenar-benarnya. Besar harapan saya untuk dapat diberikan kesempatan mengikuti tahap seleksi dan wawancara lebih lanjut. Atas perhatian dan kesempatan yang Bapak/Ibu berikan, saya ucapkan terima kasih.

Hormat saya,



${v(data.namaLengkap, 'Nama Lengkap')}`;
}
