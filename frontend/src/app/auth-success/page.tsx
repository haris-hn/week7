'use client';
import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { setCredentials } from '@/lib/features/authSlice';
import { Box, CircularProgress, Typography } from '@mui/material';

const AuthSuccess = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useDispatch();

  useEffect(() => {
    const token = searchParams.get('token');

    if (token) {
      // In a real app, you'd fetch the user profile with the token here
      // For now, we'll decode the JWT (optionally) or just assume the backend redirected with it.
      // Since we want to be "recognized", let's assume we have a profile endpoint
      // But for this simple flow, I'll just save the token.
      
      // We can use a placeholder user or fetch it.
      // I'll dispatch a placeholder and the real user can be fetched via a hook later.
      const placeholderUser = {
          email: '',
          name: 'Logged In User',
          avatar: '',
          _id: ''
      };

      dispatch(setCredentials({ user: placeholderUser, token }));
      
      setTimeout(() => {
        router.push('/');
      }, 1500);
    } else {
      router.push('/');
    }
  }, [searchParams, dispatch, router]);

  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: '#0B0E14',
        color: '#fff',
      }}
    >
      <CircularProgress sx={{ color: '#00FF7F', mb: 2 }} />
      <Typography variant="h6">Authenticating...</Typography>
    </Box>
  );
};

export default AuthSuccess;
