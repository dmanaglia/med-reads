import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  Box,
  // Typography,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useAuth } from '../hooks/useAuth';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export const AuthModal = ({ open, onClose }: AuthModalProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        if (!name.trim()) {
          setError('Name is required');
          setIsSubmitting(false);
          return;
        }
        await register(email, password, name);
      }
      handleClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Authentication failed. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setEmail('');
    setPassword('');
    setName('');
    setError('');
    setIsLogin(true);
    setIsSubmitting(false);
    onClose();
  };

  // Disallow new user registration until later date
  // const toggleMode = () => {
  //   setIsLogin(!isLogin);
  //   setError('');
  // };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
      <DialogTitle>{isLogin ? 'Login' : 'Register'}</DialogTitle>
      <DialogContent>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {!isLogin && (
            <TextField
              margin="normal"
              required
              fullWidth
              id="name"
              label="Name"
              name="name"
              autoComplete="name"
              autoFocus={!isLogin}
              value={name}
              onChange={e => setName(e.target.value)}
              disabled={isSubmitting}
            />
          )}

          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            autoComplete="email"
            type="email"
            autoFocus={isLogin}
            value={email}
            onChange={e => setEmail(e.target.value)}
            disabled={isSubmitting}
          />

          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Password"
            type="password"
            id="password"
            autoComplete="current-password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            disabled={isSubmitting}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <CircularProgress size={24} color="inherit" />
            ) : isLogin ? (
              'Login'
            ) : (
              'Register'
            )}
          </Button>

          {/* Disallow new user registration until later date */}
          {/* <Box sx={{ textAlign: 'center' }}>
            <Typography variant="body2">
              {isLogin
                ? "Don't have an account? "
                : 'Already have an account? '}
              <Button
                onClick={toggleMode}
                sx={{ textTransform: 'none', p: 0, minWidth: 0 }}
                disabled={isSubmitting}
              >
                {isLogin ? 'Register' : 'Login'}
              </Button>
            </Typography>
          </Box> */}
        </Box>
      </DialogContent>
    </Dialog>
  );
};
