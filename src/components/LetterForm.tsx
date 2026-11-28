import React from 'react';
import { RotateCcw } from 'lucide-react';
import { ApplicationFormData, LetterStyle } from '../types';

interface LetterFormProps {
  formData: ApplicationFormData;
  letterStyle: LetterStyle;
  onStyleChange: (style: LetterStyle) => void;
  onChange: (field: keyof ApplicationFormData, value: string) => void;
  onReset: () => void;
}

const STYLE_OPTIONS: Array<{
  id: LetterStyle;
  title: string;
  subtitle: string;
}> = [
  {
    id: 'formal',
    title: 'Formal Standar',
    subtitle: 'Bahasa Indonesia',
  },
  {
    id: 'fresh_graduate',
    title: 'Fresh Graduate',
    subtitle: 'Lulusan Baru (ID)',
  },
  {
    id: 'english',
    title: 'Profesional',
    subtitle: 'Bahasa Inggris',
  },
];

export const LetterForm: React.FC<LetterFormProps> = ({
  formData,
  letterStyle,
  onStyleChange,
  onChange,
  onReset,
}) => {
  const inputBaseClass =
    'glass-input w-full rounded-lg px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] placeholder:transition-opacity focus:placeholder:opacity-0';

  const labelBaseClass = 'block text-xs font-semibold text-[#374151] mb-1.5';

  return (
    <section
      aria-label="Formulir Data Surat Lamaran"
      className="no-print glass-panel rounded-2xl overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-[#CBD5E1]/80 bg-white/50">
        <div>
          <h2 className="text-base font-bold text-[#111827]">Data Pelamar &amp; Tujuan</h2>
          <p className="text-xs text-[#374151] mt-0.5">
            Isi kolom di bawah ini, surat di samping akan otomatis menyesuaikan.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#111827] bg-white border border-[#CBD5E1] rounded-lg hover:bg-[#F3F4F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#374151]" aria-hidden="true" />
            <span>Kosongkan</span>
          </button>
        </div>
      </div>

      <form
        className="p-5 space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        {/* Pilihan 3 Gaya Bahasa / Template */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-bold tracking-wider text-[#374151] uppercase border-b border-[#CBD5E1]/70 pb-2">
            Gaya Bahasa / Template Surat
          </h3>
          <div
            role="group"
            aria-label="Pilihan Gaya Bahasa Surat"
            className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
          >
            {STYLE_OPTIONS.map((option) => {
              const isSelected = letterStyle === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onStyleChange(option.id)}
                  className={`flex flex-col items-start text-left px-3.5 py-2.5 rounded-lg border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]/30 ${
                    isSelected
                      ? 'bg-[#18181B] text-white border-[#18181B] shadow-sm'
                      : 'bg-white/90 text-[#111827] border-[#CBD5E1] hover:border-[#374151] hover:bg-white'
                  }`}
                >
                  <span className="text-xs font-bold leading-snug whitespace-nowrap">
                    {option.title}
                  </span>
                  <span
                    className={`text-[11px] leading-snug mt-0.5 whitespace-nowrap ${
                      isSelected ? 'text-[#D4D4D8]' : 'text-[#374151]'
                    }`}
                  >
                    {option.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-bold tracking-wider text-[#374151] uppercase border-b border-[#CBD5E1]/70 pb-2">
            Waktu &amp; Tujuan Lamaran
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="kotaTanggal" className={labelBaseClass}>
                Kota &amp; Tanggal
              </label>
              <input
                id="kotaTanggal"
                type="text"
                value={formData.kotaTanggal}
                onChange={(e) => onChange('kotaTanggal', e.target.value)}
                placeholder="Contoh : Jakarta, 05 Mei 2025"
                className={inputBaseClass}
              />
            </div>

            <div>
              <label htmlFor="posisiDilamar" className={labelBaseClass}>
                Posisi yang Dilamar
              </label>
              <input
                id="posisiDilamar"
                type="text"
                value={formData.posisiDilamar}
                onChange={(e) => onChange('posisiDilamar', e.target.value)}
                placeholder="contoh : Staff Administrasi"
                className={inputBaseClass}
              />
            </div>

            <div>
              <label htmlFor="namaPerusahaan" className={labelBaseClass}>
                Nama Perusahaan Tujuan
              </label>
              <input
                id="namaPerusahaan"
                type="text"
                value={formData.namaPerusahaan}
                onChange={(e) => onChange('namaPerusahaan', e.target.value)}
                placeholder="contoh : ahf.company"
                className={inputBaseClass}
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-1">
          <h3 className="text-xs font-bold tracking-wider text-[#374151] uppercase border-b border-[#CBD5E1]/70 pb-2">
            Identitas Diri
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="namaLengkap" className={labelBaseClass}>
                Nama Lengkap
              </label>
              <input
                id="namaLengkap"
                type="text"
                value={formData.namaLengkap}
                onChange={(e) => onChange('namaLengkap', e.target.value)}
                placeholder="Contoh : Azka H.F"
                className={inputBaseClass}
              />
            </div>

            <div>
              <label htmlFor="tempatTanggalLahir" className={labelBaseClass}>
                Tempat / Tanggal Lahir
              </label>
              <input
                id="tempatTanggalLahir"
                type="text"
                value={formData.tempatTanggalLahir}
                onChange={(e) => onChange('tempatTanggalLahir', e.target.value)}
                placeholder="Contoh : Jakarta, 04 July 2010"
                className={inputBaseClass}
              />
            </div>

            <div>
              <label htmlFor="pendidikanTerakhir" className={labelBaseClass}>
                Pendidikan Terakhir
              </label>
              <input
                id="pendidikanTerakhir"
                type="text"
                value={formData.pendidikanTerakhir}
                onChange={(e) => onChange('pendidikanTerakhir', e.target.value)}
                placeholder="contoh : S1 Sistem Informasi"
                className={inputBaseClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="alamat" className={labelBaseClass}>
                Alamat
              </label>
              <input
                id="alamat"
                type="text"
                value={formData.alamat}
                onChange={(e) => onChange('alamat', e.target.value)}
                placeholder="Contoh : Jl Pantai indah kapuk"
                className={inputBaseClass}
              />
            </div>

            <div>
              <label htmlFor="nomorHp" className={labelBaseClass}>
                Nomor HP
              </label>
              <input
                id="nomorHp"
                type="tel"
                value={formData.nomorHp}
                onChange={(e) => onChange('nomorHp', e.target.value)}
                placeholder="Contoh : +62-0123-4567-8910"
                className={inputBaseClass}
              />
            </div>

            <div>
              <label htmlFor="email" className={labelBaseClass}>
                Email
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => onChange('email', e.target.value)}
                placeholder="contoh : hello.ahf@gmail.com"
                className={inputBaseClass}
              />
            </div>
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <h3 className="text-xs font-bold tracking-wider text-[#374151] uppercase border-b border-[#CBD5E1]/70 pb-2">
            Keunggulan &amp; Pengalaman
          </h3>

          <label htmlFor="keunggulanPengalaman" className={labelBaseClass}>
            Deskripsi Singkat Keunggulan / Pengalaman Diri
          </label>
          <textarea
            id="keunggulanPengalaman"
            rows={4}
            value={formData.keunggulanPengalaman}
            onChange={(e) => onChange('keunggulanPengalaman', e.target.value)}
            placeholder="contoh : Memiliki kemampuan komunikasi yang baik, teliti dalam pengelolaan dokumen, serta siap bekerja secara individu maupun dalam tim."
            className={`${inputBaseClass} resize-y leading-relaxed`}
          />
        </div>
      </form>
    </section>
  );
};
