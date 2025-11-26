/*
  Warnings:

  - A unique constraint covering the columns `[tokenHashSha]` on the table `UserSession` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `tokenHashSha` to the `UserSession` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "UserSession" ADD COLUMN     "tokenHashSha" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "UserSession_tokenHashSha_key" ON "UserSession"("tokenHashSha");
