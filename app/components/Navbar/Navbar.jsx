"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/newsletters", label: "Newsletters" },
  { href: "/calendar", label: "Calendar" },
  { href: "/rules", label: "Rules" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname().replace(/(.)\/$/, "$1"); // ignore trailing slash

  return (
    <nav
      aria-label="Main"
      className="p-2 fixed top-0 left-0 z-100 bg-[#E5D8C5] w-full"
    >
      <ul
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          listStyle: "none",
        }}
      >
        {links.map(({ href, label }) => (
          <li key={href} className="border-2 border-gray-600 rounded-md p-2">
            <Link
              href={href}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
