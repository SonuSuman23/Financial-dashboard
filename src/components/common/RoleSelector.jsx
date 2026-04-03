import React from 'react';
import useAppStore from '../../store/useAppStore';

const RoleSelector = () => {
  const { role, setRole } = useAppStore();
  
  return (
    <div className="relative">
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="appearance-none px-4 py-2 pr-8 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all cursor-pointer"
      >
        <option value="viewer">👁️ Viewer Mode</option>
        <option value="admin">⚡ Admin Mode</option>
      </select>
      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
};

export default RoleSelector;