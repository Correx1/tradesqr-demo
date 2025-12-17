'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import Image from 'next/image';

interface CryptoData {
  id: string;
  name: string;
  symbol: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  image: string;
  sparkline_in_7d: {
    price: number[];
  };
}

export default function LiveCryptoTable() {
  const [cryptoData, setCryptoData] = useState<CryptoData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=true&price_change_percentage=24h'
        );
        const data = await response.json();
        setCryptoData(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching crypto data:', error);
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 60000); // Refresh every 60s
    return () => clearInterval(interval);
  }, []);

  const formatPrice = (price: number) => {
    if (price < 1) return `$${price.toFixed(4)}`;
    return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatMarketCap = (cap: number) => {
    if (cap >= 1e12) return `$${(cap / 1e12).toFixed(2)}T`;
    if (cap >= 1e9) return `$${(cap / 1e9).toFixed(2)}B`;
    return `$${(cap / 1e6).toFixed(2)}M`;
  };

  const renderSparkline = (prices: number[]) => {
    if (!prices || prices.length === 0) return null;
    
    const max = Math.max(...prices);
    const min = Math.min(...prices);
    const range = max - min;
    
    const points = prices.map((price, index) => {
      const x = (index / (prices.length - 1)) * 100;
      const y = 100 - ((price - min) / range) * 100;
      return `${x},${y}`;
    }).join(' ');

    const isPositive = prices[prices.length - 1] > prices[0];
    
    return (
      <svg width="80" height="30" className="inline-block">
        <polyline
          points={points}
          fill="none"
          stroke={isPositive ? '#10B981' : '#EF4444'}
          strokeWidth="1.5"
        />
      </svg>
    );
  };

  if (loading) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="w-full h-full overflow-hidden rounded-2xl bg-linear-to-br from-purple-900/10 to-pink-900/10 backdrop-blur-md border border-purple-500/20">
      {/* Header */}
      <div className="px-6 py-4 border-b border-purple-500/20">
        <h3 className="text-white font-bold text-lg">Live Market Data</h3>
        <p className="text-gray-400 text-xs">Real-time cryptocurrency prices</p>
      </div>

      {/* Table */}
      <div className="overflow-y-auto max-h-112.5 custom-scrollbar">
        <table className="w-full">
          <thead className="sticky top-0 bg-black/50 backdrop-blur-sm">
            <tr className="text-gray-400 text-xs">
              <th className="text-left py-3 px-4">#</th>
              <th className="text-left py-3 px-4">Coin</th>
              <th className="text-right py-3 px-4">Price</th>
              <th className="text-right py-3 px-4">24h %</th>
              <th className="text-right py-3 px-4 hidden md:table-cell">Market Cap</th>
              <th className="text-right py-3 px-4 hidden lg:table-cell">Last 7 Days</th>
            </tr>
          </thead>
          <tbody>
            {cryptoData.map((crypto, index) => {
              const isPositive = crypto.price_change_percentage_24h > 0;
              return (
                <tr
                  key={crypto.id}
                  className="border-b border-purple-500/10 hover:bg-purple-500/5 transition-colors"
                >
                  <td className="py-4 px-4 text-gray-400 text-sm">{index + 1}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <Image
                        src={crypto.image}
                        alt={crypto.name}
                        width={24}
                        height={24}
                        className="rounded-full"
                        unoptimized
                      />
                      <div>
                        <div className="text-white font-semibold text-sm">{crypto.name}</div>
                        <div className="text-gray-500 text-xs uppercase">{crypto.symbol}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right text-white font-semibold text-sm">
                    {formatPrice(crypto.current_price)}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className={`flex items-center justify-end gap-1 ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                      {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      <span className="font-semibold text-sm">
                        {isPositive ? '+' : ''}{crypto.price_change_percentage_24h.toFixed(2)}%
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right text-gray-400 text-sm hidden md:table-cell">
                    {formatMarketCap(crypto.market_cap)}
                  </td>
                  <td className="py-4 px-4 text-right hidden lg:table-cell">
                    {renderSparkline(crypto.sparkline_in_7d.price)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-6 py-3 border-t border-purple-500/20 bg-black/30">
        <p className="text-gray-500 text-xs text-center">
          Powered by CoinGecko • Updates every 60 seconds
        </p>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(168, 85, 247, 0.1);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(168, 85, 247, 0.3);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(168, 85, 247, 0.5);
        }
      `}</style>
    </div>
  );
}
