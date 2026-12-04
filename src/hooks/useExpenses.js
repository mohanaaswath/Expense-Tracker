import { useCallback, useEffect, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "../utils/firebase";

const getExpensesCollection = (userId) =>
  collection(db, "users", userId, "expenses");

export const useExpenses = (user) => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(Boolean(user));
  const [error, setError] = useState(null);
  const userId = user?.uid;

  const fetchExpenses = useCallback(async () => {
    if (!userId) {
      setExpenses([]);
      setLoading(false);
      setError(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const expensesQuery = query(
        getExpensesCollection(userId),
        orderBy("date", "desc"),
      );
      const snapshot = await getDocs(expensesQuery);
      setExpenses(
        snapshot.docs.map((expenseDoc) => ({
          id: expenseDoc.id,
          ...expenseDoc.data(),
        })),
      );
    } catch (fetchError) {
      setError(fetchError.message);
      console.error("Error fetching expenses:", fetchError);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    if (!userId) {
      setExpenses([]);
      setLoading(false);
      setError(null);
      return undefined;
    }

    setLoading(true);
    const expensesQuery = query(
      getExpensesCollection(userId),
      orderBy("date", "desc"),
    );
    const unsubscribe = onSnapshot(
      expensesQuery,
      (snapshot) => {
        setExpenses(
          snapshot.docs.map((expenseDoc) => ({
            id: expenseDoc.id,
            ...expenseDoc.data(),
          })),
        );
        setError(null);
        setLoading(false);
      },
      (snapshotError) => {
        setError(snapshotError.message);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [userId]);

  const addExpense = async (expense) => {
    if (!userId) return { success: false, error: "Not authenticated" };

    try {
      const expenseData = {
        ...expense,
        amount: Number(expense.amount),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      const expenseRef = await addDoc(getExpensesCollection(userId), expenseData);
      const savedExpense = { ...expense, id: expenseRef.id };
      setExpenses((current) => [
        savedExpense,
        ...current.filter((item) => item.id !== savedExpense.id),
      ].sort((a, b) => b.date.localeCompare(a.date)));
      return { success: true, data: savedExpense };
    } catch (saveError) {
      console.error("Error adding expense:", saveError);
      return { success: false, error: saveError.message };
    }
  };

  const updateExpense = async (id, updates) => {
    if (!userId) return { success: false, error: "Not authenticated" };

    try {
      const expenseRef = doc(db, "users", userId, "expenses", id);
      const expenseUpdates = {
        ...updates,
        amount: Number(updates.amount),
        updatedAt: serverTimestamp(),
      };
      await updateDoc(expenseRef, expenseUpdates);
      const updatedExpense = { ...updates, amount: Number(updates.amount), id };
      setExpenses((current) =>
        current.map((expense) =>
          expense.id === id ? { ...expense, ...updatedExpense } : expense,
        ),
      );
      return { success: true, data: updatedExpense };
    } catch (updateError) {
      console.error("Error updating expense:", updateError);
      return { success: false, error: updateError.message };
    }
  };

  const deleteExpense = async (id) => {
    if (!userId) return { success: false, error: "Not authenticated" };

    try {
      await deleteDoc(doc(db, "users", userId, "expenses", id));
      setExpenses((current) => current.filter((expense) => expense.id !== id));
      return { success: true };
    } catch (deleteError) {
      console.error("Error deleting expense:", deleteError);
      return { success: false, error: deleteError.message };
    }
  };

  return {
    expenses,
    loading,
    error,
    addExpense,
    updateExpense,
    deleteExpense,
    refetch: fetchExpenses,
  };
};
