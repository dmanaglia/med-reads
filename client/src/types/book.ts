export interface IndustryIdentifier {
  type: string;
  identifier: string;
}

export interface GoogleBook {
  googleBooksId: string;
  title: string;
  subtitle?: string;
  authors: string[];
  publisher?: string;
  publishedDate?: string;
  description?: string;
  industryIdentifiers?: IndustryIdentifier[];
  pageCount?: number;
  printType?: string;
  categories: string[];
  language?: string;
  publicDomain: boolean;
  imageUrl?: string;
  smallImageUrl?: string;
  previewLink?: string;
  infoLink?: string;
}

export interface Book extends GoogleBook {
  id: string;
  review: string;
  createdAt: string;
  updatedAt: string;
}
