import React from 'react';
import useAppStore from '../../store/useAppStore';
import { formatCurrency } from '../../utils/formatters';

const InsightsSection = () => {
  const { transactions } = useAppStore();
  
  // Calculate insights
  const getHighestSpendingCategory = () => {
    const expensesByCategory = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {});
    
    const entries = Object.entries(expensesByCategory);
    if (entries.length === 0) return null;
    
    const [category, amount] = entries.reduce((max, curr) => curr[1] > max[1] ? curr : max);
    return { category, amount };
  };
  
  const getMonthlyComparison = () => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const currentMonthTransactions = transactions.filter(t => {
      const date = new Date(t.date);
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    });
    
    const lastMonthTransactions = transactions.filter(t => {
      const date = new Date(t.date);
      const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
      const lastYear = currentMonth === 0 ? currentYear - 1 : currentYear;
      return date.getMonth() === lastMonth && date.getFullYear() === lastYear;
    });
    
    const currentIncome = currentMonthTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const currentExpenses = currentMonthTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    const lastIncome = lastMonthTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const lastExpenses = lastMonthTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    
    const incomeChange = lastIncome === 0 ? 100 : ((currentIncome - lastIncome) / lastIncome) * 100;
    const expenseChange = lastExpenses === 0 ? 100 : ((currentExpenses - lastExpenses) / lastExpenses) * 100;
    
    return { incomeChange, expenseChange };
  };
  
  const getSavingsRate = () => {
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    
    if (totalIncome === 0) return 0;
    return ((totalIncome - totalExpenses) / totalIncome) * 100;
  };
  
  const highestSpending = getHighestSpendingCategory();
  const monthlyComparison = getMonthlyComparison();
  const savingsRate = getSavingsRate();
  
  const insights = [
    {
      icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
      title: 'Highest Spending Category',
      value: highestSpending ? `${highestSpending.category}` : 'No data',
      subtitle: highestSpending ? formatCurrency(highestSpending.amount) : '',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
      title: 'Monthly Income Change',
      value: monthlyComparison.incomeChange.toFixed(1),
      subtitle: `${monthlyComparison.incomeChange >= 0 ? '+' : ''}${monthlyComparison.incomeChange.toFixed(1)}% vs last month`,
      color: 'from-green-500 to-emerald-500',
      trend: monthlyComparison.incomeChange >= 0 ? 'up' : 'down'
    },
    {
      icon: 'M13 17h8m0 0V9m0 8l-8-8-4 4-6-6',
      title: 'Monthly Expenses Change',
      value: monthlyComparison.expenseChange.toFixed(1),
      subtitle: `${monthlyComparison.expenseChange >= 0 ? '+' : ''}${monthlyComparison.expenseChange.toFixed(1)}% vs last month`,
      color: 'from-red-500 to-pink-500',
      trend: monthlyComparison.expenseChange <= 0 ? 'good' : 'bad'
    },
    {
      icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1',
      title: 'Savings Rate',
      value: savingsRate.toFixed(1),
      subtitle: `${savingsRate >= 20 ? 'Excellent!' : savingsRate >= 10 ? 'Good' : 'Could improve'} savings rate`,
      color: 'from-blue-500 to-purple-500'
    }
  ];
  
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Smart Insights
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          AI-powered analysis of your financial activity
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {insights.map((insight, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 bg-gradient-to-br ${insight.color} rounded-lg flex items-center justify-center`}>
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={insight.icon} />
                </svg>
              </div>
              {insight.trend && (
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  insight.trend === 'up' || insight.trend === 'good'
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                    : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                }`}>
                  {insight.trend === 'up' ? '↑ Higher' : insight.trend === 'good' ? '✓ Good' : '⚠ Higher'}
                </span>
              )}
            </div>
            <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
              {insight.title}
            </h4>
            <p className="text-xl font-bold text-gray-900 dark:text-white">
              {insight.value}
              {insight.title.includes('Change') && '%'}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {insight.subtitle}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InsightsSection;