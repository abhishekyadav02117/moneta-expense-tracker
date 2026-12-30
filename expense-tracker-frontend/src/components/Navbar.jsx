import { LayoutDashboard, Moon, Sun, Wallet, Plus } from "lucide-react";

export default function Navbar({ dark, onToggleTheme, total, onAdd }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-[#171a24]/90">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-9">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"><Wallet size={20} strokeWidth={2.3} /></div>
          <div><p className="font-display text-[17px] font-extrabold tracking-tight text-slate-900 dark:text-white">moneta<span className="text-indigo-500">.</span></p><p className="hidden text-[10px] font-semibold uppercase tracking-[.18em] text-slate-400 sm:block">Personal finance</p></div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 sm:flex dark:border-slate-700 dark:bg-slate-800/70">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /><span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Total tracked</span><span className="text-sm font-bold tabular-nums text-slate-900 dark:text-white">{total}</span>
          </div>
          <button onClick={onToggleTheme} aria-label="Toggle color theme" className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
          <button onClick={onAdd} className="flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-700 sm:px-4"><Plus size={17} /><span className="hidden sm:inline">Add expense</span><span className="sm:hidden">Add</span></button>
        </div>
      </div>
    </header>
  );
}