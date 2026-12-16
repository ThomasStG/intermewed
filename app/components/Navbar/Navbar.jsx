"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/newsletters", label: "Newsletters" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname().replace(/(.)\/$/, "$1"); // ignore trailing slash

  return (
    <nav aria-label="Main">
      <ul
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          listStyle: "none",
        }}
      >
        {links.map(({ href, label }) => (
          <li key={href}>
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
