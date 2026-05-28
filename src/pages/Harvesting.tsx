import React from 'react';
import { useHarvesting } from '../hooks/useHarvesting';
import { SummaryCard } from '../components/SummaryCard';
import { HoldingsTable } from '../components/HoldingsTable';
import { Loader } from '../components/Loader';
import { calculateNetGain } from '../utils/calculations';

export const Harvesting: React.FC = () => {
  const { isLoading, error, initialGains, postHarvestingGains } = useHarvesting();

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

  const gainsToDisplay = postHarvestingGains || initialGains;

  const preHarvestingNet = calculateNetGain(
    initialGains.stcg.profits, initialGains.stcg.losses
  ) + calculateNetGain(
    initialGains.ltcg.profits, initialGains.ltcg.losses
  );

  const postHarvestingNet = calculateNetGain(
    gainsToDisplay.stcg.profits, gainsToDisplay.stcg.losses
  ) + calculateNetGain(
    gainsToDisplay.ltcg.profits, gainsToDisplay.ltcg.losses
  );

  const taxSavings = preHarvestingNet - postHarvestingNet;

  const formatCurrency = (val: number) => `₹${val.toLocaleString('en-IN')}`;

  return (
    <div className="max-w-7xl mx-auto px-8 py-10 space-y-10">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Portfolio & Tax Loss Harvesting</h1>
        <p className="text-slate-500 max-w-2xl">
          View your current holdings and offset your capital gains by selling assets at a loss. Select holdings below to simulate your potential tax savings dynamically.
        </p>
      </header>

      {taxSavings > 0 && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 flex items-center justify-between shadow-sm transition-all duration-500 ease-in-out transform">
          <div className="flex items-center gap-4">
            <div className="bg-emerald-100 p-2.5 rounded-full shadow-inner">
              <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <p className="text-emerald-900 font-medium text-lg">
              You're going to save <span className="font-bold text-emerald-700">{formatCurrency(taxSavings)}</span> on taxes
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <SummaryCard 
          title="Pre-Harvesting Summary" 
          theme="dark"
          stcg={initialGains.stcg}
          ltcg={initialGains.ltcg}
        />
        <SummaryCard 
          title="After Harvesting Summary" 
          theme="purple"
          stcg={gainsToDisplay.stcg}
          ltcg={gainsToDisplay.ltcg}
        />
      </div>

      <div className="space-y-4 pt-6">
        <h2 className="text-2xl font-bold text-slate-900">Select Holdings to Harvest</h2>
        <HoldingsTable isInteractive={true} />
      </div>
    </div>
  );
};
