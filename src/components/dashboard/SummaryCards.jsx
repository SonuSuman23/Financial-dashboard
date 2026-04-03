
import React from 'react';
import useAppStore from '../../store/useAppStore';
import { formatCurrency } from '../../utils/formatters';

const SummaryCards = () => {
  const { transactions } = useAppStore();
  
  const totalBalance = transactions.reduce((acc, t) => {
    return acc + (t.type === 'income' ? t.amount : -t.amount);
  }, 0);
  
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const cards = [
    {
      title: 'Total Balance',
      value: formatCurrency(totalBalance),
      change: '+12.5%',
      trend: 'up',
      icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Total Income',
      value: formatCurrency(totalIncome),
      change: '+8.2%',
      trend: 'up',
      icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'Total Expenses',
      value: formatCurrency(totalExpenses),
      change: '-3.1%',
      trend: 'down',
      icon: 'M13 17h8m0 0V9m0 8l-8-8-4 4-6-6',
      color: 'from-red-500 to-red-600'
    }
  ];
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 bg-gradient-to-br ${card.color} rounded-lg flex items-center justify-center`}>
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={card.icon} />
              </svg>
            </div>
            <div className={`flex items-center space-x-1 text-sm font-medium ${
              card.trend === 'up' ? 'text-green-600' : 'text-red-600'
            }`}>
              <span>{card.change}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={card.trend === 'up' ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'} />
              </svg>
            </div>
          </div>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
            {card.title}
          </h3>
          <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;