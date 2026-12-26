"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import Button from "./Button";

const links = [
  ["/", "Home"],
  ["/products", "Products"],
  ["/about", "About"],
  ["/help", "Help"],
  ["/rendering", "Rendering"],
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-700 dark:bg-slate-900/95">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-white">I</span>
          Inventory.
        </Link>
        <div className="md:hidden">
          <Button variant="secondary" ariaLabel="Toggle navigation menu" ariaExpanded={open} onClick={() => setOpen((value) => !value)}>Menu</Button>
        </div>
        <div className={`${open ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-1 border-b bg-white p-4 shadow md:static md:flex md:w-auto md:flex-row md:border-0 md:bg-transparent md:p-0 md:shadow-none dark:bg-slate-900`}>
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`rounded-md px-3 py-2 text-sm font-medium transition ${pathname === href || (href !== "/" && pathname.startsWith(href)) ? "text-brand underline underline-offset-8" : "text-slate-600 hover:text-brand dark:text-slate-300"}`}
            >
              {label}
            </Link>
          ))}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

