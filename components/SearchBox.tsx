"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function SearchBox({
  initial,
  className,
}: {
  initial: string;
  className: string;
}) {
  const router = useRouter();
  const [value, setValue] = useState(initial);

  useEffect(() => {
    if (value === initial) return;
    const timer = setTimeout(() => {
      const q = value.trim();
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (className) params.set("class", className);
      const query = params.toString();
      router.replace(query ? `/students?${query}` : "/students");
    }, 300);
    return () => clearTimeout(timer);
  }, [value, initial, className, router]);

  return (
    <div className="relative w-full sm:w-64">
      <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-700" />
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search students..."
        aria-label="Search students"
        className="w-full rounded-lg border-2 border-slate-300 bg-white py-2 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-600 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
      />
    </div>
  );
}