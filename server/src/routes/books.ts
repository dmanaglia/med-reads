import express, { Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET all books (public)
router.get('/', async (_req: Request, res: Response) => {
  try {
    const books = await prisma.book.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(books);
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({ error: 'Failed to fetch books' });
  }
});

// GET single book (public)
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const book = await prisma.book.findUnique({
      where: { id },
    });

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.json(book);
  } catch (error) {
    console.error('Error fetching book:', error);
    res.status(500).json({ error: 'Failed to fetch book' });
  }
});

// POST create book with review (admin only)
router.post(
  '/',
  authenticate,
  requireAdmin,
  async (req: Request, res: Response) => {
    try {
      const {
        googleBooksId,
        title,
        subtitle,
        authors,
        publisher,
        publishedDate,
        description,
        industryIdentifiers,
        pageCount,
        printType,
        categories,
        language,
        publicDomain,
        imageUrl,
        smallImageUrl,
        previewLink,
        infoLink,
        review,
      } = req.body;

      // Validate required fields
      if (!googleBooksId || !title || !review) {
        return res.status(400).json({
          error: 'Google Books ID, title, and review are required',
        });
      }

      // Check if book already exists
      const existingBook = await prisma.book.findUnique({
        where: { googleBooksId },
      });

      if (existingBook) {
        return res.status(400).json({
          error: 'This book has already been reviewed',
        });
      }

      const book = await prisma.book.create({
        data: {
          googleBooksId,
          title,
          subtitle,
          authors: authors || [],
          publisher,
          publishedDate,
          description,
          industryIdentifiers: industryIdentifiers || null,
          pageCount,
          printType,
          categories: categories || [],
          language,
          publicDomain,
          imageUrl,
          smallImageUrl,
          previewLink,
          infoLink,
          review,
        },
      });

      res.status(201).json(book);
    } catch (error) {
      console.error('Error creating book:', error);
      res.status(500).json({ error: 'Failed to create book' });
    }
  }
);

// PUT update book review (admin only)
router.put(
  '/:id',
  authenticate,
  requireAdmin,
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { review } = req.body;

      // Check if book exists
      const existingBook = await prisma.book.findUnique({
        where: { id },
      });

      if (!existingBook) {
        return res.status(404).json({ error: 'Book not found' });
      }

      const book = await prisma.book.update({
        where: { id },
        data: {
          review: review ?? existingBook.review,
        },
      });

      res.json(book);
    } catch (error) {
      console.error('Error updating book:', error);
      res.status(500).json({ error: 'Failed to update book' });
    }
  }
);

// DELETE book (admin only)
router.delete(
  '/:id',
  authenticate,
  requireAdmin,
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      const existingBook = await prisma.book.findUnique({
        where: { id },
      });

      if (!existingBook) {
        return res.status(404).json({ error: 'Book not found' });
      }

      await prisma.book.delete({
        where: { id },
      });

      res.status(204).send();
    } catch (error) {
      console.error('Error deleting book:', error);
      res.status(500).json({ error: 'Failed to delete book' });
    }
  }
);

export default router;
