'use client';
import React, { useState } from 'react';
import { Box, Typography, Container, TextField, Button, Alert, Snackbar } from '@mui/material';
import { useSubscribeNewsletterMutation } from '@/lib/store';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [subscribe, { isLoading }] = useSubscribeNewsletterMutation();
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    try {
      const response = await subscribe({ email }).unwrap();
      setSnackbar({ open: true, message: response.message, severity: 'success' });
      setEmail('');
    } catch (err: any) {
      const errorMessage = err?.data?.message || 'Failed to subscribe. Please try again.';
      setSnackbar({ open: true, message: Array.isArray(errorMessage) ? errorMessage[0] : errorMessage, severity: 'error' });
    }
  };

  return (
    <Box sx={{ py: 10, position: 'relative', zIndex: 1 }}>
      <Container maxWidth="md">
        <Box
          sx={{
            background: 'rgba(11, 14, 20, 0.8)',
            backdropFilter: 'blur(10px)',
            borderRadius: '24px',
            p: { xs: 4, md: 6 },
            textAlign: 'center',
            border: '1px solid rgba(0, 255, 127, 0.2)',
            boxShadow: '0 0 40px rgba(0, 255, 127, 0.05)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Background Glows */}
          <Box sx={{ position: 'absolute', top: '-20%', left: '-10%', width: '300px', height: '300px', background: 'rgba(0, 255, 127, 0.1)', filter: 'blur(80px)', borderRadius: '50%', zIndex: -1 }} />
          <Box sx={{ position: 'absolute', bottom: '-20%', right: '-10%', width: '300px', height: '300px', background: 'rgba(0, 255, 127, 0.1)', filter: 'blur(80px)', borderRadius: '50%', zIndex: -1 }} />

          <Typography
            variant="h3"
            sx={{
              color: '#fff',
              fontWeight: 800,
              mb: 4,
              fontSize: { xs: '1.8rem', md: '2.5rem' },
            }}
          >
            Want to be aware of all update
          </Typography>

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              gap: 2,
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            <TextField
              fullWidth
              placeholder="Enter your email"
              variant="outlined"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: '#fff',
                  borderRadius: '12px',
                  bgcolor: 'rgba(255, 255, 255, 0.05)',
                  '& fieldset': {
                    borderColor: 'rgba(0, 255, 127, 0.3)',
                  },
                  '&:hover fieldset': {
                    borderColor: '#00FF7F',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#00FF7F',
                    borderWidth: '2px',
                  },
                },
              }}
            />
            <Button
              type="submit"
              variant="contained"
              disabled={isLoading}
              sx={{
                bgcolor: '#00FF7F',
                color: '#000',
                fontWeight: 700,
                px: 4,
                borderRadius: '12px',
                textTransform: 'none',
                fontSize: '1rem',
                minWidth: '150px',
                '&:hover': {
                  bgcolor: '#00cc66',
                },
                '&.Mui-disabled': {
                  bgcolor: 'rgba(0, 255, 127, 0.3)',
                  color: 'rgba(0, 0, 0, 0.5)',
                },
              }}
            >
              {isLoading ? 'Subscribing...' : 'Subscribe'}
            </Button>
          </Box>
        </Box>
      </Container>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%', borderRadius: '12px' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default NewsletterSection;
