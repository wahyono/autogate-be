import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const adminRole = await prisma.role.findUnique({
    where: { name: "Super Administrator" },
  });

  if (adminRole) {
    const updateuser = await prisma.user.update({
      where: { email: "admin@admin.com" },
      data: { id_role: adminRole.id, password: await bcrypt.hash("12345", 10) },
    });
    const menus = await prisma.menu.findMany({
      select: { id: true },
    });

    const rolePermissions = menus.map((menu) => ({
      id_role: adminRole.id,
      id_menu: menu.id,
      status: true,
    }));

    for (const rolePermission of rolePermissions) {
      const existingPermission = await prisma.rolePermission.findFirst({
        where: {
          id_role: rolePermission.id_role,
          id_menu: rolePermission.id_menu,
        },
      });

      if (!existingPermission) {
        await prisma.rolePermission.create({
          data: rolePermission,
        });
      }
    }

    console.log("Success");
  } else {
    console.log("Failed");
  }
}
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
