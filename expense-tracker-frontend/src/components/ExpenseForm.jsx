import { useEffect, useState } from "react";
import { X, CalendarDays, IndianRupee, Tag, Type } from "lucide-react";

const categories = ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Health", "Education", "Travel", "Other"];
const initial = { title: "", amount: "", category: "Food" };

export default function ExpenseForm({ open, onClose, onSubmit, expense, busy }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      setForm(expense ? { title: expense.title || "", amount: String(expense.amount ?? ""), category: expense.category || "Other" } : initial);
      setErrors({});
    }
  }, [open, expense]);

  if (!open) return null;
  const update = (key, value) => { setForm((old) => ({ ...old, [key]: value })); setErrors((old) => ({ ...old, [key]: "" })); };
  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (!form.title.trim()) next.title = "Give this expense a title.";
    if (form.amount === "" || !Number.isFinite(Number(form.amount)) || Number(form.amount) <= 0) next.amount = "Enter an amount greater than zero.";
    if (Object.keys(next).length) { setErrors(next); return; }
    await onSubmit({ title: form.title.trim(), amount: Number(form.amount), category: form.category });
  };

  const field = "mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:bg-slate-950";
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/45 p-0 backdrop-blur-[3px] sm:items-center sm:p-4" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="expense-modal-title" className="w-full max-w-[480px] rounded-t-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:rounded-3xl dark:border-slate-700 dark:bg-[#1c202c]">
        <div className="mb-6 flex items-start justify-between"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-indigo-500">{expense ? "Update record" : "New transaction"}</p><h2 id="expense-modal-title" className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">{expense ? "Edit expense" : "Add an expense"}</h2><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Keep every rupee accounted for.</p></div><button onClick={onClose} className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Close form"><X size={19} /></button></div>
        <form onSubmit={submit} className="space-y-4">
          <label className="block"><span className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200"><Type size={15} /> Expense title</span><input autoFocus value={form.title} onChange={(e) => update("title", e.target.value)} placeholder="e.g. Morning coffee" className={field} maxLength={90} />{errors.title && <span className="mt-1 block text-xs font-medium text-rose-500">{errors.title}</span>}</label>
          <label className="block"><span className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200"><IndianRupee size={15} /> Amount</span><input type="number" min="0.01" step="0.01" value={form.amount} onChange={(e) => update("amount", e.target.value)} placeholder="0.00" className={field} />{errors.amount && <span className="mt-1 block text-xs font-medium text-rose-500">{errors.amount}</span>}</label>
          <label className="block"><span className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200"><Tag size={15} /> Category</span><select value={form.category} onChange={(e) => update("category", e.target.value)} className={field}>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
          <div className="flex gap-3 pt-2"><button type="button" onClick={onClose} className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">Cancel</button><button disabled={busy} className="flex-1 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">{busy ? "Saving…" : expense ? "Save changes" : "Add expense"}</button></div>
        </form>
      </section>
    </div>
  );
}