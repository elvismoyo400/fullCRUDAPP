import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getStudentById } from "@/app/actions";
import StudentActions from "@/components/StudentActions";

type StudentPageProps = {
  params: Promise<{ id: string }>;
};

export default async function StudentPage({ params }: StudentPageProps) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  const studentId = Number(id);
  if (!Number.isSafeInteger(studentId) || studentId < 1) notFound();

  const student = await getStudentById(studentId);
  if (!student) notFound();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        href="/students"
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
      >
        <ArrowLeft className="h-4 w-4" /> Back to students
      </Link>
      <StudentActions
        student={{
          id: student.id,
          name: student.name,
          email: student.email,
          className: student.className,
          dateAdded: student.createdAt.toLocaleDateString("en-GB"),
        }}
      />
    </div>
  );
}
