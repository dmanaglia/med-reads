import { Container, Typography, Box, Button, Stack } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { BookPost, type Book } from '../../components/BookPost';
import { useAuth } from '../../hooks/useAuth';

// Mock data for now
const mockBooks: Book[] = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    description:
      'A classic novel set in the Jazz Age that explores themes of wealth, love, and the American Dream. Nick Carraway becomes drawn into the world of his mysterious neighbor, Jay Gatsby, and his obsession with Daisy Buchanan.',
    imageUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400',
    purchaseLink:
      'https://www.amazon.com/Great-Gatsby-F-Scott-Fitzgerald/dp/0743273567',
    tags: ['Classic', 'Fiction', 'American Literature'],
    publishedDate: '1925-04-10',
  },
  {
    id: '2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    description:
      'A gripping tale of racial injustice and childhood innocence in the Deep South. Through the eyes of Scout Finch, we witness her father Atticus defend a Black man falsely accused of a crime.',
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
    purchaseLink:
      'https://www.amazon.com/Kill-Mockingbird-Harper-Lee/dp/0060935464',
    tags: ['Classic', 'Fiction', 'Historical'],
    publishedDate: '1960-07-11',
  },
  {
    id: '3',
    title: '1984',
    author: 'George Orwell',
    description:
      'A dystopian masterpiece that depicts a totalitarian society under constant surveillance. Winston Smith struggles to maintain his humanity in a world where independent thought is a crime.',
    imageUrl:
      'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400',
    purchaseLink:
      'https://www.amazon.com/1984-Signet-Classics-George-Orwell/dp/0451524934',
    tags: ['Dystopian', 'Science Fiction', 'Political'],
    publishedDate: '1949-06-08',
  },
];

export const HomePage = () => {
  const { user } = useAuth();
  const isAdmin = user?.isAdmin;

  const handleEdit = (book: Book) => {
    console.log('Edit book:', book);
    // TODO: Open edit modal
  };

  const handleDelete = (bookId: string) => {
    console.log('Delete book:', bookId);
    // TODO: Show confirmation dialog and delete
  };

  const handleAddNew = () => {
    console.log('Add new book');
    // TODO: Open create modal
  };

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

      {/* Book List */}
      <Stack spacing={3}>
        {mockBooks.map(book => (
          <BookPost
            key={book.id}
            book={book}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </Stack>

      {/* Empty State (when no books) */}
      {mockBooks.length === 0 && (
        <Box
          sx={{
            textAlign: 'center',
            py: 8,
          }}
        >
          <Typography variant="h6" color="text.secondary">
            No books yet. {isAdmin && 'Click "Add New Book" to get started!'}
          </Typography>
        </Box>
      )}
    </Container>
  );
};
