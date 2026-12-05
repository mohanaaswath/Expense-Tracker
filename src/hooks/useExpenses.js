import { useCallback, useEffect, useRef, useState } from "react";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../utils/firebase";

const getExpensesCollection = (userId) =>
  collection(db, "users", userId, "expenses");

const getFirestoreErrorMessage = (error) => {
  if (error?.code === "permission-denied") {
    return "Firestore denied this request. Publish firestore.rules in Firebase Console → Firestore Database → Rules, then try again.";
  }
  if (error?.code === "failed-precondition") {
    return "Cloud Firestore is not ready for this query. Confirm the Firestore database is created in this Firebase project.";
  }
  if (error?.code === "unavailable" || error?.code === "deadline-exceeded") {
    return "Firestore did not respond in time. Check your connection and Firestore setup, then retry. This save may still finish if the connection returns.";
  }
  if (error?.code === "unauthenticated") {
    return "Your sign-in has expired. Sign out and sign in again before saving.";
  }
  return error?.message || "Could not complete the Firestore request.";
};

export const useExpenses = (user) => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(Boolean(user));
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState(null);
  const pendingExpenses = useRef(new Map());
  const userId = user?.uid;

  const fetchExpenses = useCallback(async () => {
    if (!userId) {
      setExpenses([]);
      setLoading(false);
      setSyncing(false);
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
      setError(getFirestoreErrorMessage(fetchError));
      console.error("Error fetching expenses:", fetchError);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    pendingExpenses.current.clear();
    if (!userId) {
      setExpenses([]);
      setLoading(false);
      setSyncing(false);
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
      { includeMetadataChanges: true },
      (snapshot) => {
        const syncedExpenses = snapshot.docs.map((expenseDoc) => ({
            id: expenseDoc.id,
            ...expenseDoc.data(),
          }));
        const syncedIds = new Set(syncedExpenses.map((expense) => expense.id));
        const stillPending = [...pendingExpenses.current.values()].filter(
          (expense) => !syncedIds.has(expense.id),
        );
        setExpenses(
          [...syncedExpenses, ...stillPending].sort((a, b) =>
            b.date.localeCompare(a.date),
          ),
        );
        setLoading(false);
        setSyncing(snapshot.metadata.hasPendingWrites);
      },
      (snapshotError) => {
        setError(getFirestoreErrorMessage(snapshotError));
        setLoading(false);
        setSyncing(false);
      },
    );

    return unsubscribe;
  }, [userId]);

  const addExpense = async (expense, requestId) => {
    if (!userId) return { success: false, error: "Please sign in before saving an expense." };

    try {
      const expenseData = {
        ...expense,
        amount: Number(expense.amount),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      const expenseRef = requestId
        ? doc(db, "users", userId, "expenses", requestId)
        : doc(getExpensesCollection(userId));
      const savedExpense = { ...expense, id: expenseRef.id };
      pendingExpenses.current.set(savedExpense.id, savedExpense);
      setSyncing(true);
      setExpenses((current) => [
        savedExpense,
        ...current.filter((item) => item.id !== savedExpense.id),
      ].sort((a, b) => b.date.localeCompare(a.date)));

      // Firestore applies writes to its local cache immediately, but the promise
      // only resolves after the server acknowledges the write. Don't keep the
      // form open while an offline or slow connection is waiting for that ack.
      setDoc(expenseRef, expenseData)
        .then(() => {
          pendingExpenses.current.delete(savedExpense.id);
          setSyncing(false);
        })
        .catch((saveError) => {
          console.error("Error adding expense:", saveError);
          pendingExpenses.current.delete(savedExpense.id);
          setError(getFirestoreErrorMessage(saveError));
          setSyncing(false);
          setExpenses((current) =>
            current.filter((item) => item.id !== expenseRef.id),
          );
        });
      return { success: true, data: savedExpense };
    } catch (saveError) {
      console.error("Error adding expense:", saveError);
      setError(getFirestoreErrorMessage(saveError));
      setSyncing(false);
      return { success: false, error: getFirestoreErrorMessage(saveError) };
    }
  };

  const updateExpense = async (id, updates) => {
    if (!userId) return { success: false, error: "Please sign in before updating an expense." };

    try {
      const expenseRef = doc(db, "users", userId, "expenses", id);
      const expenseUpdates = {
        ...updates,
        amount: Number(updates.amount),
        updatedAt: serverTimestamp(),
      };
      const previousExpense = expenses.find((expense) => expense.id === id);
      const updatedExpense = { ...updates, amount: Number(updates.amount), id };
      setExpenses((current) =>
        current.map((expense) =>
          expense.id === id ? { ...expense, ...updatedExpense } : expense,
        ),
      );
      setSyncing(true);
      updateDoc(expenseRef, expenseUpdates).catch((updateError) => {
        setError(getFirestoreErrorMessage(updateError));
        setSyncing(false);
        if (previousExpense) {
          setExpenses((current) =>
            current.map((expense) =>
              expense.id === id ? previousExpense : expense,
            ),
          );
        }
      });
      return { success: true, data: updatedExpense };
    } catch (updateError) {
      console.error("Error updating expense:", updateError);
      return { success: false, error: getFirestoreErrorMessage(updateError) };
    }
  };

  const deleteExpense = async (id) => {
    if (!userId) return { success: false, error: "Please sign in before deleting an expense." };

    try {
      const previousExpense = expenses.find((expense) => expense.id === id);
      setExpenses((current) => current.filter((expense) => expense.id !== id));
      setSyncing(true);
      deleteDoc(doc(db, "users", userId, "expenses", id)).catch((deleteError) => {
        setError(getFirestoreErrorMessage(deleteError));
        setSyncing(false);
        if (previousExpense) {
          setExpenses((current) => [...current, previousExpense].sort((a, b) => b.date.localeCompare(a.date)));
        }
      });
      return { success: true };
    } catch (deleteError) {
      console.error("Error deleting expense:", deleteError);
      return { success: false, error: getFirestoreErrorMessage(deleteError) };
    }
  };

  return {
    expenses,
    loading,
    syncing,
    error,
    addExpense,
    updateExpense,
    deleteExpense,
    refetch: fetchExpenses,
  };
};
