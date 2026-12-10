"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteStudent, updateStudent } from "@/app/actions";

type StudentActionsProps = {
  student: {
    id: number;
    name: string;
    email: string;
    className: string;
    dateAdded: string;
  };
};

const classOptions = [
  "Software Development",
  "Product Design",
  "Digital Marketing",
];

export default function StudentActions({ student }: StudentActionsProps) {
  const router = useRouter();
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
        router.refresh();
      } else {
        setError(result.error);
      }
    });
  }

  function handleDelete() {
    if (!window.confirm(`Delete ${student.name}?`)) return;
    startTransition(async () => {
      const result = await deleteStudent(student.id);
      if (result.ok) {
        router.push("/students");
      } else {
        setError(result.error);
      }
    });
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200";

  return (
    <section className="rounded-xl bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white sm:h-16 sm:w-16">
          {student.name.charAt(0).toUpperCase()}
        </div>
        {editing ? (
          <form onSubmit={handleUpdate} className="w-full space-y-3">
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
            <p className="text-sm text-slate-700">Date added: {student.dateAdded}</p>
            {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={pending}
                className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {pending ? "Saving..." : "Save"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(false);
                  setError(null);
                }}
                className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="min-w-0 flex-1">
            <h2 className="break-words text-xl font-bold sm:text-2xl">{student.name}</h2>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-semibold text-slate-700">Email</dt>
                <dd className="break-all">{student.email}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-slate-700">Class</dt>
                <dd>{student.className}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-slate-700">Date added</dt>
                <dd>{student.dateAdded}</dd>
              </div>
            </dl>
            {error && <p className="mt-3 text-sm font-semibold text-red-700">{error}</p>}
            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Edit
              </button>
              <button
                type="button"
                disabled={pending}
                onClick={handleDelete}
                className="cursor-pointer rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {pending ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
