import { Search, SlidersHorizontal, X } from "lucide-react";

const categories = ["All categories", "Food", "Transport", "Shopping", "Bills", "Entertainment", "Health", "Education", "Travel", "Other"];

export default function ExpenseFilters({ search, setSearch, category, setCategory, sort, setSort, count, onClear }) {
  const hasFilters = search || category !== "All categories" || sort !== "newest";
  const selectClass = "h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-600 outline-none transition focus:border-indigo-400 dark:border-slate-700 dark:bg-[#1a1e29] dark:text-slate-300";
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-[#1a1e29]">
      <div className="flex flex-wrap items-center justify-between gap-2"><div className="flex items-center gap-2"><SlidersHorizontal size={16} className="text-indigo-500" /><h3 className="text-sm font-bold text-slate-800 dark:text-white">Transactions</h3><span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">{count}</span></div>{hasFilters && <button onClick={onClear} className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"><X size={13} /> Clear filters</button>}</div>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-[minmax(220px,1fr)_190px_190px]">
        <div className="relative"><Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search expenses…" className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:bg-slate-950" /></div>
        <select aria-label="Filter by category" value={category} onChange={(e) => setCategory(e.target.value)} className={selectClass}>{categories.map((item) => <option key={item}>{item}</option>)}</select>
        <select aria-label="Sort expenses" value={sort} onChange={(e) => setSort(e.target.value)} className={selectClass}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="high">Amount: high to low</option><option value="low">Amount: low to high</option><option value="az">Title: A to Z</option></select>
      </div>
    </div>
  );
}