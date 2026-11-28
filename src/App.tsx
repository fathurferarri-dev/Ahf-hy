import { useState } from 'react';
import { Check, Copy, FileDown, Printer } from 'lucide-react';
import { A4Preview } from './components/A4Preview';
import { DownloadSuccessModal } from './components/DownloadSuccessModal';
import { LetterForm } from './components/LetterForm';
import { ApplicationFormData, LetterStyle } from './types';
import { buildPlainTextLetter, EMPTY_FORM_DATA } from './utils/letterTemplate';

interface Html2PdfChain {
  set: (options: Record<string, unknown>) => Html2PdfChain;
  from: (element: HTMLElement) => Html2PdfChain;
  save: () => Promise<void>;
}

declare global {
  interface Window {
    html2pdf?: () => Html2PdfChain;
  }
}

function buildPdfFilename(namaLengkap: string): string {
  const cleaned = namaLengkap
    .trim()
    .replace(/[\\/:*?"<>|]/g, '')
    .replace(/\s+/g, '_');
  return `Surat_Lamaran_${cleaned || 'Pelamar'}.pdf`;
}

export default function App() {
  const [formData, setFormData] = useState<ApplicationFormData>(EMPTY_FORM_DATA);
  const [letterStyle, setLetterStyle] = useState<LetterStyle>('formal');
  const [letterFont, setLetterFont] = useState<'serif' | 'sans'>('serif');
  const [copied, setCopied] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);

  const handleFieldChange = (field: keyof ApplicationFormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleReset = () => {
    setFormData(EMPTY_FORM_DATA);
  };

  const handleCopyText = async () => {
    const plainText = buildPlainTextLetter(formData, letterStyle);
    try {
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = plainText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const ensureHtml2PdfLoaded = async (): Promise<(() => Html2PdfChain) | null> => {
    if (typeof window.html2pdf === 'function') {
      return window.html2pdf;
    }

    await new Promise<void>((resolve, reject) => {
      const existing = document.querySelector<HTMLScriptElement>('script[data-html2pdf-cdn="true"]');
      if (existing) {
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => reject(new Error('Gagal memuat html2pdf.js')), {
          once: true,
        });
        return;
      }

      const script = document.createElement('script');
      script.src =
        'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
      script.crossOrigin = 'anonymous';
      script.referrerPolicy = 'no-referrer';
      script.dataset.html2pdfCdn = 'true';
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Gagal memuat html2pdf.js'));
      document.head.appendChild(script);
    });

    return typeof window.html2pdf === 'function' ? window.html2pdf : null;
  };

  const handleDownloadPdf = async () => {
    const sheetElement = document.getElementById('a4-letter-sheet');
    if (!sheetElement || isGeneratingPdf) return;

    setIsGeneratingPdf(true);
    try {
      const html2pdfFn = await ensureHtml2PdfLoaded();
      if (!html2pdfFn) {
        window.print();
        return;
      }

      const filename = buildPdfFilename(formData.namaLengkap);

      await html2pdfFn()
        .set({
          margin: 0,
          filename,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: {
            scale: 2,
            useCORS: true,
            backgroundColor: '#ffffff',
            scrollY: 0,
            onclone: (clonedDoc: Document) => {
              clonedDoc.querySelectorAll('style').forEach((el) => el.remove());
              clonedDoc.querySelectorAll('link[rel="stylesheet"]').forEach((el) => {
                const href = el.getAttribute('href') || '';
                if (!href.includes('fonts.googleapis.com')) {
                  el.remove();
                }
              });

              clonedDoc.documentElement.removeAttribute('class');
              clonedDoc.body.removeAttribute('class');

              const safeStyle = clonedDoc.createElement('style');
              safeStyle.textContent = `
                *, *::before, *::after {
                  box-sizing: border-box;
                  margin: 0;
                  padding: 0;
                  border: 0 solid #cbd5e1;
                }
                html, body {
                  background-color: #ffffff;
                  color: #111827;
                  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                }
                .print-only-container {
                  background-color: #ffffff;
                  padding: 0;
                  margin: 0;
                  border: none;
                }
                #a4-letter-sheet {
                  width: 794px;
                  max-width: 794px;
                  min-height: 1122px;
                  padding: 64px 72px;
                  margin: 0;
                  border: none;
                  box-shadow: none;
                  background-color: #ffffff;
                  color: #000000;
                  font-size: 14px;
                  line-height: 1.65;
                }
                #a4-letter-sheet.font-serif {
                  font-family: "Times New Roman", Times, Georgia, serif;
                }
                #a4-letter-sheet.font-sans {
                  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                }
                #a4-letter-sheet .a4-placeholder {
                  color: #9ca3af;
                  font-style: italic;
                }
                #a4-letter-sheet .a4-filled {
                  color: #000000;
                }
                #a4-letter-sheet .text-right { text-align: right; }
                #a4-letter-sheet .text-left { text-align: left; }
                #a4-letter-sheet .text-justify { text-align: justify; }
                #a4-letter-sheet .font-semibold { font-weight: 600; }
                #a4-letter-sheet .whitespace-pre-line { white-space: pre-line; }
                #a4-letter-sheet .break-words { overflow-wrap: break-word; }
                #a4-letter-sheet .mb-4 { margin-bottom: 16px; }
                #a4-letter-sheet .mb-5 { margin-bottom: 20px; }
                #a4-letter-sheet .mb-6 { margin-bottom: 24px; }
                #a4-letter-sheet .mb-10 { margin-bottom: 40px; }
                #a4-letter-sheet .mb-16 { margin-bottom: 64px; }
                #a4-letter-sheet .mt-8 { margin-top: 32px; }
                #a4-letter-sheet .pl-2 { padding-left: 16px; }
                #a4-letter-sheet .space-y-0\\.5 > * + * { margin-top: 2px; }
                #a4-letter-sheet .space-y-1\\.5 > * + * { margin-top: 6px; }
                #a4-letter-sheet .flex { display: flex; }
                #a4-letter-sheet .justify-end { justify-content: flex-end; }
                #a4-letter-sheet .w-56 { width: 224px; }
                #a4-letter-sheet [class*="grid-cols-[84px"] {
                  display: flex;
                  align-items: flex-start;
                }
                #a4-letter-sheet [class*="grid-cols-[84px"] > span:nth-child(1) { width: 84px; flex-shrink: 0; }
                #a4-letter-sheet [class*="grid-cols-[84px"] > span:nth-child(2) { width: 12px; flex-shrink: 0; }
                #a4-letter-sheet [class*="grid-cols-[84px"] > span:nth-child(3) { flex: 1; min-width: 0; }

                #a4-letter-sheet [class*="grid-cols-[92px"] {
                  display: flex;
                  align-items: flex-start;
                }
                #a4-letter-sheet [class*="grid-cols-[92px"] > span:nth-child(1) { width: 92px; flex-shrink: 0; }
                #a4-letter-sheet [class*="grid-cols-[92px"] > span:nth-child(2) { width: 12px; flex-shrink: 0; }
                #a4-letter-sheet [class*="grid-cols-[92px"] > span:nth-child(3) { flex: 1; min-width: 0; }

                #a4-letter-sheet [class*="grid-cols-[135px"] {
                  display: flex;
                  align-items: flex-start;
                }
                #a4-letter-sheet [class*="grid-cols-[135px"] > span:nth-child(1) { width: 175px; flex-shrink: 0; }
                #a4-letter-sheet [class*="grid-cols-[135px"] > span:nth-child(2) { width: 14px; flex-shrink: 0; }
                #a4-letter-sheet [class*="grid-cols-[135px"] > span:nth-child(3) { flex: 1; min-width: 0; }
              `;
              clonedDoc.head.appendChild(safeStyle);
            },
          },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        })
        .from(sheetElement)
        .save();

      setShowDownloadModal(true);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <div className="workspace-bg min-h-screen flex flex-col text-[#111827]">
      {/* Subtle Cool-Gray Ambient Glows (#E2E8F0) */}
      <div className="ambient-orbs no-print" aria-hidden="true">
        <div className="orb orb-slate-tl" />
        <div className="orb orb-slate-tr" />
        <div className="orb orb-slate-bl" />
      </div>

      {/* Header / Navbar (Minimalist Pro Frosted Glass) */}
      <header className="no-print glass-navbar sticky top-0 z-20 text-[#111827]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 min-w-0">
            <a
              href="#top"
              className="text-2xl font-bold tracking-tight text-[#111827] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] rounded"
            >
              Ahf<span className="text-[#374151]">.</span>hy
            </a>
            <p className="text-xs sm:text-sm text-[#374151] font-normal truncate">
              Buat Surat Lamaran Kerja Instan &amp; Rapi
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#111827] bg-white border border-[#CBD5E1] rounded-lg hover:bg-[#F3F4F6] shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] focus-visible:ring-offset-2"
            >
              <Printer className="w-4 h-4 text-[#374151]" aria-hidden="true" />
              <span>Cetak / Simpan PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main 2-Column Workspace */}
      <main id="top" className="relative z-10 flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Bagian Kiri: Formulir Isian */}
          <div className="no-print lg:col-span-5">
            <LetterForm
              formData={formData}
              letterStyle={letterStyle}
              onStyleChange={setLetterStyle}
              onChange={handleFieldChange}
              onReset={handleReset}
            />
          </div>

          {/* Bagian Kanan: Pratinjau Kertas A4 */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="no-print flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <h2 className="text-sm font-bold text-[#111827] whitespace-nowrap">
                  Pratinjau Kertas A4
                </h2>
                <div
                  role="group"
                  aria-label="Pilihan Jenis Huruf Surat"
                  className="inline-flex items-center p-1 bg-white/85 border border-[#CBD5E1] rounded-lg backdrop-blur-md shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setLetterFont('serif')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      letterFont === 'serif'
                        ? 'bg-[#18181B] text-white shadow-xs'
                        : 'text-[#374151] hover:text-[#111827]'
                    }`}
                  >
                    Times New Roman
                  </button>
                  <button
                    type="button"
                    onClick={() => setLetterFont('sans')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      letterFont === 'sans'
                        ? 'bg-[#18181B] text-white shadow-xs'
                        : 'text-[#374151] hover:text-[#111827]'
                    }`}
                  >
                    Sans Modern
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#111827] bg-white/85 border border-[#CBD5E1] rounded-lg hover:bg-white shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer backdrop-blur-md"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#111827]" aria-hidden="true" />
                      <span className="text-[#111827]">Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#374151]" aria-hidden="true" />
                      <span>Salin Teks</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <A4Preview formData={formData} letterFont={letterFont} letterStyle={letterStyle} />

            {/* Tombol Download Surat (PDF) Hitam Elegan (#18181B) */}
            <div className="no-print flex justify-end pt-1">
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={isGeneratingPdf}
                className="btn-obsidian w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white rounded-xl disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] focus-visible:ring-offset-2"
              >
                <FileDown className="w-4 h-4" aria-hidden="true" />
                <span>{isGeneratingPdf ? 'Memproses PDF...' : 'Download Surat (PDF)'}</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="no-print relative z-10 glass-panel border-x-0 border-b-0 py-4 px-4 text-center">
        <p className="text-xs sm:text-sm text-[#374151] font-medium">
          &copy; 2026 Ahf.hy - All Rights Reserved
        </p>
      </footer>

      <DownloadSuccessModal
        isOpen={showDownloadModal}
        onClose={() => setShowDownloadModal(false)}
      />
    </div>
  );
}
