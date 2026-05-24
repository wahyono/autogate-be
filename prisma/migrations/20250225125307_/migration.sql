-- AlterTable
ALTER TABLE "station" ADD COLUMN     "lastSeen" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "log_connectivity" (
    "id" TEXT NOT NULL,
    "stationId" TEXT NOT NULL,
    "status" BOOLEAN NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "log_connectivity_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "log_connectivity" ADD CONSTRAINT "log_connectivity_stationId_fkey" FOREIGN KEY ("stationId") REFERENCES "station"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
