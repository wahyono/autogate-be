import prisma from "../db/index.mjs";
import { Prisma } from "@prisma/client";
import {
  startOfDay,
  endOfDay,
  startOfMonth,
  endOfMonth,
  subDays,
} from "date-fns";

// ── 1. Daily violation summary (chart) ────────────────────
// Sebelum: fetch semua → group di JS
// Sesudah: GROUP BY langsung di SQL
export async function getDailyViolationSummary() {
  const result = await prisma.$queryRaw`
    SELECT
      DATE(v.time)                                          AS date,
      COUNT(DISTINCT v.id_station || '-' || v.time::text)  AS "Traffic",
      COUNT(DISTINCT CASE WHEN v.vlx_type = 'Over Speed'
            THEN v.id_station || '-' || v.time::text
            END)                                           AS "Over Speed"
    FROM violation v
    GROUP BY DATE(v.time)
    ORDER BY DATE(v.time) ASC
  `;

  return result.map((row) => ({
    date: row.date.toISOString().split("T")[0],
    "Over Speed": Number(row["Over Speed"]),
    Traffic: Number(row["Traffic"]),
  }));
}

// ── 2. Over speed per station — hari ini ──────────────────
// Sebelum: groupBy + query station terpisah
// Sesudah: JOIN langsung, satu query
export async function getOverSpeedViolationsToday() {
  const todayStart = startOfDay(new Date());
  const todayEnd = endOfDay(new Date());

  const result = await prisma.$queryRaw`
    SELECT
      s.name                                                      AS "station name",
      COUNT(DISTINCT v.id_station || '-' || v.time::text)::int   AS total
    FROM violation v
    JOIN station s ON v.id_station = s.id
    WHERE v.vlx_type != ''
      AND v.time >= ${todayStart}
      AND v.time <= ${todayEnd}
    GROUP BY s.name
    ORDER BY total DESC
  `;

  return result.map((r) => ({
    "station name": r["station name"],
    total: Number(r.total),
  }));
}

// ── 3. Over speed per station — bulan ini ─────────────────
// Sebelum: fetch semua → group di JS
// Sesudah: GROUP BY di SQL + JOIN station
export async function getOverSpeedViolationsMonthly() {
  const monthStart = startOfMonth(new Date());
  const monthEnd = endOfMonth(new Date());

  const result = await prisma.$queryRaw`
    SELECT
      s.name                                                      AS "station name",
      COUNT(DISTINCT v.id_station || '-' || v.time::text)::int   AS total
    FROM violation v
    JOIN station s ON v.id_station = s.id
    WHERE v.vlx_type = 'Over Speed'
      AND v.time >= ${monthStart}
      AND v.time <= ${monthEnd}
    GROUP BY s.name
    ORDER BY total DESC
  `;

  return result.map((r) => ({
    "station name": r["station name"],
    total: Number(r.total),
  }));
}

// ── 4. Station speeds ─────────────────────────────────────
// Sebelum: loop per station → N+1 query
// Sesudah: satu query aggregasi
export async function getStationSpeeds() {
  const result = await prisma.$queryRaw`
    SELECT
      s.name                      AS station,
      COALESCE(MIN(v.speed), 0)   AS lowest,
      COALESCE(ROUND(AVG(v.speed)::numeric, 1), 0) AS average,
      COALESCE(MAX(v.speed), 0)   AS highest
    FROM station s
    LEFT JOIN violation v ON v.id_station = s.id
    GROUP BY s.id, s.name, s.index
    ORDER BY s.index ASC NULLS LAST
  `;

  return result.map((r) => ({
    station: r.station,
    lowest: Number(r.lowest),
    average: Number(r.average),
    highest: Number(r.highest),
  }));
}

// ── 5. Daily comparison today vs yesterday ────────────────
// Sebelum: loop per station → 2 query per station = N*2 query
// Sesudah: satu query dengan FILTER per hari
export async function getDailyViolationComparison() {
  const today = startOfDay(new Date());
  const yesterday = startOfDay(subDays(new Date(), 1));

  const result = await prisma.$queryRaw`
    SELECT
      s.name                                                    AS name,
      s.index                                                   AS idx,

      -- Hari ini: unique events (id_station + time)
      COUNT(DISTINCT CASE
        WHEN v.vlx_type = 'Over Speed' AND v.time >= ${today}
        THEN v.id_station || '-' || v.time::text
      END)::int                                                 AS today_count,

      -- Kemarin: unique events
      COUNT(DISTINCT CASE
        WHEN v.vlx_type = 'Over Speed'
          AND v.time >= ${yesterday} AND v.time < ${today}
        THEN v.id_station || '-' || v.time::text
      END)::int                                                 AS yesterday_count

    FROM station s
    LEFT JOIN violation v ON v.id_station = s.id
    GROUP BY s.id, s.name, s.index
    ORDER BY s.index ASC NULLS LAST
  `;

  return result.map((r) => {
    const todayCount = Number(r.today_count);
    const yesterdayCount = Number(r.yesterday_count);

    let change = 0;
    let up = false;

    if (yesterdayCount > 0) {
      change = ((todayCount - yesterdayCount) / yesterdayCount) * 100;
      up = todayCount > yesterdayCount;
    } else if (todayCount > 0) {
      change = 100;
      up = true;
    }

    return {
      name: r.name,
      value: todayCount,
      change: change.toFixed(1) + "%",
      up,
    };
  });
}

// ── 6. Latest violation ───────────────────────────────────
// Sudah cukup optimal, hanya tambah limit eksplisit
export async function latestViolation() {
  const violations = await prisma.violation.findMany({
    take: 10,
    orderBy: { time: "desc" },
    include: {
      station: { select: { name: true } },
    },
  });

  return violations.map(({ station, ...v }) => ({
    ...v,
    name: station?.name || "N/A",
  }));
}
