
import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CircleHelp,
  RefreshCw,
  Sparkles,
} from "lucide-react";

import Navbar from "./components/Navbar";
import SummaryCards from "./components/SummaryCards";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseFilters from "./components/ExpenseFilters";
import ExpenseList from "./components/ExpenseList";
import Toast from "./components/Toast";
import LoadingState from "./components/LoadingState";

import { useExpenses } from "./hooks/useExpenses";
import { getExpenseDate, getExpenseId } from "./utils/format";

export default function App() {
  const {
    expenses,
    loading,
    refreshing,
    error,
    loadExpenses,
    addExpense,
    updateExpense,
    deleteExpense,
  } = useExpenses();

  const [dark, setDark] = useState(
    () => localStorage.getItem("moneta-theme") === "dark"
  );

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All categories");
  const [sort, setSort] = useState("newest");

  // Dynamic greeting based on system time
  const currentHour = new Date().getHours();

  let greeting = "";

  if (currentHour >= 5 && currentHour < 12) {
    greeting = "Good morning";
  } else if (currentHour >= 12 && currentHour < 17) {
    greeting = "Good afternoon";
  } else if (currentHour >= 17 || currentHour < 5) {
    greeting = "Good evening";
  }

  const toggleTheme = () => {
    setDark((value) => {
      const next = !value;

      localStorage.setItem(
        "moneta-theme",
        next ? "dark" : "light"
      );

      return next;
    });
  };

  const filtered = useMemo(() => {
    const result = expenses.filter((item) => {
      const matchesSearch = (item.title || "")
        .toLowerCase()
        .includes(search.toLowerCase().trim());

      const matchesCategory =
        category === "All categories" || item.category === category;

      return matchesSearch && matchesCategory;
    });

    return result.sort((a, b) => {
      if (sort === "high") {
        return Number(b.amount) - Number(a.amount);
      }

      if (sort === "low") {
        return Number(a.amount) - Number(b.amount);
      }

      if (sort === "az") {
        return (a.title || "").localeCompare(b.title || "");
      }

      const aDate = new Date(getExpenseDate(a) || 0).getTime();
      const bDate = new Date(getExpenseDate(b) || 0).getTime();

      return sort === "oldest" ? aDate - bDate : bDate - aDate;
    });
  }, [expenses, search, category, sort]);

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (expense) => {
    setEditing(expense);
    setFormOpen(true);
  };

  const notify = (type, message) => {
    setToast({ type, message });
  };

  const handleSubmit = async (values) => {
    setBusy(true);

    try {
      if (editing) {
        const id = getExpenseId(editing);

        if (id == null) {
          throw new Error(
            "This record has no id, so it cannot be updated."
          );
        }

        await updateExpense(id, values);

        notify("success", "Your expense was updated successfully.");
      } else {
        await addExpense(values);

        notify("success", "Your new expense has been added.");
      }

      setFormOpen(false);
      setEditing(null);
    } catch (err) {
      notify("error", err.message || "Could not save this expense.");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (expense) => {
    const id = getExpenseId(expense);

    if (id == null) {
      notify(
        "error",
        "This record has no id, so it cannot be deleted."
      );
      return;
    }

    if (
      !window.confirm(
        `Delete “${expense.title || "this expense"}”? This action cannot be undone.`
      )
    ) {
      return;
    }

    try {
      await deleteExpense(id);
      notify("success", "Expense deleted.");
    } catch (err) {
      notify("error", err.message || "Could not delete this expense.");
    }
  };

  return (
    <div
      className={
        dark
          ? "dark min-h-screen bg-[#11131b]"
          : "min-h-screen bg-[#f7f8fc]"
      }
    >
      <Navbar
        dark={dark}
        onToggleTheme={toggleTheme}
        total={expenses.length}
        onAdd={openAdd}
      />

      <main className="mx-auto max-w-360px px-4 pb-12 pt-8 sm:px-6 lg:px-9 lg:pt-10">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[.15em] text-indigo-600 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300">
              <Sparkles size={12} />
              Your money, in focus
            </div>

            <h1 className="font-display text-[30px] font-extrabold tracking-[-.045em] text-slate-900 sm:text-[36px] dark:text-white">
              {greeting}
              <span className="text-indigo-500">.</span>
            </h1>

            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              A clearer picture of where your money goes.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
            <Activity
              size={15}
              className="text-emerald-500"
            />

            <span>Live overview</span>

            <span className="h-1 w-1 rounded-full bg-slate-300" />

            <span>INR · All time</span>
          </div>
        </div>

        {error && (
          <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-rose-500/20 dark:bg-rose-500/10">
            <div className="flex items-start gap-3">
              <AlertTriangle
                size={19}
                className="mt-0.5 shrink-0 text-rose-500"
              />

              <div>
                <p className="text-sm font-bold text-rose-800 dark:text-rose-200">
                  We couldn’t load your expenses
                </p>

                <p className="mt-1 text-sm text-rose-700/80 dark:text-rose-200/70">
                  {error}
                </p>

                <p className="mt-1 text-xs text-rose-600/80 dark:text-rose-200/60">
                  Make sure your Express API is running at the configured
                  URL and allows this frontend through CORS.
                </p>
              </div>
            </div>

            <button
              onClick={() => loadExpenses()}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-950/30 dark:text-rose-200"
            >
              <RefreshCw size={14} />
              Try again
            </button>
          </div>
        )}

        {loading ? (
          <LoadingState />
        ) : (
          <>
            <SummaryCards expenses={expenses} />

            <div className="mb-4 mt-8">
              <ExpenseFilters
                search={search}
                setSearch={setSearch}
                category={category}
                setCategory={setCategory}
                sort={sort}
                setSort={setSort}
                count={filtered.length}
                onClear={() => {
                  setSearch("");
                  setCategory("All categories");
                  setSort("newest");
                }}
              />
            </div>

            <div className="mb-3 flex items-center justify-between px-1">
              <p className="text-xs font-semibold text-slate-400">
                {filtered.length === expenses.length
                  ? "Your recent activity"
                  : `Showing ${filtered.length} of ${expenses.length} expenses`}
              </p>

              <button
                disabled={refreshing}
                onClick={() => loadExpenses(true)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 transition hover:text-indigo-600 disabled:opacity-50"
              >
                <RefreshCw
                  size={13}
                  className={refreshing ? "animate-spin" : ""}
                />

                Refresh
              </button>
            </div>

            <ExpenseList
              expenses={filtered}
              onEdit={openEdit}
              onDelete={handleDelete}
              onAdd={openAdd}
            />
          </>
        )}

        <footer className="mt-10 flex flex-col items-center justify-center gap-2 border-t border-slate-200/70 pt-5 text-[11px] font-medium text-slate-400 sm:flex-row dark:border-slate-800">
          <span>
            © 2026 Moneta. Spend with intention.
          </span>
        </footer>
      </main>

      <ExpenseForm
        open={formOpen}
        onClose={() => {
          if (!busy) setFormOpen(false);
        }}
        onSubmit={handleSubmit}
        expense={editing}
        busy={busy}
      />

      <Toast
        toast={toast}
        onClose={() => setToast(null)}
      />
    </div>
  );
}
