export interface CapitalGains {
  stcg: {
    profits: number;
    losses: number;
  };
  ltcg: {
    profits: number;
    losses: number;
  };
}

export const getInitialCapitalGains = (): Promise<CapitalGains> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        stcg: {
          profits: 250000,
          losses: 50000,
        },
        ltcg: {
          profits: 180000,
          losses: 30000,
        }
      });
    }, 500);
  });
};
