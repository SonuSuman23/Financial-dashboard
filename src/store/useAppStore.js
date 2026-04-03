
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockTransactions } from '../data/mockTransactions';

const useAppStore = create(
  persist(
    (set, get) => ({
      // State
      transactions: mockTransactions,
      filters: {
        search: '',
        type: 'all',
        category: 'all',
        sortBy: 'date',
        sortOrder: 'desc'
      },
      role: 'viewer', // 'viewer' or 'admin'
      darkMode: false,
      
      // Transaction Actions
      addTransaction: (transaction) => {
        const { role } = get();
        if (role !== 'admin') return;
        
        set((state) => ({
          transactions: [
            {
              ...transaction,
              id: Date.now(),
              date: transaction.date || new Date().toISOString().split('T')[0]
            },
            ...state.transactions
          ]
        }));
      },
      // Add this action to your store
setTransactions: (transactions) => set({ transactions }),
      editTransaction: (id, updatedTransaction) => {
        const { role } = get();
        if (role !== 'admin') return;
        
        set((state) => ({
          transactions: state.transactions.map(transaction =>
            transaction.id === id ? { ...transaction, ...updatedTransaction } : transaction
          )
        }));
      },
      
      deleteTransaction: (id) => {
        const { role } = get();
        if (role !== 'admin') return;
        
        set((state) => ({
          transactions: state.transactions.filter(transaction => transaction.id !== id)
        }));
      },
      
      // Filter Actions
      setSearch: (search) => set({ filters: { ...get().filters, search } }),
      setTypeFilter: (type) => set({ filters: { ...get().filters, type } }),
      setCategoryFilter: (category) => set({ filters: { ...get().filters, category } }),
      setSortBy: (sortBy) => set({ filters: { ...get().filters, sortBy } }),
      setSortOrder: (sortOrder) => set({ filters: { ...get().filters, sortOrder } }),
      resetFilters: () => set({
        filters: {
          search: '',
          type: 'all',
          category: 'all',
          sortBy: 'date',
          sortOrder: 'desc'
        }
      }),
      
      // Role Action
      setRole: (role) => set({ role }),
      
      // Theme Action
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
      
      // Local Storage
      loadFromLocalStorage: () => {
        const saved = localStorage.getItem('financial-dashboard-storage');
        if (saved) {
          try {
            const parsed = JSON.parse(saved);
            if (parsed.state) {
              set(parsed.state);
            }
          } catch (e) {
            console.error('Failed to load from localStorage', e);
          }
        }
      }
    }),
    {
      name: 'financial-dashboard-storage',
      partialize: (state) => ({
        transactions: state.transactions,
        darkMode: state.darkMode,
        role: state.role
      })
    }
  )
);

export default useAppStore;