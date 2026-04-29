"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/coming-soon", label: "About" },
  { href: "/coming-soon", label: "Treatments", hasDropdown: true },
  { href: "/coming-soon", label: "Stories" },
  { href: "/coming-soon", label: "Blog" },
  { href: "/coming-soon", label: "FAQs" },
];

const treatmentLinks = [
  { href: "/coming-soon", label: "Kidney Disease" },
  { href: "/coming-soon", label: "Cancer Care" },
  { href: "/coming-soon", label: "Diabetes" },
  { href: "/coming-soon", label: "Joint & Spine" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="fixed top-6 left-0 w-full z-50 flex justify-center">

      {/* MAIN NAV CONTAINER */}
      <div
        className="
          relative
          w-[92%] max-w-[1100px]
          h-[80px]
          flex items-center justify-between px-8

          rounded-2xl
          bg-white
          border border-gray-200
          shadow-[0_20px_60px_rgba(0,0,0,0.08)]
        "
      >

        {/* LOGO */}
        <Link
          href="/"
          className="text-[18px] font-semibold text-[#0a1628] tracking-tight"
        >
          Dr. Joshi’s
        </Link>

        {/* NAV LINKS */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) =>
            link.hasDropdown ? (
              <div key={link.href} className="relative" ref={ref}>
                <button
                  onClick={() => setOpen(!open)}
                  className="
                    flex items-center gap-1
                    text-[15px]
                    font-medium
                    text-gray-600
                    hover:text-black
                    transition
                  "
                >
                  {link.label}
                  <ChevronDown size={15} />
                </button>

                {open && (
                  <div
                    className="
                      absolute top-full mt-3 w-56
                      bg-white
                      border border-gray-200
                      rounded-xl p-2
                      shadow-[0_20px_50px_rgba(0,0,0,0.1)]
                    "
                  >
                    {treatmentLinks.map((t) => (
                      <Link
                        key={t.href}
                        href={t.href}
                        className="
                          block px-4 py-2 text-sm
                          text-gray-600
                          hover:text-black
                          hover:bg-gray-50
                          rounded-md
                          transition
                        "
                      >
                        {t.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="
                  text-[15px]
                  font-medium
                  text-gray-600
                  hover:text-black
                  transition
                "
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className="
              px-6 py-2.5
              rounded-lg
              bg-[#8BC34A]
              text-white
              text-[14px]
              font-medium
              shadow-[0_8px_25px_rgba(139,195,74,0.35)]
              hover:scale-[1.04]
              transition
            "
          >
            Book Appointment
          </Link>
        </div>

      </div>
    </header>
  );
}