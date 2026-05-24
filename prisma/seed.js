import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const defaultUser = await prisma.user.upsert({
    where: { email: "admin@admin.com" },
    update: {},
    create: {
      email: "admin@admin.com",
      username: "admin",
      password: await bcrypt.hash("Banpuindo@2024!!", 10),
      is_active: true,
      is_ldap: false,
      id_role: null,
    },
  });

  console.log("Default user created:", defaultUser);

  const adminRole = await prisma.role.upsert({
    where: { name: "Super Administrator" },
    update: {},
    create: {
      name: "Super Administrator",
    },
  });

  const monitoringMenu = await prisma.menu.upsert({
    where: { title: "Monitoring" },
    update: {},
    create: {
      title: "Monitoring",
      url: "#",
      icon: "LayoutDashboard",
      menu_index: 1,
      parent: true,
    },
  });

  const dashboardItem = await prisma.menu.upsert({
    where: { title: "Dashboard" },
    update: {},
    create: {
      title: "Dashboard",
      url: "sd/dashboard",
      menu_index: 1,
      parent: false,
    },
  });

  const liveViewItem = await prisma.menu.upsert({
    where: { title: "Live View" },
    update: {},
    create: {
      title: "Live View",
      url: "sd/live-view",
      menu_index: 1,
      parent: false,
    },
  });

  const stationMenu = await prisma.menu.upsert({
    where: { title: "Stations" },
    update: {},
    create: {
      title: "Stations",
      url: "#",
      icon: "Satellite",
      menu_index: 2,
      parent: true,
    },
  });

  const speedDetectorItem = await prisma.menu.upsert({
    where: { title: "Speed Detector" },
    update: {},
    create: {
      title: "Speed Detector",
      url: "sd/speed-detector",
      menu_index: 2,
      parent: false,
    },
  });

  const reportMenu = await prisma.menu.upsert({
    where: { title: "Report" },
    update: {},
    create: {
      title: "Report",
      url: "#",
      icon: "Siren",
      menu_index: 3,
      parent: true,
    },
  });

  const violationsItem = await prisma.menu.upsert({
    where: { title: "Violations" },
    update: {},
    create: {
      title: "Violations",
      url: "sd/violations",
      menu_index: 3,
      parent: false,
    },
  });

  const settingsMenu = await prisma.menu.upsert({
    where: { title: "Settings" },
    update: {},
    create: {
      title: "Settings",
      url: "#",
      icon: "Settings2",
      menu_index: 4,
      parent: true,
    },
  });

  const userManagementItem = await prisma.menu.upsert({
    where: { title: "User management" },
    update: {},
    create: {
      title: "User management",
      url: "sd/user-management",
      menu_index: 4,
      parent: false,
    },
  });

  const roleManagementItem = await prisma.menu.upsert({
    where: { title: "Role management" },
    update: {},
    create: {
      title: "Role management",
      url: "sd/role-management",
      menu_index: 4,
      parent: false,
    },
  });

  const menuItem = await prisma.menu.upsert({
    where: { title: "Menu" },
    update: {},
    create: {
      title: "Menu",
      url: "sd/menu",
      menu_index: 4,
      parent: false,
    },
  });

  console.log("Menu items created or updated.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
