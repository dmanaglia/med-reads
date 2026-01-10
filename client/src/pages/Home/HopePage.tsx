import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  Stack,
  CircularProgress,
  Alert,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { BookPost } from '../../components/BookPost/BookPost';
import { BookSearchModal } from '../../components/BookSearchModal';
import { BookReviewModal } from '../../components/BookReviewModal';
import { useAuth } from '../../hooks/useAuth';
import type { Book, GoogleBook } from '../../types/book';
import { bookApi } from '../../services/api';

export const HomePage = () => {
  const { user } = useAuth();
  const isAdmin = user?.isAdmin;

  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [selectedGoogleBook, setSelectedGoogleBook] =
    useState<GoogleBook | null>(null);
  const [editingBook, setEditingBook] = useState<Book | undefined>(undefined);

  // Load books on mount
  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await bookApi.getAllBooks();
      setBooks(data);
    } catch (err) {
      setError('Failed to load books');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddNew = () => {
    setSearchModalOpen(true);
  };

  const handleSelectBook = (book: GoogleBook) => {
    setSelectedGoogleBook(book);
    setEditingBook(undefined);
    setReviewModalOpen(true);
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setSelectedGoogleBook(null);
    setReviewModalOpen(true);
  };

  const handleDelete = async (bookId: string) => {
    if (!confirm('Are you sure you want to delete this book?')) return;

    try {
      await bookApi.deleteBook(bookId);
      loadBooks(); // Reload the list
    } catch (err) {
      alert('Failed to delete book');
      console.error(err);
    }
  };

  const handleReviewSuccess = () => {
    loadBooks(); // Reload the list
  };

  if (isLoading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '50vh',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4,
        }}
      >
        <Box>
          <Typography variant="h3" component="h1" gutterBottom>
            Book Collection
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Discover and explore our curated selection of books
          </Typography>
        </Box>

        {isAdmin && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddNew}
            size="large"
          >
            Add New Book
          </Button>
        )}
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Book List */}
      <Stack spacing={3}>
        {books.map(book => (
          <BookPost
            key={book.id}
            book={book}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </Stack>

      {/* Empty State */}
      {books.length === 0 && !isLoading && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary">
            No books yet. {isAdmin && 'Click "Add New Book" to get started!'}
          </Typography>
        </Box>
      )}

      {/* Modals */}
      <BookSearchModal
        open={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onSelectBook={handleSelectBook}
      />

      <BookReviewModal
        open={reviewModalOpen}
        onClose={() => {
          setReviewModalOpen(false);
          setSelectedGoogleBook(null);
          setEditingBook(undefined);
        }}
        onSuccess={handleReviewSuccess}
        book={selectedGoogleBook}
        existingBook={editingBook}
      />
    </Container>
  );
};
