// src/store/useAuthStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
  persist(
    (set, get) => ({
      // State
      user: null,
      isAuthenticated: false,
      users: [], // Store registered users
      
      // Actions
      signup: (email, password, name) => {
        const { users } = get();
        
        // Check if user already exists
        const userExists = users.find(u => u.email === email);
        if (userExists) {
          return { success: false, error: 'User already exists!' };
        }
        
        // Simple hash for demo (in production, use proper bcrypt)
        const hashedPassword = btoa(password); // Base64 encode (demo only)
        
        const newUser = {
          id: Date.now(),
          email,
          name,
          password: hashedPassword,
          role: 'viewer', // Default role
          transactions: [] // Each user has their own transactions
        };
        
        set(state => ({
          users: [...state.users, newUser],
          user: { id: newUser.id, email: newUser.email, name: newUser.name, role: newUser.role },
          isAuthenticated: true
        }));
        
        return { success: true };
      },
      
      login: (email, password) => {
        const { users } = get();
        const hashedPassword = btoa(password);
        
        const user = users.find(u => u.email === email && u.password === hashedPassword);
        
        if (user) {
          set({
            user: { id: user.id, email: user.email, name: user.name, role: user.role },
            isAuthenticated: true
          });
          return { success: true };
        }
        
        return { success: false, error: 'Invalid email or password!' };
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
      
      updateUserRole: (role) => {
        const { user, users } = get();
        if (user) {
          // Update role in users array
          const updatedUsers = users.map(u => 
            u.id === user.id ? { ...u, role } : u
          );
          
          set({
            user: { ...user, role },
            users: updatedUsers
          });
        }
      },
      
      // Load user's transactions
      loadUserTransactions: () => {
        const { user, users } = get();
        const currentUser = users.find(u => u.id === user?.id);
        return currentUser?.transactions || [];
      },
      
      // Save user's transactions
      saveUserTransactions: (transactions) => {
        const { user, users } = get();
        if (user) {
          const updatedUsers = users.map(u => 
            u.id === user.id ? { ...u, transactions } : u
          );
          set({ users: updatedUsers });
        }
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        users: state.users
      })
    }
  )
);

export default useAuthStore;