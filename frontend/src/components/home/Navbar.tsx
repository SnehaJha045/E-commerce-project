import Link from "next/link";
import {
  Search,
  UserRound,
  ShoppingBag,
  ChevronDown,
} from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-[#050D18] text-white border-b-4 border-sky-500">
      <div className="max-w-7xl mx-auto px-6 py-4">

        <div className="flex items-center justify-between gap-6">

          {/* Logo */}
          <Link href="/" className="text-2xl font-extrabold">
            SGT 365
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-6 text-sm">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>

            <Link href="/products" className="flex items-center gap-1">
              Products
              <ChevronDown size={14} />
            </Link>

            <Link href="/blogs">Blogs</Link>
          </div>

          {/* Search and Icons */}
          <div className="flex items-center gap-4">

            <div className="hidden lg:flex items-center bg-[#28313B] rounded-md px-3 py-2">
              <Search size={16} />
              <input
                type="text"
                placeholder="Search your product..."
                className="bg-transparent outline-none text-xs px-2 w-28"
              />
            </div>

            <Link href="/login">
              <UserRound size={20} />
            </Link>

            <Link href="/cart">
              <ShoppingBag size={20} />
            </Link>

          </div>
        </div>
      </div>
    </nav>
  );
}
