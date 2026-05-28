export interface Holding {
  id: string;
  coin: string;
  coinName: string;
  logo: string;
  totalHolding: number;
  avgBuyPrice: number;
  currentPrice: number;
  stcg: {
    gain: number;
  };
  ltcg: {
    gain: number;
  };
}

export const getHoldings = (): Promise<Holding[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: '1',
          coin: 'BTC',
          coinName: 'Bitcoin',
          logo: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png',
          totalHolding: 0.05,
          avgBuyPrice: 4000000,
          currentPrice: 5500000,
          stcg: { gain: 75000 },
          ltcg: { gain: 0 },
        },
        {
          id: '2',
          coin: 'ETH',
          coinName: 'Ethereum',
          logo: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
          totalHolding: 2,
          avgBuyPrice: 200000,
          currentPrice: 250000,
          stcg: { gain: 0 },
          ltcg: { gain: 100000 },
        },
        {
          id: '3',
          coin: 'SOL',
          coinName: 'Solana',
          logo: 'https://cryptologos.cc/logos/solana-sol-logo.png',
          totalHolding: 50,
          avgBuyPrice: 8000,
          currentPrice: 12000,
          stcg: { gain: 150000 },
          ltcg: { gain: 50000 },
        },
        {
          id: '4',
          coin: 'ADA',
          coinName: 'Cardano',
          logo: 'https://cryptologos.cc/logos/cardano-ada-logo.png',
          totalHolding: 1000,
          avgBuyPrice: 50,
          currentPrice: 35,
          stcg: { gain: -10000 },
          ltcg: { gain: -5000 },
        },
        {
          id: '5',
          coin: 'DOT',
          coinName: 'Polkadot',
          logo: 'https://cryptologos.cc/logos/polkadot-new-dot-logo.png',
          totalHolding: 100,
          avgBuyPrice: 600,
          currentPrice: 500,
          stcg: { gain: -10000 },
          ltcg: { gain: 0 },
        }
      ]);
    }, 500);
  });
};
