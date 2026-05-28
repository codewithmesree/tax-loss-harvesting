import React from 'react';
import { LayoutDashboard, Scissors } from 'lucide-react';

export type TabType = 'overview' | 'harvesting';

interface SidebarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="w-64 bg-indigo-950 text-white min-h-screen p-6 flex flex-col shadow-2xl relative z-10">
      <div className="mb-10">
        <h1 className="text-2xl font-bold tracking-tight text-purple-100 flex items-center gap-2">
          <Scissors className="w-6 h-6 text-fuchsia-400" />
          TaxHarvest
        </h1>
      </div>
      
      <nav className="flex-grow space-y-2">
        <button
          onClick={() => onTabChange('overview')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            activeTab === 'overview'
              ? 'bg-purple-800 text-white shadow-inner'
              : 'text-purple-300 hover:bg-indigo-900/50 hover:text-purple-100'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="font-medium">Overview</span>
        </button>
        
        <button
          onClick={() => onTabChange('harvesting')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            activeTab === 'harvesting'
              ? 'bg-purple-800 text-white shadow-inner'
              : 'text-purple-300 hover:bg-indigo-900/50 hover:text-purple-100'
          }`}
        >
          <Scissors className="w-5 h-5" />
          <span className="font-medium">Tax Harvesting</span>
        </button>
      </nav>

      <div className="pt-6 border-t border-indigo-800">
        <div className="text-xs text-indigo-400 text-center">
          Simulation Dashboard
        </div>
      </div>
    </div>
  );
};
