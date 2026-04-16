"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function Navbar() {
	const pathname = usePathname();
	return (
    <nav className="sticky top-0 mb-2 max-w-7xl w-full mx-auto">
      <header>
        <div className="flex gap-2 bg-slate-400 rounded-sm py-1 px-2">
          <Link
            className={`w-24 text-center p-1 hover:outline-1 rounded-md ${pathname.includes("/forgiveness") ? "bg-slate-600 font-bold tracking-tighter" : ""}`}
            href={"/forgiveness"}
          >
            Forgiveness
          </Link>
          <Link
            className={`w-24 text-center p-1 hover:outline-1 rounded-md ${pathname.includes("/reactions") ? "bg-slate-600 font-bold tracking-tighter" : ""}`}
            href={"/reactions"}
          >
            Reactions
          </Link>
          <Link
            className={`w-24 text-center p-1 hover:outline-1 rounded-md ${pathname.includes("/love") ? "bg-slate-600 font-bold tracking-tighter" : ""}`}
            href={"/love"}
          >
            Love
          </Link>
          <Link
            className={`w-24 text-center p-1 hover:outline-1 rounded-md ${pathname.includes("/intercessors") ? "bg-slate-600 font-bold tracking-tighter" : ""}`}
            href={"/intercessors"}
          >
            Intercessors
          </Link>
        </div>
      </header>
    </nav>
  );
}

export default Navbar