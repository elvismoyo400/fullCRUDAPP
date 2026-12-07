import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

export async function getDashboardStats() {
  await connection();
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  const [total, thisWeek, thisMonth, byClass, recent] = await Promise.all([
    prisma.student.count(),
    prisma.student.count({ where: { createdAt: { gte: weekAgo } } }),
    prisma.student.count({ where: { createdAt: { gte: monthStart } } }),
    prisma.student.groupBy({
      by: ["className"],
      _count: { _all: true },
      orderBy: { className: "asc" },
    }),
    prisma.student.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  return {
    total,
    thisWeek,
    thisMonth,
    classCount: byClass.length,
    byClass: byClass.map((c) => ({
      className: c.className,
      count: c._count._all,
    })),
    recent,
  };
}