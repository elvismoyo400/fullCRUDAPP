"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { deleteStudent, updateStudent } from "@/app/actions";

type StudentRowProps = {
  index: number;
  student: {
    id: number;
    name: string;
    email: string;
    className: string;
  };
};

const classOptions = [
  "Software Development",
  "Product Design",
  "Digital Marketing",
];

export default function StudentRow({ index, student }: StudentRowProps) {
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function handleUpdate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      const result = await updateStudent(student.id, formData);
      if (result.ok) {
        setEditing(false);
        setError(null);
      } else {
        setError(result.error);
      }
    });
  }

  function handleDelete() {
    if (!window.confirm(`Delete ${student.name}?`)) return;
    startTransition(async () => {
      const result = await deleteStudent(student.id);
      if (!result.ok) setError(result.error);
    });
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200";

  return (
    <>
      {editing ? (
        <tr className="border-t border-slate-200">
          <td className="px-4 py-3 font-semibold">{index + 1}</td>
          <td colSpan={4} className="px-4 py-3">
            <form onSubmit={handleUpdate} className="grid gap-2 md:grid-cols-4">
              <input
                name="name"
                defaultValue={student.name}
                required
                aria-label="Student name"
                className={inputClass}
              />
              <input
                name="email"
                type="email"
                defaultValue={student.email}
                required
                aria-label="Student email"
                className={inputClass}
              />
              <select
                name="className"
                defaultValue={student.className}
                required
                aria-label="Student class"
                className={inputClass}
              >
                {classOptions.map((className) => (
                  <option key={className} value={className}>
                    {className}
                  </option>
                ))}
              </select>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={pending}
                  className="rounded bg-blue-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-800 disabled:opacity-60"
                >
                  {pending ? "Saving..." : "Save"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(false);
                    setError(null);
                  }}
                  className="rounded border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-100"
                >
                  Cancel
                </button>
              </div>
              {error && <p className="text-sm font-semibold text-red-700 md:col-span-4">{error}</p>}
            </form>
          </td>
        </tr>
      ) : (
        <tr className="border-t border-slate-200 hover:bg-blue-50">
          <td className="px-4 py-3 font-semibold">{index + 1}</td>
          <td className="px-4 py-3 font-semibold">
            <Link href={`/students/${student.id}`} className="text-blue-700 hover:text-blue-900">
              {student.name}
            </Link>
          </td>
          <td className="px-4 py-3">{student.email}</td>
          <td className="px-4 py-3">{student.className}</td>
          <td className="px-4 py-3">
            <div className="flex flex-wrap gap-2">
              <Link
                href={`/students/${student.id}`}
                className="rounded bg-slate-200 px-3 py-1.5 text-xs font-bold text-slate-900 hover:bg-slate-300"
              >
                View
              </Link>
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="rounded bg-blue-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-800"
              >
                Edit
              </button>
              <button
                type="button"
                disabled={pending}
                onClick={handleDelete}
                className="rounded bg-red-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-800 disabled:opacity-60"
              >
                Delete
              </button>
            </div>
          </td>
        </tr>
      )}
      {!editing && error && (
        <tr>
          <td colSpan={5} className="px-4 pb-3 text-sm font-semibold text-red-700">
            {error}
          </td>
        </tr>
      )}
    </>
  );
}
