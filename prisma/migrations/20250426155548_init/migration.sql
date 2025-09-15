-- CreateTable
CREATE TABLE "PoolDiscovered" (
    "id" SERIAL NOT NULL,
    "mintAddress" TEXT NOT NULL,
    "poolAddress" TEXT,
    "basePoolTokenAccount" TEXT,
    "quotePoolTokenAccount" TEXT,
    "baseToken" TEXT,
    "quoteToken" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiredAt" TIMESTAMP(3),
    "handled" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "PoolDiscovered_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PoolDiscovered_mintAddress_key" ON "PoolDiscovered"("mintAddress");

-- CreateIndex
CREATE UNIQUE INDEX "PoolDiscovered_poolAddress_key" ON "PoolDiscovered"("poolAddress");

-- CreateIndex
CREATE UNIQUE INDEX "PoolDiscovered_basePoolTokenAccount_key" ON "PoolDiscovered"("basePoolTokenAccount");

-- CreateIndex
CREATE UNIQUE INDEX "PoolDiscovered_quotePoolTokenAccount_key" ON "PoolDiscovered"("quotePoolTokenAccount");
