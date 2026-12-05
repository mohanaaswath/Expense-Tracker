import { formatDate, formatCurrency } from '../utils/dataHelpers';
import { getCategoryIcon, getCategoryById } from '../utils/categories';

const ExpenseItem = ({ expense, onEdit, onDelete }) => {
  const category = getCategoryById(expense.category);

  return (
    <div className="card group rounded-2xl p-4 transition duration-200 hover:border-[#c9c0ef] hover:shadow-md dark:hover:border-[#62548f] sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl" style={{ backgroundColor: `${category.color}18` }}>
            {getCategoryIcon(expense.category)}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-base font-semibold text-gray-900 dark:text-white truncate">
              {expense.title}
            </h3>
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                {category.label}
              </span>
              <span className="text-gray-300 dark:text-gray-600">•</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {formatDate(expense.date)}
              </span>
            </div>
          </div>

          <div className="shrink-0 text-right">
            <p className="text-base font-semibold tabular-nums text-slate-900 dark:text-white sm:text-lg">
              {formatCurrency(expense.amount)}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            onClick={() => onEdit(expense)}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-[#efedf9] hover:text-[#62548f] dark:hover:bg-[#302d3d] dark:hover:text-[#dcd5fb]"
            aria-label="Edit expense"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(expense.id)}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950 dark:hover:text-rose-300"
            aria-label="Delete expense"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExpenseItem;
