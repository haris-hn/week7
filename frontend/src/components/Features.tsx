'use client';
import React from 'react';
import { Box, Typography, Container, Grid, Stack } from '@mui/material';

const features = [
  {
    title: 'Access Token Market',
    description: 'Buy and sell token anytime and anywhere'
  },
  {
    title: 'User Friendly Interface',
    description: 'Easy to navigate'
  },
  {
    title: 'Ownership Token control',
    description: 'Be in control and own as many asset as possible'
  }
];

const FeaturesSection = () => {
  return (
    <Box sx={{ py: 10, position: 'relative', zIndex: 1 }}>
      <Container maxWidth="xl">
        <Grid container spacing={4} sx={{ alignItems: 'center' }}>
          {/* Left Illustration */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box 
              sx={{ 
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
              }}
            >
              <Box
                component="img"
                src="/Illustration.png"
                alt="Features Illustration"
                sx={{
                  width: '100%',
                  height: 'auto',
                  maxWidth: '600px',
                  zIndex: 2,
                }}
              />
            </Box>
          </Grid>

          {/* Right Content */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={4}>
              {features.map((feature, index) => (
                <Box 
                  key={index}
                  sx={{
                    background: 'linear-gradient(90deg, rgba(255,255,255,0.05) 0%, rgba(135,255,165,0.8) 100%)',
                    borderRadius: '16px',
                    p: 4,
                    textAlign: 'right',
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                      transform: 'translateX(-10px)',
                      background: 'linear-gradient(90deg, rgba(255,255,255,0.1) 0%, rgba(135,255,165,0.9) 100%)',
                    }
                  }}
                >
                  <Typography 
                    variant="h5" 
                    sx={{ 
                      color: '#fff', 
                      fontWeight: 700,
                      mb: 1
                    }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography 
                    variant="body1" 
                    sx={{ 
                      color: 'rgba(0, 0, 0, 0.7)', 
                      fontWeight: 500
                    }}
                  >
                    {feature.description}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default FeaturesSection;
