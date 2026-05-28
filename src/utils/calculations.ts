import type { Holding } from '../mock/holdings';
import type { CapitalGains } from '../mock/capitalGains';

export const calculateHarvestedGains = (
  initialGains: CapitalGains,
  selectedHoldings: Holding[]
): CapitalGains => {
  let updatedSTCGProfits = initialGains.stcg.profits;
  let updatedSTCGLosses = initialGains.stcg.losses;
  let updatedLTCGProfits = initialGains.ltcg.profits;
  let updatedLTCGLosses = initialGains.ltcg.losses;

  selectedHoldings.forEach(holding => {
    if (holding.stcg.gain > 0) {
      updatedSTCGProfits += holding.stcg.gain;
    } else {
      updatedSTCGLosses += Math.abs(holding.stcg.gain);
    }

    if (holding.ltcg.gain > 0) {
      updatedLTCGProfits += holding.ltcg.gain;
    } else {
      updatedLTCGLosses += Math.abs(holding.ltcg.gain);
    }
  });

  return {
    stcg: {
      profits: updatedSTCGProfits,
      losses: updatedSTCGLosses,
    },
    ltcg: {
      profits: updatedLTCGProfits,
      losses: updatedLTCGLosses,
    }
  };
};

export const calculateNetGain = (profits: number, losses: number): number => {
  return profits - losses;
};
