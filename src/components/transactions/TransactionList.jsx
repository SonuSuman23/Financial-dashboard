// src/components/transactions/TransactionList.jsx
import React, { useState } from 'react';
import useAppStore from '../../store/useAppStore';
import TransactionForm from './TransactionForm';
import EmptyState from '../common/EmptyState';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { exportToCSV } from '../../utils/export'; // 👈 IMPORT THE EXPORT FUNCTION

const TransactionList = () => {
  const { transactions, filters, role, deleteTransaction } = useAppStore();
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [showForm, setShowForm] = useState(false);
  
  // Filter and sort transactions
  const filteredTransactions = transactions
    .filter(transaction => {
      // Search filter
      if (filters.search && !transaction.description.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }
      // Type filter
      if (filters.type !== 'all' && transaction.type !== filters.type) {
        return false;
      }
      // Category filter
      if (filters.category !== 'all' && transaction.category !== filters.category) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      const aValue = filters.sortBy === 'date' ? new Date(a.date) : a.amount;
      const bValue = filters.sortBy === 'date' ? new Date(b.date) : b.amount;
      
      if (filters.sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  
  const handleEdit = (transaction) => {
    if (role !== 'admin') return;
    setEditingTransaction(transaction);
    setShowForm(true);
  };
  
  const handleDelete = (id) => {
    if (role !== 'admin') return;
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
    }
  };
  
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTransaction(null);
  };

  // 👈 ADD THIS FUNCTION TO HANDLE EXPORT
  const handleExport = () => {
    if (filteredTransactions.length === 0) {
      alert('No transactions to export!');
      return;
    }
    exportToCSV(filteredTransactions);
  };
  
  if (filteredTransactions.length === 0) {
    return (
      <div className="p-8">
        <EmptyState
          title="No transactions found"
          description="Try adjusting your filters or add a new transaction"
          actionText={role === 'admin' ? "Add Transaction" : undefined}
          onAction={() => role === 'admin' && setShowForm(true)}
        />
      </div>
    );
  }
  
  return (
    <>
      {/* 👈 ADD EXPORT BUTTON ABOVE THE TABLE */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Showing {filteredTransactions.length} of {transactions.length} transactions
        </div>
        <button
          onClick={handleExport}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all flex items-center space-x-2 shadow-sm hover:shadow-md"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>Export to CSV</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-800/50">
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left px-4 py-3 text-sm font-medium text-gray-500 dark:text-gray-400">Date</th>
              <th className="text-left px-4 py-3 text-sm font-medium text-gray-500 dark:text-gray-400">Description</th>
              <th className="text-left px-4 py-3 text-sm font-medium text-gray-500 dark:text-gray-400">Category</th>
              <th className="text-right px-4 py-3 text-sm font-medium text-gray-500 dark:text-gray-400">Amount</th>
              {role === 'admin' && <th className="text-center px-4 py-3 text-sm font-medium text-gray-500 dark:text-gray-400">Actions</th>}
             </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((transaction) => (
              <tr key={transaction.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                  {formatDate(transaction.date)}
                 </td>
                <td className="px-4 py-3">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {transaction.description}
                    </p>
                    <span className={`inline-block px-2 py-0.5 text-xs rounded-full mt-1 ${
                      transaction.type === 'income' 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {transaction.type}
                    </span>
                  </div>
                 </td>
                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                  {transaction.category}
                 </td>
                <td className={`px-4 py-3 text-right text-sm font-semibold ${
                  transaction.type === 'income' 
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-red-600 dark:text-red-400'
                }`}>
                  {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                 </td>
                {role === 'admin' && (
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center space-x-2">
                      <button
                        onClick={() => handleEdit(transaction)}
                        className="p-1 text-blue-600 hover:text-blue-700 dark:text-blue-400 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(transaction.id)}
                        className="p-1 text-red-600 hover:text-red-700 dark:text-red-400 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                   </td>
                )}
               </tr>
            ))}
          </tbody>
         </table>
      </div>
      
      {role === 'admin' && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setShowForm(true)}
            className="w-full sm:w-auto px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all font-medium shadow-sm hover:shadow-md"
          >
            + Add Transaction
          </button>
        </div>
      )}
      
      {/* Transaction Form Modal */}
      {showForm && (
        <TransactionForm
          transaction={editingTransaction}
          onClose={handleCloseForm}
        />
      )}
    </>
  );
};

export default TransactionList;