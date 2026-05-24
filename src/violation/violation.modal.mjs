import prisma from "../db/index.mjs";

export async function createViolation(data) {
  return await prisma.violation.create({ data });
}

export async function findAllViolation() {
  const violations = await prisma.violation.findMany({
    where: {
      vlx_type: "Over Speed",
      image: { not: "no-image" },
    },
    orderBy: {
      time: "desc",
    },
    include: {
      station: {
        select: {
          name: true,
          color: true,
        },
      },
    },
  });

  const groupedViolations = violations.reduce((acc, violation) => {
    const key = `${violation.id_station}-${violation.time.toISOString()}`;
    if (!acc[key]) {
      acc[key] = {
        ...violation,
        name: violation.station?.name || "N/A",
        color: violation.station?.color || "red",
        images: violation.image ? [violation.image] : [],
      };
    } else {
      if (violation.image && acc[key].images.length < 8) {
        // Batasi gambar maksimal 8
        acc[key].images.push(violation.image);
      }
    }
    return acc;
  }, {});

  const result = Object.values(groupedViolations).map((violation) => ({
    ...violation,
    image:
      violation.images.length > 0 ? violation.images.join(",") : "no-image",
    station: undefined,
  }));

  return result;
}

// ============================================================
// FUNGSI BARU — server-side pagination + filtering (PostgreSQL)
// ============================================================
export async function findAllViolationPaginated({
  page = 1,
  limit = 10,
  search = "",
  dateFrom,
  dateTo,
  stations = [],
} = {}) {
  const skip = (parseInt(page) - 1) * parseInt(limit);
  const take = parseInt(limit);

  // Build dynamic WHERE conditions
  const conditions = [
    Prisma.sql`v.vlx_type = 'Over Speed'`,
    Prisma.sql`v.image != 'no-image'`,
  ];

  if (dateFrom && dateTo) {
    conditions.push(
      Prisma.sql`v.time >= ${new Date(
        dateFrom
      )}::timestamp AND v.time <= ${new Date(dateTo)}::timestamp`
    );
  }

  if (Array.isArray(stations) && stations.length > 0) {
    conditions.push(Prisma.sql`s.name = ANY(${stations}::text[])`);
  }

  if (search && search.trim() !== "") {
    conditions.push(Prisma.sql`s.name ILIKE ${`%${search.trim()}%`}`);
  }

  const whereClause = Prisma.sql`WHERE ${Prisma.join(conditions, " AND ")}`;

  // Query data — GROUP BY di DB, STRING_AGG untuk gabungkan max 8 gambar (PostgreSQL)
  const violations = await prisma.$queryRaw`
    SELECT
      MIN(v.id)                                           AS id,
      v.id_station,
      v.time,
      s.name,
      s.color,
      ARRAY_TO_STRING(
        (ARRAY_AGG(v.image ORDER BY v.id))[1:8],
        ','
      )                                                   AS image
    FROM violation v
    LEFT JOIN station s ON v.id_station = s.id
    ${whereClause}
    GROUP BY v.id_station, v.time, s.name, s.color
    ORDER BY v.time DESC
    LIMIT ${take} OFFSET ${skip}
  `;

  // Query total grouped rows untuk pagination
  const countResult = await prisma.$queryRaw`
    SELECT COUNT(*) AS total FROM (
      SELECT 1
      FROM violation v
      LEFT JOIN station s ON v.id_station = s.id
      ${whereClause}
      GROUP BY v.id_station, v.time
    ) AS grouped
  `;

  const total = Number(countResult[0].total);

  return {
    data: violations,
    total,
    page: parseInt(page),
    limit: take,
    totalPages: Math.ceil(total / take),
  };
}
