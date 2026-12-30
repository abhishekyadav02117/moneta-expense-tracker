import crypto from "node:crypto";
import { getExpensesFromFile, writeExpensesToFile } from "../utils/fileHelper.js";

export async function createExpense(req, res) {
    const { title, amount, category } = req.body || {};

    if (!title?.trim()) {
        return res.status(400).json({
            success: false,
            message: "Title is required",
        });
    }

    if (typeof amount !== "number" || amount <= 0) {
        return res.status(400).json({
            success: false,
            message: "Valid amount is required",
        });
    }

    const newExpense = {
        id: crypto.randomUUID(),
        title: title.trim(),
        amount,
        category: category?.trim() || "General",
        createdAt: Date.now(),
    };

    const expenses = await getExpensesFromFile();
    expenses.push(newExpense);
    await writeExpensesToFile(expenses);

    res.status(201).json({
        success: true,
        message: "Expense created successfully",
        data: newExpense,
    });
}

export async function getAllExpenses(req, res) {
    const expenses = await getExpensesFromFile();

    res.status(200).json({
        success: true,
        message: "Expenses fetched successfully",
        data: expenses,
    });
}

export async function getExpenseById(req, res) {
    const { id } = req.params;
    const expenses = await getExpensesFromFile();

    const expense = expenses.find((item) => item.id === id);

    if (!expense) {
        return res.status(404).json({
            success: false,
            message: "Expense not found",
        });
    }

    res.status(200).json({
        success: true,
        message: "Expense fetched successfully",
        data: expense,
    });
}

export async function updateExpense(req, res) {
    const { id } = req.params;
    const { title, amount, category } = req.body || {};

    const expenses = await getExpensesFromFile();
    const expenseToUpdate = expenses.find((item) => item.id === id);

    if (!expenseToUpdate) {
        return res.status(404).json({
            success: false,
            message: "Expense not found",
        });
    }

    if (title?.trim()) {
        expenseToUpdate.title = title.trim();
    }

    if (typeof amount === "number" && amount > 0) {
        expenseToUpdate.amount = amount;
    }

    if (category?.trim()) {
        expenseToUpdate.category = category.trim();
    }

    await writeExpensesToFile(expenses);

    res.status(200).json({
        success: true,
        message: "Expense updated successfully",
        data: expenseToUpdate,
    });
}

export async function deleteExpense(req, res) {
    const { id } = req.params;
    const expenses = await getExpensesFromFile();

    const expenseToDelete = expenses.find((item) => item.id === id);

    if (!expenseToDelete) {
        return res.status(404).json({
            success: false,
            message: "Expense not found",
        });
    }

    const updatedExpenses = expenses.filter((item) => item.id !== id);
    await writeExpensesToFile(updatedExpenses);

    res.status(200).json({
        success: true,
        message: "Expense deleted successfully",
    });
}