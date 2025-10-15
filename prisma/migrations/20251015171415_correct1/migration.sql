/*
  Warnings:

  - You are about to drop the column `Code` on the `CodeSubmission` table. All the data in the column will be lost.
  - Added the required column `code` to the `CodeSubmission` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_CodeSubmission" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "code" TEXT NOT NULL,
    "submittedBy" TEXT NOT NULL,
    "language" TEXT NOT NULL,
    "reviewedBy" TEXT,
    "reviewNote" INTEGER,
    "reviewText" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reviewedAt" DATETIME
);
INSERT INTO "new_CodeSubmission" ("createdAt", "id", "language", "reviewNote", "reviewText", "reviewedAt", "reviewedBy", "submittedBy") SELECT "createdAt", "id", "language", "reviewNote", "reviewText", "reviewedAt", "reviewedBy", "submittedBy" FROM "CodeSubmission";
DROP TABLE "CodeSubmission";
ALTER TABLE "new_CodeSubmission" RENAME TO "CodeSubmission";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
