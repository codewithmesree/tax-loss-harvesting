import React, { createContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import { getHoldings } from '../mock/holdings';
import type { Holding } from '../mock/holdings';
import { getInitialCapitalGains } from '../mock/capitalGains';
import type { CapitalGains } from '../mock/capitalGains';
import { calculateHarvestedGains } from '../utils/calculations';

interface State {
  holdings: Holding[];
  initialGains: CapitalGains | null;
  selectedHoldingIds: Set<string>;
  isLoading: boolean;
  error: string | null;
}

type Action =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: { holdings: Holding[]; initialGains: CapitalGains } }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'TOGGLE_HOLDING'; payload: string }
  | { type: 'SELECT_ALL' }
  | { type: 'DESELECT_ALL' };

const initialState: State = {
  holdings: [],
  initialGains: null,
  selectedHoldingIds: new Set(),
  isLoading: true,
  error: null,
};

function harvestingReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, isLoading: true, error: null };
    case 'FETCH_SUCCESS':
      return {
        ...state,
        isLoading: false,
        holdings: action.payload.holdings,
        initialGains: action.payload.initialGains,
      };
    case 'FETCH_ERROR':
      return { ...state, isLoading: false, error: action.payload };
    case 'TOGGLE_HOLDING': {
      const newSelected = new Set(state.selectedHoldingIds);
      if (newSelected.has(action.payload)) {
        newSelected.delete(action.payload);
      } else {
        newSelected.add(action.payload);
      }
      return { ...state, selectedHoldingIds: newSelected };
    }
    case 'SELECT_ALL':
      return { ...state, selectedHoldingIds: new Set(state.holdings.map(h => h.id)) };
    case 'DESELECT_ALL':
      return { ...state, selectedHoldingIds: new Set() };
    default:
      return state;
  }
}

interface HarvestingContextType extends State {
  postHarvestingGains: CapitalGains | null;
  toggleHolding: (id: string) => void;
  selectAll: () => void;
  deselectAll: () => void;
}

export const HarvestingContext = createContext<HarvestingContextType | undefined>(undefined);

export const HarvestingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(harvestingReducer, initialState);

  useEffect(() => {
    const loadData = async () => {
      dispatch({ type: 'FETCH_START' });
      try {
        const [holdingsData, gainsData] = await Promise.all([getHoldings(), getInitialCapitalGains()]);
        dispatch({
          type: 'FETCH_SUCCESS',
          payload: { holdings: holdingsData, initialGains: gainsData },
        });
      } catch (err) {
        dispatch({ type: 'FETCH_ERROR', payload: 'Failed to load data.' });
      }
    };
    loadData();
  }, []);

  const selectedHoldings = state.holdings.filter(h => state.selectedHoldingIds.has(h.id));
  const postHarvestingGains = state.initialGains
    ? calculateHarvestedGains(state.initialGains, selectedHoldings)
    : null;

  const toggleHolding = (id: string) => dispatch({ type: 'TOGGLE_HOLDING', payload: id });
  const selectAll = () => dispatch({ type: 'SELECT_ALL' });
  const deselectAll = () => dispatch({ type: 'DESELECT_ALL' });

  return (
    <HarvestingContext.Provider
      value={{
        ...state,
        postHarvestingGains,
        toggleHolding,
        selectAll,
        deselectAll,
      }}
    >
      {children}
    </HarvestingContext.Provider>
  );
};
