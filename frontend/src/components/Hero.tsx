'use client';
import React from 'react';
import { Box, Typography, Button, Container, Grid, Stack } from '@mui/material';

const Hero = () => {
  return (
    <Box sx={{ minHeight: '100vh', pt: { xs: 15, md: 20 }, pb: 10, position: 'relative', zIndex: 1 }}>
      <Container maxWidth="xl">
        <Grid container spacing={4} sx={{ alignItems: 'center' }}>
          {/* Left Content */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ pr: { md: 5 } }}>
              <Typography 
                variant="h1" 
                sx={{ 
                  color: '#fff', 
                  mb: 3, 
                  lineHeight: 1.2,
                  fontWeight: 800,
                  fontSize: { xs: '2.5rem', md: '3.75rem' },
                  letterSpacing: '-1px'
                }}
              >
                Save, Buy and Sell<br />Your blockchain<br />asset
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ 
                  color: 'rgba(255, 255, 255, 0.8)', 
                  fontSize: '1.2rem', 
                  mb: 5,
                  lineHeight: 1.5
                }}
              >
                The easy to manage and trade<br />your cryptocurrency asset
              </Typography>
              
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2.5}>
                <Button 
                  variant="contained" 
                  size="large"
                  sx={{ 
                    px: 4.5, 
                    py: 1.5,
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: '#000',
                    background: '#B2FAFA',
                    borderRadius: '50px',
                    textTransform: 'none',
                    boxShadow: 'none',
                    '&:hover': {
                      background: '#BBFFFF',
                    }
                  }}
                >
                  Connect Wallet
                </Button>
                <Button 
                  variant="contained" 
                  size="large"
                  sx={{ 
                    px: 4.5, 
                    py: 1.5,
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: '#000',
                    background: '#FFFFFF',
                    borderRadius: '50px',
                    textTransform: 'none',
                    boxShadow: 'none',
                    '&:hover': {
                      background: '#f0f0f0',
                    }
                  }}
                >
                  Start trading
                </Button>
              </Stack>
            </Box>
          </Grid>

          {/* Right Illustration */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box 
              sx={{ 
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
                mt: { xs: 5, md: 0 }
              }}
            >
              <Box
                component="img"
                src="/hero-illustration.png"
                alt="Crypto Assets Illustration"
                sx={{
                  width: '100%',
                  height: 'auto',
                  maxWidth: '700px',
                  transform: { md: 'scale(1.15) translateX(5%)' },
                  transformOrigin: 'center right',
                  zIndex: 2,
                }}
              />
            </Box>
          </Grid>
        </Grid>

        {/* Bottom Section Link Text */}
        <Box sx={{ mt: 15, textAlign: 'center' }}>
           <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
              Global Decentralize currency based on
           </Typography>
           <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
              blockchain technology
           </Typography>
           <Typography variant="body1" sx={{ color: '#00FF7F', fontWeight: 600 }}>
              Web3 is the latest efficient technology
           </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Hero;
