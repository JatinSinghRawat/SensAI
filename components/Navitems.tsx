"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Companions", href: "/companions" },
  { label: "My Journey", href: "/my-journey" },
];

const Navitems = () => {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-6">
      {navItems.map(({ label, href }) => {
        const isActive = pathname === href;

        return (
          <Link
            key={label}
            href={href}
            className={cn(
              "relative text-sm font-medium transition-all duration-300",
              "hover:text-primary",
              isActive ? "text-primary" : "text-muted-foreground"
            )}
          >
            {label}

            {/* Active underline animation */}
            <span
              className={cn(
                "absolute left-0 -bottom-1 h-[2px] w-0 bg-primary transition-all duration-300",
                isActive && "w-full"
              )}
            />
          </Link>
        );
      })}
    </nav>
  );
};

export default Navitems;