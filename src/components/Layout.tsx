import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50">
        {children}
      </main>
    </div>
  );
};
