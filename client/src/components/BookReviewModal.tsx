import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  Alert,
} from '@mui/material';
import type { GoogleBook, Book } from '../types/book';
import { bookApi } from '../services/api';

interface BookReviewModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  book: GoogleBook | null;
  existingBook?: Book;
}

export const BookReviewModal = ({
  open,
  onClose,
  onSuccess,
  book,
  existingBook,
}: BookReviewModalProps) => {
  const [review, setReview] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (existingBook) {
      setReview(existingBook.review);
    } else {
      setReview('');
    }
  }, [existingBook, open]);

  const handleSubmit = async () => {
    if (!review.trim()) {
      setError('Review is required');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      if (existingBook) {
        // Update existing review
        await bookApi.updateBook(existingBook.id, review);
      } else if (book) {
        // Create new book with review
        await bookApi.createBook({
          ...book,
          review,
        });
      }
      onSuccess();
      handleClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save review');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setReview('');
    setError('');
    onClose();
  };

  if (!book && !existingBook) return null;

  const displayBook = existingBook || book!;

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>{existingBook ? 'Edit Review' : 'Write Review'}</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box sx={{ mb: 3 }}>
          <Typography variant="h6">{displayBook.title}</Typography>
          <Typography variant="body2" color="text.secondary">
            by {displayBook.authors.join(', ')}
          </Typography>
        </Box>

        <TextField
          fullWidth
          multiline
          rows={6}
          label="Your Review"
          placeholder="What did you think of this book?"
          value={review}
          onChange={e => setReview(e.target.value)}
          required
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={isSubmitting || !review.trim()}
        >
          {isSubmitting ? 'Saving...' : 'Save Review'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
