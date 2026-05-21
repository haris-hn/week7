'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#00F5FF', // Vibrant Cyan from "Connect Wallet"
      contrastText: '#000000',
    },
    secondary: {
      main: '#FFFFFF',
    },
    background: {
      default: '#000000',
      paper: '#121212',
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#B0B0B0',
    },
  },
  typography: {
    fontFamily: '"Montserrat", "Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '4rem',
      fontWeight: 800,
      lineHeight: 1.1,
      '@media (max-width:600px)': {
        fontSize: '2.5rem',
      },
    },
    h2: {
      fontSize: '2.5rem',
      fontWeight: 700,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '50px',
          textTransform: 'none',
          padding: '10px 28px',
          fontWeight: 600,
        },
        containedPrimary: {
          background: 'linear-gradient(90deg, #00F5FF 0%, #00D1FF 100%)',
          '&:hover': {
            background: 'linear-gradient(90deg, #00D1FF 0%, #00F5FF 100%)',
          },
        },
      },
    },
  },
});

export default theme;
