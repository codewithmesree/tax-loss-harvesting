import React from 'react';
import { useHarvesting } from '../hooks/useHarvesting';
import { SummaryCard } from '../components/SummaryCard';
import { HoldingsTable } from '../components/HoldingsTable';
import { Loader } from '../components/Loader';

export const Overview: React.FC = () => {
  const { isLoading, error, initialGains } = useHarvesting();

  if (isLoading) {
    return <Loader />;
  }

  if (error || !initialGains) {
    return (
      <div className="flex items-center justify-center min-h-[400px] text-fuchsia-600">
        <p className="font-medium">{error || 'Failed to load data.'}</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-8 py-10 space-y-10">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Portfolio Overview</h1>
        <p className="text-slate-500 max-w-2xl">
          View your current holdings and unrealised/realised capital gains across your portfolio.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <SummaryCard 
          title="Current Capital Gains" 
          theme="dark"
          stcg={initialGains.stcg}
          ltcg={initialGains.ltcg}
        />
      </div>

      <div className="space-y-4 pt-6">
        <h2 className="text-2xl font-bold text-slate-900">Your Holdings</h2>
        <HoldingsTable isInteractive={false} />
      </div>
    </div>
  );
};
