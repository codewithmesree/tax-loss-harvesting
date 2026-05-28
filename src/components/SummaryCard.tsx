import React from 'react';

interface SummaryCardProps {
  title: string;
  theme: 'dark' | 'purple';
  stcg: { profits: number; losses: number };
  ltcg: { profits: number; losses: number };
}

export const SummaryCard: React.FC<SummaryCardProps> = ({ title, theme, stcg, ltcg }) => {
  const isDark = theme === 'dark';
  
  const bgClass = isDark ? 'bg-indigo-950 text-white' : 'bg-purple-600 text-white';
  const dividerClass = isDark ? 'border-indigo-800/50' : 'border-purple-500/50';

  const netSTCG = stcg.profits - stcg.losses;
  const netLTCG = ltcg.profits - ltcg.losses;
  const netRealised = netSTCG + netLTCG;

  const formatCurrency = (val: number) => `₹${val.toLocaleString('en-IN')}`;

  return (
    <div className={`rounded-xl p-6 shadow-xl ${bgClass} transition-colors duration-300 h-full flex flex-col justify-between border border-white/10`}>
      <h2 className="text-xl font-bold mb-6">{title}</h2>
      
      <div className="space-y-4 flex-grow">
        {/* STCG */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="font-medium text-white/80">Short-Term Capital Gains</span>
            <span className="font-semibold">{formatCurrency(netSTCG)}</span>
          </div>
          <div className={`flex justify-between text-sm py-2 px-3 rounded bg-white/5 border border-white/10`}>
            <div className="flex flex-col">
              <span className="text-white/60">Profits</span>
              <span className="text-emerald-400 font-medium">+{formatCurrency(stcg.profits)}</span>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-white/60">Losses</span>
              <span className="text-fuchsia-400 font-medium">-{formatCurrency(stcg.losses)}</span>
            </div>
          </div>
        </div>

        <div className={`border-b ${dividerClass}`}></div>

        {/* LTCG */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="font-medium text-white/80">Long-Term Capital Gains</span>
            <span className="font-semibold">{formatCurrency(netLTCG)}</span>
          </div>
          <div className={`flex justify-between text-sm py-2 px-3 rounded bg-white/5 border border-white/10`}>
            <div className="flex flex-col">
              <span className="text-white/60">Profits</span>
              <span className="text-emerald-400 font-medium">+{formatCurrency(ltcg.profits)}</span>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-white/60">Losses</span>
              <span className="text-fuchsia-400 font-medium">-{formatCurrency(ltcg.losses)}</span>
            </div>
          </div>
        </div>

        <div className={`border-b ${dividerClass} my-4`}></div>

        {/* Net Realised */}
        <div className="flex justify-between items-center pt-2">
          <span className="text-lg font-semibold text-white/90">Realised Capital Gains</span>
          <span className="text-2xl font-bold">{formatCurrency(netRealised)}</span>
        </div>
      </div>
    </div>
  );
};
