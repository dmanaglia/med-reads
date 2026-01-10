const API_URL = '/api';

// Helper to get auth token
function getAuthHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}

export const bookApi = {
  // Search Google Books
  async searchGoogleBooks(query: string) {
    const response = await fetch(
      `${API_URL}/google-books/search?q=${encodeURIComponent(query)}`,
      {
        headers: getAuthHeaders(),
      }
    );
    if (!response.ok) throw new Error('Search failed');
    return response.json();
  },

  // Get all reviewed books
  async getAllBooks() {
    const response = await fetch(`${API_URL}/books`);
    if (!response.ok) throw new Error('Failed to fetch books');
    return response.json();
  },

  // Create book with review
  async createBook(bookData: any) {
    const response = await fetch(`${API_URL}/books`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(bookData),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create book');
    }
    return response.json();
  },

  // Update book review
  async updateBook(id: string, review: string, rating?: number) {
    const response = await fetch(`${API_URL}/books/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ review, rating }),
    });
    if (!response.ok) throw new Error('Failed to update book');
    return response.json();
  },

  // Delete book
  async deleteBook(id: string) {
    const response = await fetch(`${API_URL}/books/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error('Failed to delete book');
  },
};
