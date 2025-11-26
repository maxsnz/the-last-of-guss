-- CreateIndex
CREATE INDEX "UserRoundScore_roundId_score_idx" ON "UserRoundScore"("roundId", "score" DESC);
