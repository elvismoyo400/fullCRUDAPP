"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export type ActionResult = { ok: true } | { ok: false; error: string };

type StudentFilters = {
  q?: string;
  className?: string;
};

function readFields(formData: FormData) {
  return {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim().toLowerCase(),
    className: String(formData.get("className") ?? "")
      .trim()
      .replace(/\s+/g, " "),
  };
}

function validate(data: { name: string; email: string; className: string }) {
  if (!data.name || !data.email || !data.className) {
    return "All fields are required.";
  }
  if (!/^\S+@\S+\.\S+$/.test(data.email)) {
    return "Please enter a valid email address.";
  }
  const allowedClasses = [
    "Software Development",
    "Product Design",
    "Digital Marketing",
  ];
  if (!allowedClasses.includes(data.className)) {
    return "Please select a valid class.";
  }
  return null;
}

function prismaErrorCode(error: unknown) {
  if (typeof error === "object" && error !== null && "code" in error) {
    return String(error.code);
  }
  return null;
}

export async function getStudents(options: StudentFilters = {}) {
  const q = options.q?.trim();
  const className = options.className?.trim();

  return prisma.student.findMany({
    where: {
      ...(q
        ? {
            OR: [
              { name: { contains: q, mode: "insensitive" as const } },
              { email: { contains: q, mode: "insensitive" as const } },
              { className: { contains: q, mode: "insensitive" as const } },
            ],
          }
        : {}),
      ...(className
        ? { className: { equals: className, mode: "insensitive" as const } }
        : {}),
    },
    orderBy: { id: "asc" },
  });
}

export async function getStudentById(id: number) {
  return prisma.student.findUnique({ where: { id } });
}

export async function getClasses() {
  const classes = await prisma.student.findMany({
    distinct: ["className"],
    select: { className: true },
  });
  return classes
    .map(({ className }) => className)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
}

export async function getStudentCount() {
  return prisma.student.count();
}

export async function createStudent(formData: FormData): Promise<ActionResult> {
  const data = readFields(formData);
  const error = validate(data);
  if (error) return { ok: false, error };

  let studentId: number;
  try {
    const student = await prisma.student.create({ data });
    studentId = student.id;
  } catch (error: unknown) {
    if (prismaErrorCode(error) === "P2002") {
      return { ok: false, error: "A student with that email already exists." };
    }
    return { ok: false, error: "Could not add the student." };
  }

  revalidatePath("/");
  revalidatePath("/students");
  revalidatePath(`/students/${studentId}`);
  return { ok: true };
}

export async function updateStudent(
  id: number,
  formData: FormData
): Promise<ActionResult> {
  const data = readFields(formData);
  const error = validate(data);
  if (error) return { ok: false, error };

  try {
    await prisma.student.update({ where: { id }, data });
  } catch (error: unknown) {
    if (prismaErrorCode(error) === "P2002") {
      return { ok: false, error: "A student with that email already exists." };
    }
    return { ok: false, error: "Could not update the student." };
  }

  revalidatePath("/");
  revalidatePath("/students");
  revalidatePath(`/students/${id}`);
  return { ok: true };
}

export async function deleteStudent(id: number): Promise<ActionResult> {
  try {
    await prisma.student.delete({ where: { id } });
  } catch {
    return { ok: false, error: "Could not delete the student." };
  }

  revalidatePath("/");
  revalidatePath("/students");
  revalidatePath(`/students/${id}`);
  return { ok: true };
}