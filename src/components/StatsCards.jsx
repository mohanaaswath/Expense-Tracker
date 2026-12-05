import { useMemo } from "react";
import { formatCurrency } from "../utils/dataHelpers";

const StatsCards = ({ expenses, loading = false }) => {
  const stats = useMemo(() => {
    const total = expenses.reduce(
      (sum, exp) => sum + parseFloat(exp.amount),
      0
    );
    const count = expenses.length;
    const average = count > 0 ? total / count : 0;

    const thisMonth = new Date().getMonth();
    const thisYear = new Date().getFullYear();
    const monthlyExpenses = expenses.filter((exp) => {
      const expDate = new Date(exp.date);
      return (
        expDate.getMonth() === thisMonth && expDate.getFullYear() === thisYear
      );
    });
    const monthlyTotal = monthlyExpenses.reduce(
      (sum, exp) => sum + parseFloat(exp.amount),
      0
    );

    return { total, count, average, monthlyTotal };
  }, [expenses]);

  const cards = [
    {
      title: "Total Expenses",
      value: formatCurrency(stats.total),
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      color: "text-[#d9f36a]",
      bgColor: "bg-[#25251f]",
    },
    {
      title: "This Month",
      value: formatCurrency(stats.monthlyTotal),
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
      color: "text-[#62548f] dark:text-[#dcd5fb]",
      bgColor: "bg-[#efedf9] dark:bg-[#302d3d]",
    },
    {
      title: "Average",
      value: formatCurrency(stats.average),
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
      color: "text-[#7665ac] dark:text-[#dcd5fb]",
      bgColor: "bg-[#efedf9] dark:bg-[#302d3d]",
    },
    {
      title: "Transactions",
      value: stats.count.toString(),
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
      ),
      color: "text-[#7665ac] dark:text-[#dcd5fb]",
      bgColor: "bg-[#efedf9] dark:bg-[#302d3d]",
    },
  ];

  return (
    <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`group rounded-2xl border p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:p-6 ${card.title === "Total Expenses" ? "border-[#171715] bg-[#171715] text-white shadow-[0_8px_24px_rgba(23,23,21,0.12)]" : "card"}`}
        >
          <div className="mb-5 flex items-center justify-between">
            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.bgColor} ${card.color}`}>
              {card.icon}
            </div>
            <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${card.title === "Total Expenses" ? "bg-white/10 text-[#d9f36a]" : "bg-[#f2f1e9] text-[#85847b] dark:bg-[#252521] dark:text-[#aaa99f]"}`}>Live</span>
          </div>
          <h3 className={`mb-1 text-sm font-medium ${card.title === "Total Expenses" ? "text-[#bcbcb1]" : "text-slate-500 dark:text-slate-400"}`}>
            {card.title}
          </h3>
          <p className={`text-2xl font-semibold tracking-tight sm:text-[1.75rem] ${card.title === "Total Expenses" ? "text-[#d9f36a]" : "text-slate-950 dark:text-white"}`}>
            {loading ? <span className="inline-block h-8 w-28 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700" /> : card.value}
          </p>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
