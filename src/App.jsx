import { useState, useMemo } from "react";
import Navbar from "./components/Navbar";
import StatsCards from "./components/StatsCards";
import ExpenseList from "./components/ExpenseList";
import ExpenseModal from "./components/ExpenseModal";
import Filters from "./components/Filters";
import AnalyticsChart from "./components/AnalyticsChart";
import AuthPage from "./components/AuthExperience";
import { useExpenses } from "./hooks/useExpenses";
import { useDarkMode } from "./hooks/useDarkMode";
import { useAuth } from "./hooks/useAuth";
import {
  filterByDateRange,
  filterByCategory,
  getDateRangePresets,
} from "./utils/dataHelpers";

function App() {
  const {
    user,
    loading: authLoading,
    error: authError,
    signIn,
    signUp,
    signOut,
  } = useAuth();
  const {
    expenses,
    loading: expensesLoading,
    syncing: expensesSyncing,
    error: expensesError,
    addExpense,
    updateExpense,
    deleteExpense,
    refetch: refetchExpenses,
  } = useExpenses(user);
  const [isDark, toggleDarkMode] = useDarkMode();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [activeTab, setActiveTab] = useState("expenses");

  const datePresets = getDateRangePresets();
  const [filters, setFilters] = useState({
    category: "all",
    startDate: datePresets.thisMonth.start.toISOString().split("T")[0],
    endDate: datePresets.thisMonth.end.toISOString().split("T")[0],
  });

  const filteredExpenses = useMemo(() => {
    let result = expenses;
    result = filterByCategory(result, filters.category);
    result = filterByDateRange(result, filters.startDate, filters.endDate);
    return result;
  }, [expenses, filters]);

  const handleAddExpense = () => {
    setEditingExpense(null);
    setIsModalOpen(true);
  };

  const handleEditExpense = (expense) => {
    setEditingExpense(expense);
    setIsModalOpen(true);
  };

  const handleDeleteExpense = async (id) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      await deleteExpense(id);
    }
  };

  const handleSubmitExpense = async (expenseData, requestId) => {
    if (editingExpense) {
      return updateExpense(editingExpense.id, expenseData);
    }
    return addExpense(expenseData, requestId);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-gray-600 dark:text-gray-300">
          Loading authentication...
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <AuthPage
        onSignIn={signIn}
        onSignUp={signUp}
        loading={authLoading}
        error={authError}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#0b1220] dark:text-slate-100">
      <Navbar
        isDark={isDark}
        toggleDarkMode={toggleDarkMode}
        user={user}
        onSignOut={signOut}
      />

      <main id="dashboard" className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-300">
              {new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric" }).format(new Date())}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Good to see you, {user.displayName?.split(" ")[0] || "there"}
            </h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 sm:text-base">
              Here’s your spending overview. Make every dollar count.
            </p>
          </div>
          <button
            onClick={handleAddExpense}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-950/10 transition hover:bg-teal-800 focus:outline-none focus:ring-4 focus:ring-teal-600/20 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
          >
            <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v14m-7-7h14" />
            </svg>
            Add expense
          </button>
        </div>

        <StatsCards expenses={expenses} loading={expensesLoading} />

        {expensesError && (
          <div role="alert" className="mb-6 flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200 sm:flex-row sm:items-center sm:justify-between">
            <span>We couldn’t sync your expenses: {expensesError}</span>
            <button onClick={refetchExpenses} className="shrink-0 font-semibold underline underline-offset-4">Try again</button>
          </div>
        )}

        <div className="mb-5 flex items-center justify-between gap-4">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm dark:border-slate-800 dark:bg-slate-900" role="tablist" aria-label="Dashboard views">
          <button
            onClick={() => setActiveTab("expenses")}
            role="tab"
            aria-selected={activeTab === "expenses"}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
              activeTab === "expenses"
                ? "bg-teal-700 text-white shadow-sm dark:bg-teal-500 dark:text-slate-950"
                : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            Transactions
          </button>
          <button
            onClick={() => setActiveTab("analytics")}
            role="tab"
            aria-selected={activeTab === "analytics"}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
              activeTab === "analytics"
                ? "bg-teal-700 text-white shadow-sm dark:bg-teal-500 dark:text-slate-950"
                : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            Analytics
          </button>
          </div>
          <div className="hidden items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 sm:flex" role="status" aria-live="polite">
            <span className={`h-2 w-2 rounded-full ${expensesSyncing ? "animate-pulse bg-amber-500" : "bg-emerald-500"}`} />
            {expensesSyncing ? "Syncing changes" : "Live sync"}
          </div>
        </div>

        {activeTab === "expenses" ? (
          <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
            <section className="min-w-0">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent transactions</h3>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Your latest spending activity</p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {filteredExpenses.length} {filteredExpenses.length === 1 ? "item" : "items"}
                </span>
              </div>
              <ExpenseList
                expenses={filteredExpenses}
                onEdit={handleEditExpense}
                onDelete={handleDeleteExpense}
                loading={expensesLoading}
                onAdd={handleAddExpense}
                hasExpenses={expenses.length > 0}
                onClearFilters={() => setFilters({ category: "all", startDate: "", endDate: "" })}
              />
            </section>

            <aside className="xl:sticky xl:top-24">
              <Filters filters={filters} onFilterChange={setFilters} />
            </aside>
          </div>
        ) : (
          <AnalyticsChart expenses={filteredExpenses} />
        )}
      </main>

      <ExpenseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmitExpense}
        editExpense={editingExpense}
      />
    </div>
  );
}

export default App;
