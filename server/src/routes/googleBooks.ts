import express, { Request, Response } from 'express';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

const GOOGLE_BOOKS_API = 'https://www.googleapis.com/books/v1/volumes';

// Helper function to transform Google Books data
function transformGoogleBook(item: any) {
  const volumeInfo = item.volumeInfo;

  console.log(volumeInfo);

  return {
    googleBooksId: item.id,
    title: volumeInfo.title,
    subtitle: volumeInfo.subtitle || null,
    authors: volumeInfo.authors || [],
    publisher: volumeInfo.publisher || null,
    publishedDate: volumeInfo.publishedDate || null,
    description: volumeInfo.description || null,
    industryIdentifiers: volumeInfo.industryIdentifiers || null,
    pageCount: volumeInfo.pageCount || null,
    printType: volumeInfo.printType || null,
    categories: volumeInfo.categories || [],
    language: volumeInfo.language || null,
    publicDomain: volumeInfo.accessInfo?.publicDomain || false,
    imageUrl:
      volumeInfo.imageLinks?.thumbnail?.replace('http:', 'https:') || null,
    smallImageUrl:
      volumeInfo.imageLinks?.smallThumbnail?.replace('http:', 'https:') || null,
    previewLink:
      volumeInfo.accessInfo?.webReaderLink || volumeInfo.previewLink || null,
    infoLink: volumeInfo.infoLink || null,
  };
}

// Search Google Books (admin only)
router.get(
  '/search',
  authenticate,
  requireAdmin,
  async (req: Request, res: Response) => {
    try {
      const { q } = req.query;

      if (!q || typeof q !== 'string') {
        return res.status(400).json({ error: 'Search query is required' });
      }

      const response = await fetch(
        `${GOOGLE_BOOKS_API}?q=${encodeURIComponent(q)}&maxResults=10`
      );

      if (!response.ok) {
        throw new Error('Google Books API request failed');
      }

      const data = await response.json();

      const books = data.items?.map(transformGoogleBook) || [];

      res.json({ books });
    } catch (error) {
      console.error('Error searching Google Books:', error);
      res.status(500).json({ error: 'Failed to search books' });
    }
  }
);

// Get book details by Google Books ID (admin only)
router.get(
  '/:googleBooksId',
  authenticate,
  requireAdmin,
  async (req: Request, res: Response) => {
    try {
      const { googleBooksId } = req.params;

      const response = await fetch(`${GOOGLE_BOOKS_API}/${googleBooksId}`);

      if (!response.ok) {
        return res.status(404).json({ error: 'Book not found' });
      }

      const item = await response.json();
      const book = transformGoogleBook(item);

      res.json(book);
    } catch (error) {
      console.error('Error fetching book from Google Books:', error);
      res.status(500).json({ error: 'Failed to fetch book details' });
    }
  }
);

export default router;
