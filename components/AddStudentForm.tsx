"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus, User, Mail, GraduationCap } from "lucide-react";
import { createStudent } from "@/app/actions";

export default function AddStudentForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setError(null);
    setSuccess(null);

    startTransition(async () => {
      const result = await createStudent(formData);
      if (result.ok) {
        formRef.current?.reset();
        setSuccess("Student added successfully. Redirecting to students...");
        window.setTimeout(() => router.push("/students"), 800);
      } else {
        setError(result.error);
      }
    });
  }

  const inputClass =
    "w-full rounded-lg border-2 border-slate-300 bg-white py-2 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-600 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200";

  return (
    <section className="rounded-xl border border-slate-300 bg-white p-4 shadow-sm sm:p-6">
      <form ref={formRef} onSubmit={handleSubmit}>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="relative">
            <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-700" />
            <input name="name" required placeholder="Full Name" className={inputClass} />
          </div>
          <div className="relative">
            <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-700" />
            <input name="email" type="email" required placeholder="Email Address" className={inputClass} />
          </div>
          <div className="relative">
            <GraduationCap className="absolute left-3 top-2.5 h-4 w-4 text-slate-700" />
            <select name="className" required defaultValue="" className={inputClass}>
              <option value="" disabled>Select Class</option>
              <option value="Software Development">1. Software Development</option>
              <option value="Product Design">2. Product Design</option>
              <option value="Digital Marketing">3. Digital Marketing</option>
            </select>
          </div>
        </div>

        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
        {success && <p className="mt-3 text-sm font-semibold text-green-700">{success}</p>}

        <button
          type="submit"
          disabled={pending || Boolean(success)}
          className="mt-4 flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          <Plus className="h-4 w-4" />
          {pending ? "Adding..." : "Add Student"}
        </button>
      </form>
    </section>
  );
}