import React, { useEffect, useState } from 'react';
import { QrCode } from 'lucide-react';

interface DownloadSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DownloadSuccessModal: React.FC<DownloadSuccessModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [imgSrc, setImgSrc] = useState<string>('/assets/aistudio/qris_fe69ee18.png');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleImageError = () => {
    if (imgSrc !== '/qris.png') {
      setImgSrc('/qris.png');
      return;
    }
    setImgFailed(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-labelledby="download-modal-title"
      style={{ display: isOpen ? 'flex' : 'none' }}
      onClick={onClose}
      className={`no-print fixed inset-0 z-50 items-center justify-center p-4 bg-[#111827]/40 backdrop-blur-[4px] ${
        isOpen ? 'modal-overlay-open' : ''
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid #CBD5E1',
          boxShadow: '0 20px 40px rgba(17, 24, 39, 0.12)',
        }}
        className={`w-full max-w-sm rounded-2xl p-6 text-center ${
          isOpen ? 'modal-card-open' : ''
        }`}
      >
        <h3
          id="download-modal-title"
          className="text-lg font-bold text-[#111827] leading-snug mb-5"
        >
          Surat Lamaran Berhasil Diunduh!
        </h3>

        <div className="flex justify-center mb-5">
          {!imgFailed ? (
            <div className="bg-white p-2.5 rounded-xl border border-[#CBD5E1] shadow-sm">
              <img
                src={imgSrc}
                alt="Kode QRIS Ahf.hy"
                width={220}
                height={220}
                referrerPolicy="no-referrer"
                onError={handleImageError}
                className="w-[220px] h-[220px] object-contain block bg-white"
              />
            </div>
          ) : (
            <div className="w-[220px] h-[220px] rounded-xl border border-[#CBD5E1] bg-white flex flex-col items-center justify-center gap-2 text-[#111827] p-4 shadow-sm">
              <QrCode className="w-12 h-12 text-[#374151]" aria-hidden="true" />
              <span className="text-xs font-medium text-[#374151]">QRIS tidak dapat dimuat</span>
            </div>
          )}
        </div>

        <p className="text-sm text-[#374151] leading-relaxed mb-6 font-medium">
          Terima kasih sudah menggunakan Ahf.hy dan membantu developer agar website ini terus
          gratis.
        </p>

        <button
          type="button"
          onClick={onClose}
          className="btn-obsidian w-full py-2.5 px-5 rounded-lg text-white text-sm font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] focus-visible:ring-offset-2"
        >
          Tutup
        </button>
      </div>
    </div>
  );
};
