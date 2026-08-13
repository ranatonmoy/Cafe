import React from 'react';
import { CheckCircle2, AlertCircle, Info, X, Sparkles } from 'lucide-react';

export const Toast = ({ toast, onClose }) => {
  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 size={20} className="text-emerald-400" />,
    warning: <AlertCircle size={20} className="text-cafeamber" />,
    error: <AlertCircle size={20} className="text-rose-400" />,
    info: <Sparkles size={20} className="text-cafeamber" />
  };

  const borders = {
    success: 'border-emerald-500/40 bg-cafesurface/95 text-emerald-100 shadow-emerald-500/10',
    warning: 'border-cafeamber/40 bg-cafesurface/95 text-cafewarm shadow-cafeamber/10',
    error: 'border-rose-500/40 bg-cafesurface/95 text-rose-100 shadow-rose-500/10',
    info: 'border-cafeamber/40 bg-cafesurface/95 text-cafewarm shadow-cafeamber/10'
  };

  return (
    <div className="fixed bottom-24 right-4 sm:right-6 z-[60] animate-bounce-short">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl border backdrop-blur-xl shadow-2xl ${borders[toast.type] || borders.info}`}>
        {icons[toast.type] || icons.info}
        <span className="text-xs font-bold font-main">{toast.message}</span>
        <button onClick={onClose} className="opacity-70 hover:opacity-100 transition-opacity ml-2 text-cafeamber">
          <X size={16} />
        </button>
      </div>
    </div>
  );
};
