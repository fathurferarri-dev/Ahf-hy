import React from 'react';
import { ApplicationFormData, LetterStyle } from '../types';
import { valueOrPlaceholder } from '../utils/letterTemplate';

interface A4PreviewProps {
  formData: ApplicationFormData;
  letterFont: 'serif' | 'sans';
  letterStyle: LetterStyle;
}

export const A4Preview: React.FC<A4PreviewProps> = ({
  formData,
  letterFont,
  letterStyle,
}) => {
  const renderField = (val: string, placeholder: string) => {
    const { text, isEmpty } = valueOrPlaceholder(val, placeholder);
    return (
      <span className={isEmpty ? 'a4-placeholder' : 'a4-filled'}>
        {text}
      </span>
    );
  };

  const isEnglish = letterStyle === 'english';

  const identityRows: Array<{ label: string; value: string; placeholder: string }> = isEnglish
    ? [
        { label: 'Full Name', value: formData.namaLengkap, placeholder: 'Full Name' },
        {
          label: 'Place / Birth Date',
          value: formData.tempatTanggalLahir,
          placeholder: 'Place, Date of Birth',
        },
        {
          label: 'Education',
          value: formData.pendidikanTerakhir,
          placeholder: 'Latest Education',
        },
        { label: 'Address', value: formData.alamat, placeholder: 'Full Address' },
        { label: 'Phone Number', value: formData.nomorHp, placeholder: 'Phone Number' },
        { label: 'Email', value: formData.email, placeholder: 'Email Address' },
      ]
    : [
        { label: 'Nama Lengkap', value: formData.namaLengkap, placeholder: 'Nama Lengkap' },
        {
          label: 'Tempat, Tanggal Lahir',
          value: formData.tempatTanggalLahir,
          placeholder: 'Tempat, Tanggal Lahir',
        },
        {
          label: 'Pendidikan Terakhir',
          value: formData.pendidikanTerakhir,
          placeholder: 'Pendidikan Terakhir',
        },
        { label: 'Alamat', value: formData.alamat, placeholder: 'Alamat Lengkap' },
        { label: 'Nomor HP', value: formData.nomorHp, placeholder: 'Nomor HP' },
        { label: 'Email', value: formData.email, placeholder: 'Alamat Email' },
      ];

  return (
    <div className="print-only-container glass-panel w-full rounded-2xl p-3 sm:p-6 flex justify-center">
      {/* Clean A4 Paper Sheet — Pure white, realistic shadow, official Times New Roman */}
      <article
        id="a4-letter-sheet"
        aria-label="Pratinjau Kertas A4 Surat Lamaran Kerja"
        className={`a4-sheet w-full max-w-[794px] bg-white border px-6 py-8 sm:px-12 sm:py-12 md:px-14 md:py-14 leading-[1.65] text-[13px] sm:text-[14px] ${
          letterFont === 'serif' ? 'font-serif' : 'font-sans'
        }`}
        style={{
          minHeight: 'min(100%, 1060px)',
        }}
      >
        {/* Tanggal Surat (Kanan Atas) */}
        <div className="text-right mb-6">
          {renderField(formData.kotaTanggal, isEnglish ? 'City, Date' : 'Kota, Tanggal')}
        </div>

        {/* Template 3: Profesional (Bahasa Inggris) */}
        {letterStyle === 'english' && (
          <>
            <div className="mb-6 space-y-0.5">
              <div className="grid grid-cols-[92px_12px_1fr]">
                <span>Subject</span>
                <span>:</span>
                <span className="font-semibold">
                  Job Application – {renderField(formData.posisiDilamar, 'Position Applied')}
                </span>
              </div>
              <div className="grid grid-cols-[92px_12px_1fr]">
                <span>Attachment</span>
                <span>:</span>
                <span>Curriculum Vitae &amp; Supporting Documents</span>
              </div>
            </div>

            <div className="mb-6">
              <p>To:</p>
              <p>Hiring Manager / HR Department</p>
              <p className="font-semibold">
                {renderField(formData.namaPerusahaan, 'Company Name')}
              </p>
            </div>

            <p className="mb-4">Dear Hiring Manager,</p>

            <p className="mb-4 text-justify">
              I am writing to express my strong interest in the{' '}
              <span className="font-semibold">
                {renderField(formData.posisiDilamar, 'Position Applied')}
              </span>{' '}
              position at {renderField(formData.namaPerusahaan, 'Company Name')}. With my
              educational background in{' '}
              {renderField(formData.pendidikanTerakhir, 'Latest Education')} and relevant
              capabilities, I am confident in my ability to make a meaningful contribution to your
              team.
            </p>

            <div className="mb-5 pl-2 sm:pl-4 space-y-1.5">
              {identityRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[135px_12px_1fr] sm:grid-cols-[175px_14px_1fr] items-baseline"
                >
                  <span>{row.label}</span>
                  <span>:</span>
                  <span className="break-words">{renderField(row.value, row.placeholder)}</span>
                </div>
              ))}
            </div>

            <p className="mb-4 text-justify whitespace-pre-line">
              {renderField(
                formData.keunggulanPengalaman,
                'Brief description of your key strengths and experience will appear here.'
              )}
            </p>

            <p className="mb-4 text-justify">
              I have enclosed my curriculum vitae and supporting documents for your review. I would
              welcome the opportunity to discuss how my background and skills align with the goals
              of {renderField(formData.namaPerusahaan, 'Company Name')} in an interview.
            </p>

            <p className="mb-10 text-justify">
              Thank you very much for your time and consideration.
            </p>

            <div className="flex justify-end mt-8">
              <div className="w-56 text-left">
                <p className="mb-16">Sincerely,</p>
                <p className="font-semibold">
                  {renderField(formData.namaLengkap, 'Full Name')}
                </p>
              </div>
            </div>
          </>
        )}

        {/* Template 2: Fresh Graduate / Lulusan Baru (Bahasa Indonesia) */}
        {letterStyle === 'fresh_graduate' && (
          <>
            <div className="mb-6 space-y-0.5">
              <div className="grid grid-cols-[84px_12px_1fr]">
                <span>Perihal</span>
                <span>:</span>
                <span className="font-semibold">
                  Lamaran Pekerjaan – {renderField(formData.posisiDilamar, 'Posisi yang Dilamar')}
                </span>
              </div>
              <div className="grid grid-cols-[84px_12px_1fr]">
                <span>Lampiran</span>
                <span>:</span>
                <span>1 (Satu) Berkas</span>
              </div>
            </div>

            <div className="mb-6">
              <p>Kepada Yth.</p>
              <p>Tim Rekrutmen / HRD</p>
              <p className="font-semibold">
                {renderField(formData.namaPerusahaan, 'Nama Perusahaan Tujuan')}
              </p>
              <p>Di Tempat</p>
            </div>

            <p className="mb-4">Dengan hormat,</p>

            <p className="mb-4 text-justify">
              Saya yang bertanda tangan di bawah ini merupakan lulusan baru dari jenjang{' '}
              {renderField(formData.pendidikanTerakhir, 'Pendidikan Terakhir')} yang memiliki
              semangat tinggi untuk belajar dan berkontribusi secara profesional. Melalui surat ini,
              saya bermaksud mengajukan lamaran untuk menempati posisi{' '}
              <span className="font-semibold">
                {renderField(formData.posisiDilamar, 'Posisi yang Dilamar')}
              </span>{' '}
              di {renderField(formData.namaPerusahaan, 'Nama Perusahaan Tujuan')}. Berikut adalah
              data diri saya:
            </p>

            <div className="mb-5 pl-2 sm:pl-4 space-y-1.5">
              {identityRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[135px_12px_1fr] sm:grid-cols-[175px_14px_1fr] items-baseline"
                >
                  <span>{row.label}</span>
                  <span>:</span>
                  <span className="break-words">{renderField(row.value, row.placeholder)}</span>
                </div>
              ))}
            </div>

            <p className="mb-4 text-justify whitespace-pre-line">
              {renderField(
                formData.keunggulanPengalaman,
                'Deskripsi singkat keunggulan dan pengalaman diri Anda akan tampil di bagian ini.'
              )}
            </p>

            <p className="mb-4 text-justify">
              Meskipun baru menyelesaikan masa studi, saya siap beradaptasi dengan cepat, bekerja
              tekun, serta terus mengembangkan kompetensi sesuai kebutuhan perusahaan. Sebagai bahan
              pertimbangan, turut saya lampirkan daftar riwayat hidup (CV), ijazah atau transkrip
              nilai, serta dokumen pendukung lainnya.
            </p>

            <p className="mb-10 text-justify">
              Besar harapan saya untuk dapat diberikan kesempatan berdiskusi lebih lanjut melalui
              tahap wawancara. Atas perhatian dan kesempatan yang Bapak/Ibu berikan, saya ucapkan
              terima kasih.
            </p>

            <div className="flex justify-end mt-8">
              <div className="w-56 text-left">
                <p className="mb-16">Hormat saya,</p>
                <p className="font-semibold">
                  {renderField(formData.namaLengkap, 'Nama Lengkap')}
                </p>
              </div>
            </div>
          </>
        )}

        {/* Template 1: Formal Standar (Bahasa Indonesia) */}
        {letterStyle === 'formal' && (
          <>
            <div className="mb-6 space-y-0.5">
              <div className="grid grid-cols-[84px_12px_1fr]">
                <span>Perihal</span>
                <span>:</span>
                <span className="font-semibold">Lamaran Pekerjaan</span>
              </div>
              <div className="grid grid-cols-[84px_12px_1fr]">
                <span>Lampiran</span>
                <span>:</span>
                <span>1 (Satu) Berkas</span>
              </div>
            </div>

            <div className="mb-6">
              <p>Kepada Yth.</p>
              <p>HRD / Bapak/Ibu Pimpinan</p>
              <p className="font-semibold">
                {renderField(formData.namaPerusahaan, 'Nama Perusahaan Tujuan')}
              </p>
              <p>Di Tempat</p>
            </div>

            <p className="mb-4">Dengan hormat,</p>

            <p className="mb-4 text-justify">
              Berdasarkan informasi lowongan pekerjaan yang saya peroleh, dengan ini saya mengajukan
              permohonan lamaran pekerjaan untuk mengisi posisi{' '}
              <span className="font-semibold">
                {renderField(formData.posisiDilamar, 'Posisi yang Dilamar')}
              </span>{' '}
              di {renderField(formData.namaPerusahaan, 'Nama Perusahaan Tujuan')}. Adapun data diri
              saya adalah sebagai berikut:
            </p>

            <div className="mb-5 pl-2 sm:pl-4 space-y-1.5">
              {identityRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[135px_12px_1fr] sm:grid-cols-[175px_14px_1fr] items-baseline"
                >
                  <span>{row.label}</span>
                  <span>:</span>
                  <span className="break-words">{renderField(row.value, row.placeholder)}</span>
                </div>
              ))}
            </div>

            <p className="mb-4 text-justify whitespace-pre-line">
              {renderField(
                formData.keunggulanPengalaman,
                'Deskripsi singkat keunggulan dan pengalaman diri Anda akan tampil di bagian ini.'
              )}
            </p>

            <p className="mb-4 text-justify">
              Sebagai bahan pertimbangan Bapak/Ibu, bersama surat ini turut saya lampirkan daftar
              riwayat hidup (CV) serta dokumen pendukung lainnya.
            </p>

            <p className="mb-10 text-justify">
              Demikian surat lamaran pekerjaan ini saya sampaikan dengan sebenar-benarnya. Besar
              harapan saya untuk dapat diberikan kesempatan mengikuti tahap seleksi dan wawancara
              lebih lanjut. Atas perhatian dan kesempatan yang Bapak/Ibu berikan, saya ucapkan terima
              kasih.
            </p>

            <div className="flex justify-end mt-8">
              <div className="w-56 text-left">
                <p className="mb-16">Hormat saya,</p>
                <p className="font-semibold">
                  {renderField(formData.namaLengkap, 'Nama Lengkap')}
                </p>
              </div>
            </div>
          </>
        )}
      </article>
    </div>
  );
};
