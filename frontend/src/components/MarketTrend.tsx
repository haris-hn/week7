'use client';
import React, { useEffect, useState } from 'react';
import { Box, Typography, Container, Grid, Stack, CircularProgress } from '@mui/material';
import NorthEastIcon from '@mui/icons-material/NorthEast';
import SouthEastIcon from '@mui/icons-material/SouthEast';

// Simple SVG sparkline component
const Sparkline = ({ data, color }: { data: number[], color: string }) => {
  if (!data || data.length === 0) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - ((val - min) / range) * 100;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg viewBox="0 -10 100 120" width="80" height="40" style={{ overflow: 'visible' }}>
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
        style={{
          filter: `drop-shadow(0px 4px 6px ${color}40)`,
        }}
      />
    </svg>
  );
};

interface CoinData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number;
  sparkline_in_7d: {
    price: number[];
  };
}

const mockFallbackData: CoinData[] = [
  { id: 'bitcoin', symbol: 'btc', name: 'Bitcoin', image: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png', current_price: 56623.54, price_change_percentage_24h: 1.41, sparkline_in_7d: { price: [1, 2, 1.5, 3, 2, 4, 3.5] } },
  { id: 'ethereum', symbol: 'eth', name: 'Ethereum', image: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png', current_price: 4267.90, price_change_percentage_24h: 2.22, sparkline_in_7d: { price: [1, 1.5, 1.2, 2.5, 2, 3, 3] } },
  { id: 'binancecoin', symbol: 'bnb', name: 'Binance', image: 'https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png', current_price: 587.74, price_change_percentage_24h: 0.82, sparkline_in_7d: { price: [1, 1.1, 1.3, 1.2, 1.5, 1.4, 1.6] } },
  { id: 'tether', symbol: 'usdt', name: 'Tether', image: 'https://assets.coingecko.com/coins/images/325/large/Tether.png', current_price: 0.9998, price_change_percentage_24h: 0.03, sparkline_in_7d: { price: [1, 1.001, 0.999, 1, 1.002, 0.998, 1] } },
];

// Duplicate to fill 16 items for the fallback
const fallback16 = Array.from({ length: 16 }, (_, i) => ({
  ...mockFallbackData[i % 4],
  id: `${mockFallbackData[i % 4].id}-${i}`
}));

const MarketTrend = () => {
  const [coins, setCoins] = useState<CoinData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLivePrices = async () => {
      try {
        const response = await fetch(
          'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=16&page=1&sparkline=true'
        );
        if (!response.ok) throw new Error('Rate limited or API error');
        const data = await response.json();
        setCoins(data);
      } catch (error) {
        console.error("Failed to fetch live prices, using fallback data:", error);
        setCoins(fallback16);
      } finally {
        setLoading(false);
      }
    };

    fetchLivePrices();
  }, []);

  return (
    <Box sx={{ py: 10, position: 'relative', zIndex: 1 }}>
      <Container maxWidth="xl">
        <Typography 
          variant="h3" 
          sx={{ 
            color: '#fff', 
            fontWeight: 800, 
            mb: 5,
            fontSize: { xs: '2rem', md: '2.5rem' } 
          }}
        >
          Market Trend
        </Typography>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 10 }}>
            <CircularProgress sx={{ color: '#00FF7F' }} />
          </Box>
        ) : (
          <Grid container spacing={3}>
            {coins.map((coin) => {
              const isPositive = coin.price_change_percentage_24h >= 0;
              const color = isPositive ? '#00FF7F' : '#FF4D4D';

              return (
                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={coin.id}>
                  <Box
                    sx={{
                      background: 'rgba(20, 24, 33, 0.6)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: '16px',
                      p: 3,
                      border: '1px solid rgba(0, 255, 127, 0.2)',
                      boxShadow: '0 4px 30px rgba(0, 255, 127, 0.05)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                        border: '1px solid rgba(0, 255, 127, 0.5)',
                        boxShadow: '0 8px 40px rgba(0, 255, 127, 0.15)',
                      }
                    }}
                  >
                    {/* Top Row: Coin Info */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box
                          component="img"
                          src={coin.image}
                          alt={coin.name}
                          sx={{ width: 32, height: 32, borderRadius: '50%' }}
                        />
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem', textTransform: 'uppercase' }}>
                            {coin.symbol}
                          </Typography>
                          <Typography sx={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.75rem', fontWeight: 600, bgcolor: 'rgba(255, 255, 255, 0.1)', px: 1, py: 0.2, borderRadius: '4px', textTransform: 'uppercase' }}>
                            {coin.name}
                          </Typography>
                        </Box>
                      </Box>
                      <Box sx={{ color: 'rgba(255, 255, 255, 0.5)' }}>
                         <NorthEastIcon fontSize="small" sx={{ color: '#fff' }} />
                      </Box>
                    </Box>

                    {/* Bottom Row: Price & Sparkline */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.5rem', mb: 0.5 }}>
                          ${coin.current_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                        </Typography>
                        <Typography sx={{ color, fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center' }}>
                          {isPositive ? '+' : ''}{coin.price_change_percentage_24h.toFixed(2)}%
                        </Typography>
                      </Box>
                      
                      <Box sx={{ width: 80, height: 40, mb: 1 }}>
                        <Sparkline data={coin.sparkline_in_7d?.price || []} color={color} />
                      </Box>
                    </Box>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default MarketTrend;
