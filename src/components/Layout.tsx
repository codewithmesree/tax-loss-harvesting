import React from 'react';
import { Sidebar } from './Sidebar';
import type { TabType } from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeTab={activeTab} onTabChange={onTabChange} />
      <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50">
        {children}
      </main>
    </div>
  );
};
