import { ArrowDownRight, ArrowUpRight, ReceiptText, Wallet, Tags, ChartNoAxesCombined } from "lucide-react";
import { formatCurrency } from "../utils/format";

const cards = [
  { key: "spent", label: "Total spent", icon: Wallet, tint: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300" },
  { key: "count", label: "Total expenses", icon: ReceiptText, tint: "bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-300" },
  { key: "category", label: "Top category", icon: Tags, tint: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300" },
  { key: "average", label: "Average spend", icon: ChartNoAxesCombined, tint: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300" }
];

export default function SummaryCards({ expenses }) {
  const total = expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const counts = expenses.reduce((acc, item) => { const key = item.category || "Other"; acc[key] = (acc[key] || 0) + 1; return acc; }, {});
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
  const values = { spent: formatCurrency(total), count: expenses.length.toLocaleString("en-IN"), category: top, average: formatCurrency(expenses.length ? total / expenses.length : 0) };

  return (
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(({ key, label, icon: Icon, tint }, index) => (
        <article key={key} className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-800 dark:bg-[#1a1e29]">
          <div className="flex items-center justify-between"><p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p><span className={`grid h-9 w-9 place-items-center rounded-xl ${tint}`}><Icon size={18} /></span></div>
          <p className="mt-4 truncate font-display text-[25px] font-extrabold tracking-tight text-slate-900 dark:text-white">{values[key]}</p>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-400"><span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">{index === 0 ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{index === 0 ? "All time" : index === 1 ? "Records" : index === 2 ? "By frequency" : "Per transaction"}</span><span>·</span><span>Based on your data</span></div>
        </article>
      ))}
    </section>
  );
}