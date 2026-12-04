import ExpenseItem from './ExpenseItem';

const ExpenseList = ({ expenses, onEdit, onDelete, loading, onAdd, hasExpenses, onClearFilters }) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
        <div key={i} className="card rounded-2xl p-5 animate-pulse">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-xl" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
              </div>
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-20" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (expenses.length === 0) {
    return (
      <div className="card rounded-2xl px-6 py-14 text-center sm:py-16">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300">
          <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M4 7.5h16v12H4zM7 7.5V5h10v2.5M4 11h16m-4 4h1" />
          </svg>
        </div>
        <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">{hasExpenses ? "No transactions match these filters" : "No transactions to show"}</h3>
        <p className="mx-auto max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">{hasExpenses ? "Try a different category or date range to see more activity." : "Add an expense to start building a clear picture of your spending."}</p>
        {hasExpenses ? (
          <button onClick={onClearFilters} className="mt-6 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">Clear filters</button>
        ) : (
          <button onClick={onAdd} className="mt-6 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400">Add your first expense</button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {expenses.map(expense => (
        <ExpenseItem
          key={expense.id}
          expense={expense}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ExpenseList;
