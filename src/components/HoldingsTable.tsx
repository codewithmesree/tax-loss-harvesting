import React from 'react';
import { useHarvesting } from '../hooks/useHarvesting';
import { HoldingRow } from './HoldingRow';

interface HoldingsTableProps {
  isInteractive?: boolean;
}

export const HoldingsTable: React.FC<HoldingsTableProps> = ({ isInteractive = true }) => {
  const { holdings, selectedHoldingIds, toggleHolding, selectAll, deselectAll } = useHarvesting();

  const isAllSelected = holdings.length > 0 && selectedHoldingIds.size === holdings.length;

  const handleSelectAll = () => {
    if (!isInteractive) return;
    if (isAllSelected) {
      deselectAll();
    } else {
      selectAll();
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-sm text-slate-700">
              {isInteractive && (
                <th className="p-4 font-medium w-12">
                  <input 
                    type="checkbox" 
                    checked={isAllSelected}
                    onChange={handleSelectAll}
                    className="w-4 h-4 text-purple-600 rounded border-indigo-300 focus:ring-purple-500 cursor-pointer"
                  />
                </th>
              )}
              <th className="p-4 font-medium">Asset</th>
              <th className="p-4 font-medium">Holdings</th>
              <th className="p-4 font-medium">Current Price</th>
              <th className="p-4 font-medium">Short-Term Gain</th>
              <th className="p-4 font-medium">Long-Term Gain</th>
              {isInteractive && <th className="p-4 font-medium">Amount to Sell</th>}
            </tr>
          </thead>
          <tbody>
            {holdings.map(holding => (
              <HoldingRow 
                key={holding.id} 
                holding={holding} 
                isSelected={selectedHoldingIds.has(holding.id)}
                isInteractive={isInteractive}
                onToggle={toggleHolding}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
