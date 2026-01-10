-- CreateTable
CREATE TABLE "Book" (
    "id" TEXT NOT NULL,
    "googleBooksId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "subtitle" TEXT,
    "authors" TEXT[],
    "publisher" TEXT,
    "publishedDate" TEXT,
    "description" TEXT,
    "industryIdentifiers" JSONB,
    "pageCount" INTEGER,
    "printType" TEXT,
    "categories" TEXT[],
    "language" TEXT,
    "publicDomain" BOOLEAN NOT NULL,
    "imageUrl" TEXT,
    "smallImageUrl" TEXT,
    "previewLink" TEXT,
    "infoLink" TEXT,
    "review" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Book_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Book_googleBooksId_key" ON "Book"("googleBooksId");
