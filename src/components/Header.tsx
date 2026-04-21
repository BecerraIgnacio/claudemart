import Link from "next/link";
import CartBadge from "@/components/CartBadge";

export default function Header() {
  return (
    <header className="border-b border-gray-800 bg-gray-900" role="banner">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <Link
          href="/"
          className="text-base font-semibold text-gray-100 sm:text-lg"
          aria-label="Marketplace Explorer home"
        >
          Marketplace Explorer
        </Link>
        <nav className="flex items-center gap-4 sm:gap-6" aria-label="Main navigation">
          <Link
            href="/"
            className="text-sm font-medium text-gray-400 transition-colors hover:text-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            Home
          </Link>
          <CartBadge />
        </nav>
      </div>
    </header>
  );
}
