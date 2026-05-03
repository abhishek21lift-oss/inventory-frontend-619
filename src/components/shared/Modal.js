import { useEffect } from 'react';
import clsx from 'clsx';

export default function Modal({ open, onClose, title, children, footer, size = 'md' }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    if (open) document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  const sizes = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl' };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className={clsx('bg-[#161b27] border border-[#3a4570] rounded-2xl w-full mx-4 max-h-[90vh] overflow-hidden flex flex-col shadow-2xl', sizes[size])}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#2a3450] flex-shrink-0">
          <h2 className="text-[15px] font-semibold text-[#e8eaf0]">{title}</h2>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg bg-[#1e2538] flex items-center justify-center text-[#8b92a8] hover:text-[#e8eaf0] hover:bg-[#252d42] transition-colors text-lg leading-none"
          >
            ×
          </button>
        </div>
        <div className="overflow-y-auto flex-1 px-5 py-4">{children}</div>
        {footer && (
          <div className="flex justify-end gap-2.5 px-5 py-4 border-t border-[#2a3450] flex-shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
