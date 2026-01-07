import { Container, Typography, Box } from '@mui/material';

export const HomePage = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Box>
        <Typography variant="h3" component="h1" gutterBottom>
          Welcome to Book Tracker
        </Typography>
        <Typography variant="body1">
          Track your reading journey, write reviews, and discover new books.
        </Typography>
      </Box>
    </Container>
  );
};
