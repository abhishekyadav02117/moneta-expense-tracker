import { useCallback, useEffect, useState } from "react";
import { expenseApi } from "../services/api";

export function useExpenses() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadExpenses = useCallback(async (quiet = false) => {
    if (quiet) setRefreshing(true); else setLoading(true);
    setError("");
    try {
      const data = await expenseApi.getAll();
      setExpenses(data.map((item) => ({ ...item, amount: Number(item.amount) || 0 })));
    } catch (err) {
      setError(err.message || "Something went wrong while loading expenses.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { loadExpenses(); }, [loadExpenses]);

  const addExpense = async (values) => {
    const created = await expenseApi.create(values);
    await loadExpenses(true);
    return created;
  };
  const updateExpense = async (id, values) => {
    const updated = await expenseApi.update(id, values);
    await loadExpenses(true);
    return updated;
  };
  const deleteExpense = async (id) => {
    await expenseApi.remove(id);
    setExpenses((current) => current.filter((item) => String(item.id ?? item._id) !== String(id)));
  };

  return { expenses, loading, refreshing, error, loadExpenses, addExpense, updateExpense, deleteExpense };
}