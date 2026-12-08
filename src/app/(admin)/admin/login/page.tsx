'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { CustomFormLabel, CustomTextField } from '@/components/admin/modernize/forms/FormPrimitives';
import AdminLogo from '@/components/admin/modernize/shared/Logo';
import PageContainer from '@/components/admin/modernize/shared/PageContainer';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMsg(error.message);
        setLoading(false);
        return;
      }

      router.replace('/admin');
      router.refresh();
    } catch {
      setErrorMsg('Unable to sign in right now. Please try again.');
      setLoading(false);
    }
  };

  return (
    <PageContainer title="Admin Login — Source 365" description="Sign in to the Source 365 CMS admin dashboard.">
      <Grid container spacing={0} justifyContent="center" sx={{ minHeight: '100vh' }}>
        <Grid
          size={{ xs: 12, sm: 12, lg: 7, xl: 8 }}
          sx={{
            position: 'relative',
            bgcolor: 'primary.light',
            display: { xs: 'none', lg: 'flex' },
            flexDirection: 'column',
          }}>
          <Box px={4} pt={2}>
            <AdminLogo />
          </Box>
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              p: 4,
            }}>
            <Image
              src="/images/admin/login-bg.svg"
              alt="Source 365 Admin illustration"
              width={480}
              height={480}
              priority
              style={{ width: '100%', maxWidth: '480px', height: 'auto' }}
            />
          </Box>
        </Grid>

        <Grid
          size={{ xs: 12, sm: 12, lg: 5, xl: 4 }}
          display="flex"
          justifyContent="center"
          alignItems="center"
          bgcolor="background.paper">
          <Box p={4} sx={{ width: '100%', maxWidth: '420px' }}>
            <Box sx={{ display: { xs: 'block', lg: 'none' }, mb: 2 }}>
              <AdminLogo />
            </Box>

            <Typography fontWeight={700} variant="h3" mb={1}>
              Source 365 Admin
            </Typography>
            <Typography variant="subtitle1" color="textSecondary" mb={3}>
              Sign in to manage website content, portfolio walkthroughs, and consultation inquiries.
            </Typography>

            {errorMsg ? (
              <Alert severity="error" sx={{ mb: 2 }}>
                {errorMsg}
              </Alert>
            ) : null}

            <form onSubmit={handleSubmit}>
              <Stack spacing={1.5}>
                <Box>
                  <CustomFormLabel htmlFor="admin-email">Email Address</CustomFormLabel>
                  <CustomTextField
                    id="admin-email"
                    type="email"
                    variant="outlined"
                    fullWidth
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@source365.org"
                    autoComplete="email"
                  />
                </Box>

                <Box>
                  <CustomFormLabel htmlFor="admin-password">Password</CustomFormLabel>
                  <CustomTextField
                    id="admin-password"
                    type="password"
                    variant="outlined"
                    fullWidth
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                  />
                </Box>

                <Box pt={2}>
                  <Button
                    color="primary"
                    variant="contained"
                    size="large"
                    fullWidth
                    type="submit"
                    disabled={loading}
                    sx={{ py: 1.4, fontWeight: 600 }}>
                    {loading ? 'Signing in...' : 'Sign In to Dashboard'}
                  </Button>
                </Box>
              </Stack>
            </form>
          </Box>
        </Grid>
      </Grid>
    </PageContainer>
  );
}
