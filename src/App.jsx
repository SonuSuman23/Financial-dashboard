// src/App.jsx
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import SummaryCards from './components/dashboard/SummaryCards';
import BalanceTrendChart from './components/dashboard/BalanceTrendChart';
import SpendingBreakdownChart from './components/dashboard/SpendingBreakdownChart';
import TransactionList from './components/transactions/TransactionList';
import TransactionFilters from './components/transactions/TransactionFilters';
import InsightsSection from './components/insights/InsightsSection';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import ProtectedRoute from './components/auth/ProtectedRoute';
import useAppStore from './store/useAppStore';
import useAuthStore from './store/useAuthStore';

// Dashboard Component
const Dashboard = () => {
  const { darkMode, loadFromLocalStorage } = useAppStore();
  const { user, loadUserTransactions, saveUserTransactions } = useAuthStore();
  const { transactions, setTransactions } = useAppStore();

  useEffect(() => {
    loadFromLocalStorage();
  }, [loadFromLocalStorage]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Load user-specific transactions
  useEffect(() => {
    if (user) {
      const userTransactions = loadUserTransactions();
      if (userTransactions && userTransactions.length > 0) {
        setTransactions(userTransactions);
      }
    }
  }, [user]);

  // Save transactions when they change
  useEffect(() => {
    if (user && transactions.length > 0) {
      saveUserTransactions(transactions);
    }
  }, [transactions, user]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 lg:ml-64 p-4 md:p-6 lg:p-8 transition-all duration-300">
          <div className="max-w-7xl mx-auto space-y-6 md:space-y-8">
            <section className="animate-fade-in">
              <SummaryCards />
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <BalanceTrendChart />
              <SpendingBreakdownChart />
            </section>

            <section className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <InsightsSection />
            </section>

            <section className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                <div className="p-4 md:p-6 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Transaction History
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    View, filter, and manage your transactions
                  </p>
                </div>
                <TransactionFilters />
                <TransactionList />
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

// Main App with Routes
function App() {
  const { isAuthenticated } = useAuthStore();

  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/login" element={
            isAuthenticated ? <Navigate to="/dashboard" /> : <Login />
          } />
          <Route path="/signup" element={
            isAuthenticated ? <Navigate to="/dashboard" /> : <Signup />
          } />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;