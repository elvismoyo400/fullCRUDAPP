import { Suspense } from "react";
import Link from "next/link";
import {
  BookOpen,
  CalendarDays,
  CalendarPlus,
  Plus,
  UserPlus,
  Users,
} from "lucide-react";
import { getDashboardStats } from "@/lib/stats";

export const dynamic = "force-dynamic";

async function DashboardContent() {
  const stats = await getDashboardStats();
  const maxCount = Math.max(1, ...stats.byClass.map((item) => item.count));
  const cards = [
    { label: "Total Students", value: stats.total, icon: Users, href: "/students" },
    { label: "Classes", value: stats.classCount, icon: BookOpen },
    { label: "Added This Week", value: stats.thisWeek, icon: CalendarPlus },
    { label: "Added This Month", value: stats.thisMonth, icon: CalendarDays },
  ];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ label, value, icon: Icon, href }) => {
          const content = (
            <>
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-3xl font-bold">{value}</span>
              <span className="text-sm font-medium text-slate-700">{label}</span>
            </>
          );
          return href ? (
            <Link
              key={label}
              href={href}
              className="flex flex-col rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              {content}
            </Link>
          ) : (
            <div key={label} className="flex flex-col rounded-xl bg-white p-5 shadow-sm">
              {content}
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold">Students per Class</h2>
          {stats.byClass.length === 0 ? (
            <p className="text-sm font-medium text-slate-700">No data yet.</p>
          ) : (
            <ul className="space-y-3">
              {stats.byClass.map((item) => (
                <li key={item.className}>
                  <Link
                    href={`/students?class=${encodeURIComponent(item.className)}`}
                    className="mb-1 flex justify-between rounded text-sm hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600"
                  >
                    <span className="font-medium">{item.className}</span>
                    <span className="font-semibold">{item.count}</span>
                  </Link>
                  <div className="h-2 rounded-full bg-slate-200">
                    <div
                      className="h-2 rounded-full bg-blue-600"
                      style={{ width: `${(item.count / maxCount) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold">Recently Added</h2>
          {stats.recent.length === 0 ? (
            <p className="text-sm font-medium text-slate-700">No students yet.</p>
          ) : (
            <ul className="divide-y divide-slate-200">
              {stats.recent.map((student) => (
                <li key={student.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <Link
                      href={`/students/${student.id}`}
                      className="break-words text-sm font-semibold text-blue-700 hover:text-blue-900"
                    >
                      {student.name}
                    </Link>
                    <p className="text-xs font-medium text-slate-700">{student.className}</p>
                  </div>
                  <time dateTime={student.createdAt.toISOString()} className="shrink-0 text-xs font-medium text-slate-700">
                    {student.createdAt.toLocaleDateString("en-GB")}
                  </time>
                </li>
              ))}
            </ul>
          )}
          <Link href="/students" className="mt-4 inline-block text-sm font-semibold text-blue-700 hover:text-blue-900">
            View all
          </Link>
        </section>
      </div>

      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-bold">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/students/new"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <UserPlus className="h-4 w-4" /> Add Student
          </Link>
          <Link
            href="/students"
            className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
          >
            <Users className="h-4 w-4" /> View All Students
          </Link>
          <Link
            href="/students"
            className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
          >
            <BookOpen className="h-4 w-4" /> Browse by Class
          </Link>
        </div>
      </section>
    </>
  );
}

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Dashboard</h1>
          <p className="font-medium text-slate-700">Overview of your school at a glance</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/students"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 sm:px-4"
          >
            View Students
          </Link>
          <Link
            href="/students/new"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700 sm:px-4"
          >
            <Plus className="h-4 w-4" /> Add Student
          </Link>
        </div>
      </header>
      <Suspense fallback={<p className="rounded-xl bg-white p-6 font-semibold text-slate-700">Loading dashboard...</p>}>
        <DashboardContent />
      </Suspense>
    </div>
  );
}
