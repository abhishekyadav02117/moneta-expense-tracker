import { ArrowDownLeft, ArrowUpRight, MoreHorizontal, Pencil, Trash2, Receipt, Utensils, CarFront, ShoppingBag, House, HeartPulse, GraduationCap, Plane, Clapperboard, Shapes } from "lucide-react";
import { formatCurrency, formatDate, getExpenseDate, getExpenseId } from "../utils/format";

const categoryMeta = {
  Food: { icon: Utensils, color: "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-300" },
  Transport: { icon: CarFront, color: "bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-300" },
  Shopping: { icon: ShoppingBag, color: "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300" },
  Bills: { icon: House, color: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300" },
  Health: { icon: HeartPulse, color: "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300" },
  Education: { icon: GraduationCap, color: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300" },
  Travel: { icon: Plane, color: "bg-cyan-50 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-300" },
  Entertainment: { icon: Clapperboard, color: "bg-pink-50 text-pink-600 dark:bg-pink-500/10 dark:text-pink-300" },
  Other: { icon: Shapes, color: "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300" }
};

function ExpenseRow({ expense, onEdit, onDelete }) {
  const meta = categoryMeta[expense.category] || categoryMeta.Other;
  const Icon = meta.icon;
  return (
    <div className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-slate-100 px-4 py-4 transition last:border-0 hover:bg-slate-50/80 sm:grid-cols-[minmax(0,1.7fr)_minmax(110px,.8fr)_minmax(100px,.8fr)_auto] sm:px-5 dark:border-slate-800 dark:hover:bg-slate-800/30">
      <div className="flex min-w-0 items-center gap-3"><span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${meta.color}`}><Icon size={18} /></span><div className="min-w-0"><p className="truncate text-sm font-bold text-slate-800 dark:text-slate-100">{expense.title || "Untitled expense"}</p><p className="mt-0.5 text-xs text-slate-400">{formatDate(getExpenseDate(expense))}</p></div></div>
      <div className="hidden sm:block"><span className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-300">{expense.category || "Other"}</span></div>
      <div className="text-right sm:text-left"><p className="text-sm font-extrabold tabular-nums text-slate-900 dark:text-white">{formatCurrency(expense.amount)}</p><p className="mt-0.5 text-[11px] text-slate-400 sm:hidden">{expense.category || "Other"}</p></div>
      <div className="flex items-center justify-end gap-1 opacity-100 transition sm:opacity-60 sm:group-hover:opacity-100"><button onClick={() => onEdit(expense)} aria-label={`Edit ${expense.title}`} className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"><Pencil size={15} /></button><button onClick={() => onDelete(expense)} aria-label={`Delete ${expense.title}`} className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"><Trash2 size={15} /></button></div>
    </div>
  );
}

export default function ExpenseList({ expenses, onEdit, onDelete, onAdd }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft dark:border-slate-800 dark:bg-[#1a1e29]">
      <div className="hidden grid-cols-[minmax(0,1.7fr)_minmax(110px,.8fr)_minmax(100px,.8fr)_auto] border-b border-slate-100 bg-slate-50/70 px-5 py-3 text-[10px] font-extrabold uppercase tracking-[.13em] text-slate-400 sm:grid dark:border-slate-800 dark:bg-slate-900/40"><span>Expense</span><span>Category</span><span>Amount</span><span className="text-right">Actions</span></div>
      {expenses.length ? expenses.map((expense, index) => <ExpenseRow key={getExpenseId(expense) ?? `${expense.title}-${index}`} expense={expense} onEdit={onEdit} onDelete={onDelete} />) : (
        <div className="flex flex-col items-center px-6 py-14 text-center"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-indigo-50 text-indigo-500 dark:bg-indigo-500/10"><Receipt size={25} /></span><h3 className="mt-4 font-display text-lg font-extrabold text-slate-800 dark:text-white">Nothing to see here</h3><p className="mt-1 max-w-xs text-sm leading-6 text-slate-500 dark:text-slate-400">No expenses match your filters. Add a transaction or try a different search.</p><button onClick={onAdd} className="mt-5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-indigo-700">Add your first expense</button></div>
      )}
    </section>
  );
}