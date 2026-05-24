import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Fungsi untuk mengecek konektivitas dan mencatat log
const checkConnectivity = async () => {
  try {
    const timeout = new Date(Date.now() - 90000);

    const offlineStations = await prisma.station.findMany({
      where: {
        lastSeen: { lt: timeout },
        status: true,
      },
    });

    
    for (const station of offlineStations) {
      await prisma.station.update({
        where: { id: station.id },
        data: { status: false },
      });

      await prisma.logConnectivity.create({
        data: {
          stationId: station.id,
          status: false,
        },
      });

      console.log(`Station ${station.name} marked as DOWN`);
    }

    
    const onlineStations = await prisma.station.findMany({
      where: {
        lastSeen: { gte: timeout },
        status: false, 
      },
    });

    
    for (const station of onlineStations) {
      await prisma.station.update({
        where: { id: station.id },
        data: { status: true },
      });

      await prisma.logConnectivity.create({
        data: {
          stationId: station.id,
          status: true,
        },
      });

      console.log(`Station ${station.name} is BACK ONLINE`);
    }
  } catch (error) {
    console.error("Error checking connectivity:", error);
  }
};

const startConnectivityCheck = () => {
  console.log("Connectivity checker started...");
  setInterval(checkConnectivity, 30000);
};

export default startConnectivityCheck;
