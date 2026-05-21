'use client';
import React from 'react';
import { Box, Typography, Container, Grid, Stack, IconButton, Link } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import YouTubeIcon from '@mui/icons-material/YouTube';

const Footer = () => {
  return (
    <Box sx={{ bgcolor: '#05070A', pt: 10, pb: 5, borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
      <Container maxWidth="xl">
        <Grid container spacing={8}>
          {/* Brand Column */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
              <Box sx={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Lines */}
                  <path d="M26 6 L6 6 L6 26 L26 26 L26 14" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  {/* Dots */}
                  <circle cx="6" cy="6" r="5.5" fill="white"/>
                  <circle cx="26" cy="6" r="5.5" fill="white"/>
                  <circle cx="6" cy="26" r="5.5" fill="white"/>
                  <circle cx="26" cy="26" r="5.5" fill="white"/>
                </svg>
              </Box>
              <Typography variant="h5" sx={{ color: '#fff', fontWeight: 800 }}>
                Circlechain
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)', lineHeight: 1.8, maxWidth: '300px' }}>
              Amet minim mollit non deserunt ullamco est aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
            </Typography>
          </Grid>

          {/* Links Column */}
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Quick Link
            </Typography>
            <Stack spacing={2}>
              <Link href="#" sx={{ color: 'rgba(255, 255, 255, 0.6)', textDecoration: 'none', '&:hover': { color: '#00FF7F' } }}>How it work</Link>
              <Link href="#" sx={{ color: 'rgba(255, 255, 255, 0.6)', textDecoration: 'none', '&:hover': { color: '#00FF7F' } }}>Blog</Link>
              <Link href="#" sx={{ color: 'rgba(255, 255, 255, 0.6)', textDecoration: 'none', '&:hover': { color: '#00FF7F' } }}>Support</Link>
            </Stack>
          </Grid>

          {/* Social Column */}
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Social Media
            </Typography>
            <Stack direction="row" spacing={1.5}>
              {[FacebookIcon, InstagramIcon, LinkedInIcon, TwitterIcon, YouTubeIcon].map((Icon, i) => (
                <IconButton 
                  key={i} 
                  sx={{ 
                    bgcolor: 'rgba(255, 255, 255, 0.05)', 
                    color: '#fff',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    '&:hover': {
                      bgcolor: '#00FF7F',
                      color: '#000',
                      borderColor: '#00FF7F'
                    }
                  }}
                >
                  <Icon size={20} />
                </IconButton>
              ))}
            </Stack>
          </Grid>
        </Grid>

        <Box sx={{ mt: 10, pt: 3, borderTop: '1px solid rgba(255, 255, 255, 0.05)', display: 'flex', justifyContent: 'flex-end' }}>
          <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.4)' }}>
            (c) 2022 Circlechain
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
