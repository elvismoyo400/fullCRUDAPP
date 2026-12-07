import Link from "next/link";

export default function StudentNotFound() {
  return (
    <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 text-center shadow-sm">
      <h1 className="text-2xl font-bold">Student not found</h1>
      <p className="mt-2 text-slate-700">The student you are looking for does not exist.</p>
      <Link
        href="/students"
        className="mt-5 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Back to students
      </Link>
    </div>
  );
}
