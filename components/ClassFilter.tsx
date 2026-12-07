"use client";

import { useRouter } from "next/navigation";

type ClassFilterProps = {
  classes: string[];
  selected: string;
  q: string;
};

export default function ClassFilter({ classes, selected, q }: ClassFilterProps) {
  const router = useRouter();

  function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (event.target.value) params.set("class", event.target.value);
    const query = params.toString();
    router.replace(query ? `/students?${query}` : "/students");
  }

  return (
    <select
      value={selected}
      onChange={handleChange}
      aria-label="Filter by class"
      className="w-full rounded-lg border-2 border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 sm:w-56"
    >
      <option value="">All classes</option>
      {classes.map((className) => (
        <option key={className} value={className}>
          {className}
        </option>
      ))}
    </select>
  );
}
