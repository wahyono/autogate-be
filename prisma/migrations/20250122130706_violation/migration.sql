-- CreateTable
CREATE TABLE "violation" (
    "id" TEXT NOT NULL,
    "id_station" TEXT NOT NULL,
    "id_cctv" TEXT NOT NULL,
    "max_speed" INTEGER NOT NULL,
    "speed" INTEGER NOT NULL,
    "image" TEXT NOT NULL,
    "time" TIMESTAMP(3) NOT NULL,
    "is_sync" BOOLEAN NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "violation_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "violation" ADD CONSTRAINT "violation_id_station_fkey" FOREIGN KEY ("id_station") REFERENCES "station"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "violation" ADD CONSTRAINT "violation_id_cctv_fkey" FOREIGN KEY ("id_cctv") REFERENCES "cctv"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
