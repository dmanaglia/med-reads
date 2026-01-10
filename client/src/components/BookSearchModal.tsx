import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Typography,
  CircularProgress,
  Alert,
} from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';
import type { GoogleBook } from '../types/book';
import { bookApi } from '../services/api';

interface BookSearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectBook: (book: GoogleBook) => void;
}

export const BookSearchModal = ({
  open,
  onClose,
  onSelectBook,
}: BookSearchModalProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<GoogleBook[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setError('');
    try {
      const data = await bookApi.searchGoogleBooks(searchQuery);
      setSearchResults(data.books);
      if (data.books.length === 0) {
        setError('No books found. Try a different search term.');
      }
    } catch (err) {
      setError('Search failed. Please try again.');
      console.error('Search error:', err);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectBook = (book: GoogleBook) => {
    onSelectBook(book);
    handleClose();
  };

  const handleClose = () => {
    setSearchQuery('');
    setSearchResults([]);
    setError('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>Search for a Book</DialogTitle>
      <DialogContent>
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
            <TextField
              fullWidth
              placeholder="Search by title, author, or ISBN..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleSearch()}
            />
            <Button
              variant="contained"
              onClick={handleSearch}
              disabled={isSearching || !searchQuery.trim()}
              startIcon={
                isSearching ? <CircularProgress size={20} /> : <SearchIcon />
              }
            >
              Search
            </Button>
          </Box>
        </Box>

        {error && (
          <Alert severity="info" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <List sx={{ maxHeight: 400, overflow: 'auto' }}>
          {searchResults.map(book => (
            <ListItem key={book.googleBooksId} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                onClick={() => handleSelectBook(book)}
                sx={{
                  border: 1,
                  borderColor: 'divider',
                  borderRadius: 1,
                }}
              >
                <ListItemAvatar>
                  <Avatar
                    src={book.imageUrl || undefined}
                    variant="rounded"
                    sx={{ width: 60, height: 80 }}
                  >
                    📚
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={book.title}
                  secondary={
                    <>
                      <Typography variant="body2" color="text.secondary">
                        {book.authors.join(', ')}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {book.publishedDate &&
                          `Published: ${book.publishedDate}`}
                        {book.pageCount && ` • ${book.pageCount} pages`}
                      </Typography>
                    </>
                  }
                  sx={{ ml: 2 }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </DialogContent>
    </Dialog>
  );
};
