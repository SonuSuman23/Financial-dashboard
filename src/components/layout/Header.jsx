// src/components/layout/Header.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import RoleSelector from '../common/RoleSelector';
import ThemeToggle from '../common/ThemeToggle';
import useAppStore from '../../store/useAppStore';
import useAuthStore from '../../store/useAuthStore';
import { exportToCSV } from '../../utils/export';

const Header = () => {
  const navigate = useNavigate();
  const { role, transactions } = useAppStore();
  const { user, logout } = useAuthStore();
  
  const handleExportAll = () => {
    if (transactions.length === 0) {
      alert('No transactions to export!');
      return;
    }
    exportToCSV(transactions);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
      <div className="px-4 md:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                FinanceFlow
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">
                Welcome, {user?.name || 'User'}!
              </p>
            </div>
          </div>
          
          {/* Right Section */}
          <div className="flex items-center space-x-2 md:space-x-4">
            {/* Role Badge */}
            <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <div className={`w-2 h-2 rounded-full ${role === 'admin' ? 'bg-green-500' : 'bg-blue-500'} animate-pulse`}></div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {role === 'admin' ? 'Admin Mode' : 'Viewer Mode'}
              </span>
            </div>
            
            {/* Export Button */}
            <button
              onClick={handleExportAll}
              className="px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all flex items-center space-x-2 shadow-sm hover:shadow-md"
              title="Export all transactions"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span className="hidden sm:inline">Export</span>
            </button>
            
            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all flex items-center space-x-2 shadow-sm hover:shadow-md"
              title="Logout"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="hidden sm:inline">Logout</span>
            </button>
            
            <RoleSelector />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;