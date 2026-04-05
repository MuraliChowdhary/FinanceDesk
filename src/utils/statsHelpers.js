
export function getTotalIncome(transactions) {
  return transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getTotalExpenses(transactions) {
  return transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getBalance(transactions) {
  return getTotalIncome(transactions) - getTotalExpenses(transactions);
}

export function getMonthlyData(transactions) {
  const map = {};

  transactions.forEach((t) => {
    const month = t.date.slice(0, 7); 
    if (!map[month]) map[month] = { income: 0, expenses: 0 };

    if (t.type === "income") map[month].income += t.amount;
    else map[month].expenses += t.amount;
  });

  return Object.entries(map)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, data]) => ({
      month: new Date(month + "-01").toLocaleDateString("en-IN", {
        month: "short",
        year: "2-digit",
      }),
      income: data.income,
      expenses: data.expenses,
      balance: data.income - data.expenses,
    }));
}

export function getCategoryBreakdown(transactions) {
  const map = {};

  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });

  return Object.entries(map)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}


export function getTopCategory(transactions) {
  const breakdown = getCategoryBreakdown(transactions);
  return breakdown[0] || null;
}

export function getMonthlyComparison(transactions) {
  const monthly = getMonthlyData(transactions);
  if (monthly.length < 2) return null;

  const current = monthly[monthly.length - 1];
  const previous = monthly[monthly.length - 2];
  const diff = current.expenses - previous.expenses;
  const pct = previous.expenses > 0
    ? Math.round((diff / previous.expenses) * 100)
    : 0;

  return { current, previous, diff, pct };
}


export function getBiggestExpense(transactions) {
  const expenses = transactions.filter((t) => t.type === "expense");
  if (!expenses.length) return null;
  return expenses.reduce((max, t) => (t.amount > max.amount ? t : max));
}

export function getSavingsRate(transactions) {
  const income = getTotalIncome(transactions);
  const expenses = getTotalExpenses(transactions);
  if (income === 0) return 0;
  return Math.round(((income - expenses) / income) * 100);
}