import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, QrCode, X } from 'lucide-react';

interface XhsQrModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  qrImage?: string;
  xhsUrl?: string;
}

/**
 * Accessible Xiaohongshu mini-tool QR code modal shared across HomePage and LabPage.
 */
export function XhsQrModal({
  open,
  onClose,
  title,
  subtitle = '使用小红书 App 扫码直接打开体验',
  qrImage,
  xhsUrl
}: XhsQrModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open || !qrImage) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`《${title}》小红书小工具二维码`}
      data-lenis-prevent
      data-lenis-prevent-wheel
      data-lenis-prevent-touch
      onWheel={(e) => e.stopPropagation()}
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#111111]/75 p-4 backdrop-blur-sm"
    >
      <div
        data-lenis-prevent
        data-lenis-prevent-wheel
        data-lenis-prevent-touch
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[380px] overflow-hidden rounded-[22px] border-2 border-[#111111] bg-[#F7F7F2] shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#111111]/12 bg-white px-5 py-3.5">
          <div>
            <div className="font-mono-tech flex items-center gap-1.5 text-[11px] font-bold text-[#E11D48]">
              <QrCode className="h-3.5 w-3.5" />
              <span>REDNOTE MINI-TOOL · 小红书小工具</span>
            </div>
            <div className="mt-0.5 text-sm font-bold text-[#111111]">《{title}》</div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭小红书二维码弹窗"
            className="btn-tactile inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#111111] bg-white text-[#111111] hover:bg-[#D9F94D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 text-center">
          <div className="mx-auto inline-block rounded-2xl border border-[#111111]/12 bg-white p-4 shadow-sm">
            <img
              src={qrImage}
              alt={`《${title}》小红书小工具二维码`}
              className="h-56 w-56 object-contain"
            />
          </div>
          <p className="mt-4 text-xs leading-relaxed text-[#4B4B48]">{subtitle}</p>
          {xhsUrl && (
            <a
              href={xhsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-tactile mt-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#111111] bg-[#111111] px-4 py-2 text-xs font-bold text-[#D9F94D] hover:bg-[#D9F94D] hover:text-[#111111]"
            >
              <span>直接打开小红书链接</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
