'use client';
import React from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Box, 
  Container, 
  IconButton, 
  Button,
  Avatar,
  Menu,
  MenuItem,
  Link as MuiLink 
} from '@mui/material';
import { 
  Facebook, 
  Instagram, 
  LinkedIn, 
  SmartToy, 
  Telegram,
  Google,
  Logout
} from '@mui/icons-material';
import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/lib/store';
import { logout } from '@/lib/features/authSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const navLinks = [
    { title: 'How it work', href: '#' },
    { title: 'Blog', href: '#' },
    { title: 'Support', href: '#' },
  ];

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    handleClose();
  };

  const handleLogin = () => {
    console.log('Login button clicked');
    window.location.href = 'http://localhost:3001/auth/google';
  };

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        background: 'rgba(11, 14, 20, 0.8)',
        backdropFilter: 'blur(10px)',
        boxShadow: 'none',
        paddingY: '10px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        zIndex: 10000 // Ensure it's above everything
      }}
    >
      <Container maxWidth="xl">
        <Toolbar sx={{ justifyContent: 'space-between', minHeight: '60px' }}>
          
          {/* Logo Section */}
          <Box component={Link} href="/" sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', gap: 1.5, flex: 1 }}>
            <Box sx={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M26 6 L6 6 L6 26 L26 26 L26 14" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="6" cy="6" r="5.5" fill="white"/>
                <circle cx="26" cy="6" r="5.5" fill="white"/>
                <circle cx="6" cy="26" r="5.5" fill="white"/>
                <circle cx="26" cy="26" r="5.5" fill="white"/>
              </svg>
            </Box>
            <Typography variant="h5" sx={{ color: '#fff', fontWeight: 800, letterSpacing: '-0.5px', display: { xs: 'none', sm: 'block' } }}>
              Circlechain
            </Typography>
          </Box>

          {/* Navigation Links (Centered) */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 4, flex: 1, justifyContent: 'center' }}>
            {navLinks.map((link) => (
              <MuiLink
                key={link.title}
                component={Link}
                href={link.href}
                sx={{ 
                  color: 'rgba(255, 255, 255, 0.8)', 
                  textDecoration: 'none', 
                  fontWeight: 500,
                  fontSize: '0.9rem',
                  '&:hover': { color: '#00FF7F' },
                  transition: 'color 0.3s'
                }}
              >
                {link.title}
              </MuiLink>
            ))}
          </Box>

          {/* Auth Section (Right) */}
          <Box sx={{ display: 'flex', gap: 2, flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
            {isAuthenticated ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography sx={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600, display: { xs: 'none', sm: 'block' } }}>
                  {user?.name}
                </Typography>
                <IconButton onClick={handleMenu} sx={{ p: 0 }}>
                  <Avatar src={user?.avatar} sx={{ width: 40, height: 40, border: '2px solid #00FF7F' }}>
                    {user?.name?.charAt(0)}
                  </Avatar>
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleClose}
                  sx={{ 
                    '& .MuiPaper-root': { 
                      bgcolor: '#141821', 
                      color: '#fff',
                      border: '1px solid rgba(255,255,255,0.1)',
                      mt: 1.5
                    } 
                  }}
                >
                  <MenuItem onClick={handleLogout} sx={{ gap: 1.5 }}>
                    <Logout fontSize="small" /> Logout
                  </MenuItem>
                </Menu>
              </Box>
            ) : (
              <Button
                component="a"
                href="http://localhost:3001/auth/google"
                variant="contained"
                startIcon={<Google />}
                sx={{
                  bgcolor: '#fff',
                  color: '#000',
                  fontWeight: 700,
                  borderRadius: '12px',
                  px: 3,
                  textTransform: 'none',
                  '&:hover': {
                    bgcolor: '#f0f0f0',
                  }
                }}
              >
                Login with Google
              </Button>
            )}
          </Box>

        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
