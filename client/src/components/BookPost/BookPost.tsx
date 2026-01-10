import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Button,
  IconButton,
  Chip,
  Stack,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  OpenInNew,
} from '@mui/icons-material';
import { useAuth } from '../../hooks/useAuth';
import type { Book } from '../../types/book';

interface BookPostProps {
  book: Book;
  onEdit?: (book: Book) => void;
  onDelete?: (bookId: string) => void;
}

export const BookPost = ({ book, onEdit, onDelete }: BookPostProps) => {
  const { user } = useAuth();
  const isAdmin = user?.isAdmin;

  return (
    <Card
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        mb: 3,
        position: 'relative',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6,
        },
      }}
    >
      {/* Book Cover Image */}
      <CardMedia
        component="img"
        sx={{
          width: { xs: '100%', sm: 200 },
          height: { xs: 300, sm: 'auto' },
          objectFit: 'cover',
        }}
        image={
          book.imageUrl || 'https://via.placeholder.com/200x300?text=No+Cover'
        }
        alt={book.title}
      />

      {/* Content Section */}
      <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <CardContent sx={{ flex: '1 0 auto', position: 'relative' }}>
          {/* Admin Actions */}
          {isAdmin && (
            <Box
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                display: 'flex',
                gap: 1,
              }}
            >
              <IconButton
                size="small"
                onClick={() => onEdit?.(book)}
                sx={{
                  bgcolor: 'background.paper',
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              >
                <EditIcon fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                onClick={() => onDelete?.(book.id)}
                sx={{
                  bgcolor: 'background.paper',
                  '&:hover': {
                    bgcolor: 'error.light',
                    color: 'error.contrastText',
                  },
                }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Box>
          )}

          {/* Title and Author */}
          <Typography
            variant="h5"
            component="h2"
            gutterBottom
            sx={{ pr: isAdmin ? 10 : 0 }}
          >
            {book.title}
            {book.subtitle && (
              <Typography variant="h6" component="span" color="text.secondary">
                {' '}
                - {book.subtitle}
              </Typography>
            )}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            by {book.authors.join(', ')}
          </Typography>

          {/* Published Date and Page Count */}
          <Typography
            variant="caption"
            color="text.secondary"
            display="block"
            sx={{ mb: 2 }}
          >
            {book.publishedDate && `Published: ${book.publishedDate}`}
            {book.pageCount && ` • ${book.pageCount} pages`}
            {book.publisher && ` • ${book.publisher}`}
          </Typography>

          {/* Categories */}
          {book.categories && book.categories.length > 0 && (
            <Stack
              direction="row"
              spacing={1}
              sx={{ mb: 2, flexWrap: 'wrap', gap: 1 }}
            >
              {book.categories.map((category, index) => (
                <Chip
                  key={index}
                  label={category}
                  size="small"
                  variant="outlined"
                />
              ))}
            </Stack>
          )}

          {/* Book Description */}
          {book.description && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary" paragraph>
                {book.description.length > 300
                  ? `${book.description.substring(0, 300)}...`
                  : book.description}
              </Typography>
            </Box>
          )}

          {/* Admin Review */}
          <Box
            sx={{
              bgcolor: 'action.hover',
              p: 2,
              borderRadius: 1,
              mb: 2,
            }}
          >
            <Typography variant="subtitle2" gutterBottom fontWeight="bold">
              Review:
            </Typography>
            <Typography variant="body1">{book.review}</Typography>
          </Box>

          {/* Links */}
          {book.previewLink && (
            <Button
              variant="outlined"
              endIcon={<OpenInNew />}
              href={book.previewLink}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ mt: 1 }}
            >
              Preview on Google Books
            </Button>
          )}
        </CardContent>
      </Box>
    </Card>
  );
};
