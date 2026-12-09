-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Category" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "i18n" TEXT NOT NULL DEFAULT '{}'
);
INSERT INTO "new_Category" ("id", "name", "order", "slug") SELECT "id", "name", "order", "slug" FROM "Category";
DROP TABLE "Category";
ALTER TABLE "new_Category" RENAME TO "Category";
CREATE UNIQUE INDEX "Category_slug_key" ON "Category"("slug");
CREATE TABLE "new_Certificate" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "number" TEXT NOT NULL DEFAULT '',
    "validUntil" TEXT NOT NULL DEFAULT '',
    "scope" TEXT NOT NULL DEFAULT '',
    "description" TEXT NOT NULL DEFAULT '',
    "pdfUrl" TEXT NOT NULL DEFAULT '',
    "image" TEXT NOT NULL DEFAULT '',
    "order" INTEGER NOT NULL DEFAULT 0,
    "i18n" TEXT NOT NULL DEFAULT '{}'
);
INSERT INTO "new_Certificate" ("code", "description", "id", "image", "number", "order", "pdfUrl", "scope", "slug", "title", "validUntil") SELECT "code", "description", "id", "image", "number", "order", "pdfUrl", "scope", "slug", "title", "validUntil" FROM "Certificate";
DROP TABLE "Certificate";
ALTER TABLE "new_Certificate" RENAME TO "Certificate";
CREATE UNIQUE INDEX "Certificate_slug_key" ON "Certificate"("slug");
CREATE TABLE "new_ContentItem" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "group" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "text" TEXT NOT NULL DEFAULT '',
    "extra" TEXT NOT NULL DEFAULT '',
    "icon" TEXT NOT NULL DEFAULT '',
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "i18n" TEXT NOT NULL DEFAULT '{}'
);
INSERT INTO "new_ContentItem" ("createdAt", "extra", "group", "icon", "id", "order", "text", "title") SELECT "createdAt", "extra", "group", "icon", "id", "order", "text", "title" FROM "ContentItem";
DROP TABLE "ContentItem";
ALTER TABLE "new_ContentItem" RENAME TO "ContentItem";
CREATE INDEX "ContentItem_group_order_idx" ON "ContentItem"("group", "order");
CREATE TABLE "new_LegalDoc" (
    "slug" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "updated" TEXT NOT NULL,
    "intro" TEXT NOT NULL,
    "sections" TEXT NOT NULL DEFAULT '[]',
    "i18n" TEXT NOT NULL DEFAULT '{}'
);
INSERT INTO "new_LegalDoc" ("intro", "sections", "slug", "title", "updated") SELECT "intro", "sections", "slug", "title", "updated" FROM "LegalDoc";
DROP TABLE "LegalDoc";
ALTER TABLE "new_LegalDoc" RENAME TO "LegalDoc";
CREATE TABLE "new_Product" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "categoryId" INTEGER NOT NULL,
    "organic" BOOLEAN NOT NULL DEFAULT false,
    "core" BOOLEAN NOT NULL DEFAULT false,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "summary" TEXT NOT NULL,
    "highlight" TEXT NOT NULL DEFAULT '',
    "specs" TEXT NOT NULL DEFAULT '[]',
    "moq" TEXT NOT NULL DEFAULT '',
    "packaging" TEXT NOT NULL DEFAULT '',
    "image" TEXT NOT NULL DEFAULT '',
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "i18n" TEXT NOT NULL DEFAULT '{}',
    CONSTRAINT "Product_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Product" ("categoryId", "core", "createdAt", "highlight", "id", "image", "moq", "name", "order", "organic", "packaging", "published", "slug", "specs", "summary", "updatedAt") SELECT "categoryId", "core", "createdAt", "highlight", "id", "image", "moq", "name", "order", "organic", "packaging", "published", "slug", "specs", "summary", "updatedAt" FROM "Product";
DROP TABLE "Product";
ALTER TABLE "new_Product" RENAME TO "Product";
CREATE UNIQUE INDEX "Product_slug_key" ON "Product"("slug");
CREATE TABLE "new_Service" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "longText" TEXT NOT NULL DEFAULT '',
    "details" TEXT NOT NULL DEFAULT '[]',
    "icon" TEXT NOT NULL DEFAULT '',
    "image" TEXT NOT NULL DEFAULT '',
    "order" INTEGER NOT NULL DEFAULT 0,
    "i18n" TEXT NOT NULL DEFAULT '{}'
);
INSERT INTO "new_Service" ("details", "icon", "id", "image", "longText", "order", "slug", "summary", "title") SELECT "details", "icon", "id", "image", "longText", "order", "slug", "summary", "title" FROM "Service";
DROP TABLE "Service";
ALTER TABLE "new_Service" RENAME TO "Service";
CREATE UNIQUE INDEX "Service_slug_key" ON "Service"("slug");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
