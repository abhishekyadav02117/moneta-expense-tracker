import { useEffect } from "react";
import { CheckCircle2, AlertCircle, X } from "lucide-react";

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onClose, 3600);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;
  const success = toast.type === "success";
  const Icon = success ? CheckCircle2 : AlertCircle;
  return (
    <div className="fixed right-4 top-4 z-[70] flex w-[min(92vw,390px)] items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-700 dark:bg-[#202431]" role="status">
      <Icon size={20} className={success ? "mt-0.5 text-emerald-500" : "mt-0.5 text-rose-500"} />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold text-slate-800 dark:text-white">{success ? "All set" : "Something went wrong"}</p>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-300">{toast.message}</p>
      </div>
      <button onClick={onClose} aria-label="Dismiss notification" className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"><X size={16} /></button>
    </div>
  );
}