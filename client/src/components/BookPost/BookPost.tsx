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
  ShoppingCart,
} from '@mui/icons-material';
import { useAuth } from '../../hooks/useAuth';

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  imageUrl: string;
  purchaseLink: string;
  tags?: string[];
  publishedDate?: string;
}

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
        image={book.imageUrl}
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
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            by {book.author}
          </Typography>

          {/* Published Date */}
          {book.publishedDate && (
            <Typography
              variant="caption"
              color="text.secondary"
              display="block"
              sx={{ mb: 2 }}
            >
              Published: {new Date(book.publishedDate).getFullYear()}
            </Typography>
          )}

          {/* Tags */}
          {book.tags && book.tags.length > 0 && (
            <Stack
              direction="row"
              spacing={1}
              sx={{ mb: 2, flexWrap: 'wrap', gap: 1 }}
            >
              {book.tags.map((tag, index) => (
                <Chip key={index} label={tag} size="small" variant="outlined" />
              ))}
            </Stack>
          )}

          {/* Description */}
          <Typography variant="body1" color="text.primary" paragraph>
            {book.description}
          </Typography>

          {/* Purchase Link */}
          <Button
            variant="contained"
            startIcon={<ShoppingCart />}
            href={book.purchaseLink}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ mt: 2 }}
          >
            Get This Book
          </Button>
        </CardContent>
      </Box>
    </Card>
  );
};
