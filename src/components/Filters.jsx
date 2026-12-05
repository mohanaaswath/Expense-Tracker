import { EXPENSE_CATEGORIES } from "../utils/categories";
import { getDateRangePresets } from "../utils/dataHelpers";

const Filters = ({ filters, onFilterChange }) => {
  const datePresets = getDateRangePresets();

  const handlePresetChange = (preset) => {
    onFilterChange({
      ...filters,
      startDate: preset.start.toISOString().split("T")[0],
      endDate: preset.end.toISOString().split("T")[0],
    });
  };

  return (
    <div className="card space-y-6 rounded-2xl p-5 sm:p-6">
      <div>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">Filter activity</h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Narrow down your transactions</p>
          </div>
          <button type="button" onClick={() => onFilterChange({ category: "all", startDate: "", endDate: "" })} className="text-xs font-bold text-[#7665ac] hover:text-[#514478] dark:text-[#dcd5fb] dark:hover:text-white">Reset</button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Category
            </label>
            <select
              value={filters.category}
              onChange={(e) =>
                onFilterChange({ ...filters, category: e.target.value })
              }
              className="input-field rounded-xl"
            >
              <option value="all">All Categories</option>
              {EXPENSE_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.icon} {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Quick Date Range
            </label>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(datePresets).map(([key, preset]) => (
                <button
                  key={key}
                  onClick={() => handlePresetChange(preset)}
                  type="button"
                  className="rounded-xl border border-[#e5e4d9] bg-[#fffef9] px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-[#bdb1f1] hover:bg-[#efedf9] hover:text-[#514478] dark:border-[#393934] dark:bg-[#1b1b18] dark:text-slate-300 dark:hover:border-[#7665ac] dark:hover:bg-[#302d3d] dark:hover:text-[#f0eef8]"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Custom Date Range
            </label>
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs text-slate-500 dark:text-slate-400">
                  From
                </label>
                <input
                  type="date"
                  value={filters.startDate}
                  onChange={(e) =>
                    onFilterChange({ ...filters, startDate: e.target.value })
                  }
                  className="input-field rounded-xl"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-500 dark:text-slate-400">
                  To
                </label>
                <input
                  type="date"
                  value={filters.endDate}
                  onChange={(e) =>
                    onFilterChange({ ...filters, endDate: e.target.value })
                  }
                  className="input-field rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filters;
