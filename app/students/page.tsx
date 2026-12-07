import Link from "next/link";
import { Plus } from "lucide-react";
import { getClasses, getStudentCount, getStudents } from "@/app/actions";
import ClassFilter from "@/components/ClassFilter";
import SearchBox from "@/components/SearchBox";
import StudentRow from "@/components/StudentRow";

type StudentsPageProps = {
  searchParams: Promise<{ q?: string; class?: string }>;
};

export default async function StudentsPage({ searchParams }: StudentsPageProps) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const className = params.class?.trim() ?? "";
  const [students, classes, total] = await Promise.all([
    getStudents({ q, className }),
    getClasses(),
    getStudentCount(),
  ]);
  const hasFilters = Boolean(q || className);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Students</h1>
          <p className="font-medium text-slate-700">View, search and manage all students</p>
        </div>
        <Link
          href="/students/new"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 sm:w-auto"
        >
          <Plus className="h-4 w-4" /> Add Student
        </Link>
      </header>

      <section className="rounded-xl bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <SearchBox key={q} initial={q} className={className} />
          <ClassFilter classes={classes} selected={className} q={q} />
          {hasFilters && (
            <Link href="/students" className="text-sm font-semibold text-blue-700 hover:text-blue-900">
              Clear filters
            </Link>
          )}
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-slate-100 text-slate-900">
              <tr>
                <th className="px-4 py-3 font-semibold">#</th>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Class</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center">
                    {total === 0 && !hasFilters ? (
                      <div className="space-y-3">
                        <p className="font-medium text-slate-800">
                          No students yet. Add one to get started.
                        </p>
                        <Link
                          href="/students/new"
                          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                        >
                          <Plus className="h-4 w-4" /> Add Student
                        </Link>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <p className="font-medium text-slate-800">No students match your filters.</p>
                        <Link href="/students" className="font-semibold text-blue-700 hover:text-blue-900">
                          Clear filters
                        </Link>
                      </div>
                    )}
                  </td>
                </tr>
              ) : (
                students.map((student, index) => (
                  <StudentRow key={student.id} index={index} student={student} />
                ))
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs font-semibold text-slate-700">
          Showing {students.length} of {total} students
          {className ? ` in ${className}` : ""}
          {q ? ` matching "${q}"` : ""}.
        </p>
      </section>
    </div>
  );
}
