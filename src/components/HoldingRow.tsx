import React from 'react';
import type { Holding } from '../mock/holdings';

interface HoldingRowProps {
  holding: Holding;
  isSelected: boolean;
  isInteractive: boolean;
  onToggle: (id: string) => void;
}

export const HoldingRow: React.FC<HoldingRowProps> = ({ holding, isSelected, isInteractive, onToggle }) => {
  const formatCurrency = (val: number) => `₹${val.toLocaleString('en-IN')}`;
  const amountToSell = isSelected ? holding.totalHolding : 0;

  return (
    <tr className={`border-b border-slate-200 hover:bg-slate-50 transition-colors ${isSelected ? 'bg-indigo-50/40' : ''}`}>
      {isInteractive && (
        <td className="p-4">
          <input 
            type="checkbox" 
            checked={isSelected} 
            onChange={() => onToggle(holding.id)}
            className="w-4 h-4 text-purple-600 rounded border-slate-300 focus:ring-purple-500 cursor-pointer"
          />
        </td>
      )}
      <td className="p-4">
        <div className="flex items-center gap-3">
          <img src={holding.logo} alt={holding.coinName} className="w-8 h-8 rounded-full bg-white shadow-sm" />
          <div>
            <div className="font-semibold text-slate-900">{holding.coin}</div>
            <div className="text-sm text-slate-500">{holding.coinName}</div>
          </div>
        </div>
      </td>
      <td className="p-4">
        <div className="font-medium text-slate-800">{holding.totalHolding} {holding.coin}</div>
        <div className="text-sm text-slate-500">Avg. {formatCurrency(holding.avgBuyPrice)}</div>
      </td>
      <td className="p-4 font-medium text-slate-800">
        {formatCurrency(holding.currentPrice)}
      </td>
      <td className="p-4">
        <span className={`font-medium ${holding.stcg.gain > 0 ? 'text-emerald-600' : holding.stcg.gain < 0 ? 'text-fuchsia-600' : 'text-slate-600'}`}>
          {holding.stcg.gain > 0 ? '+' : ''}{formatCurrency(holding.stcg.gain)}
        </span>
      </td>
      <td className="p-4">
        <span className={`font-medium ${holding.ltcg.gain > 0 ? 'text-emerald-600' : holding.ltcg.gain < 0 ? 'text-fuchsia-600' : 'text-slate-600'}`}>
          {holding.ltcg.gain > 0 ? '+' : ''}{formatCurrency(holding.ltcg.gain)}
        </span>
      </td>
      {isInteractive && (
        <td className="p-4 font-semibold text-purple-600">
          {amountToSell} {holding.coin}
        </td>
      )}
    </tr>
  );
};
