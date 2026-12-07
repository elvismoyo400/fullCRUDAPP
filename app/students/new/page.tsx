import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AddStudentForm from "@/components/AddStudentForm";

export default function NewStudentPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <Link
          href="/students"
          className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
        >
          <ArrowLeft className="h-4 w-4" /> Back to students
        </Link>
        <h1 className="text-2xl font-bold sm:text-3xl">Add New Student</h1>
      </header>
      <AddStudentForm />
    </div>
  );
}
