import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const DEMO_STREAM =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";

async function main() {
  const stations = await prisma.station.findMany({
    where: { is_active: true },
    take: 2,
    orderBy: { created_at: "asc" },
  });

  if (stations.length === 0) {
    await prisma.station.create({
      data: {
        station_code: "demo01",
        name: "Demo Speed Detector 01",
        address: "Jl. Contoh KM 85",
        max_speed: 60,
        color: "green",
        is_active: true,
        status: true,
        ip_cctv: "192.168.1.101",
        url_cctv: DEMO_STREAM,
        lastSeen: new Date(),
        version: "demo-1.0",
      },
    });
    console.log("Created demo station: Demo Speed Detector 01");
    return;
  }

  const updates = [
    {
      id: stations[0].id,
      data: {
        status: true,
        ip_cctv: "192.168.1.101",
        url_cctv: DEMO_STREAM,
        lastSeen: new Date(),
        version: "demo-1.0",
      },
    },
  ];

  if (stations[1]) {
    updates.push({
      id: stations[1].id,
      data: {
        status: true,
        ip_cctv: "192.168.1.102",
        url_cctv:
          "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        lastSeen: new Date(),
        version: "demo-1.0",
      },
    });
  }

  for (const update of updates) {
    await prisma.station.update({
      where: { id: update.id },
      data: update.data,
    });
  }

  console.log(`Updated ${updates.length} station(s) with demo CCTV streams.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
