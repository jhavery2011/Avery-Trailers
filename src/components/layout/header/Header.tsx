// src/components/Header.tsx
"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import UnderlineHover from "@/components/ui/text/UnderlineHover";
import { NavLinkItem } from "@/lib/getMenu";
import Image from "next/image";

interface HeaderProps {
  navLinks: NavLinkItem[];
  mobileNavLinks: NavLinkItem[];
}

export function Header({ navLinks, mobileNavLinks }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileMenuId = "mobile-menu";

  const [windowWidth, setWindowWidth] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Keep the state updated so we know the width of the window
  useEffect(() => {
    setWindowWidth(window.innerWidth);

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleResize = () => setWindowWidth(window.innerWidth);
    mediaQuery.addEventListener("change", (e) =>
      setPrefersReducedMotion(e.matches)
    );
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      mediaQuery.removeEventListener("change", (e) =>
        setPrefersReducedMotion(e.matches)
      );
    };
  }, []);

  // Lock scrolling when the mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      // Save current scroll position
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.overflowY = "scroll";

      return () => {
        // Restore scroll position
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.left = "";
        document.body.style.right = "";
        document.body.style.overflowY = "";

        const html = document.documentElement;
        const prevScrollBehavior = html.style.scrollBehavior;
        html.style.scrollBehavior = "auto";
        window.scrollTo({ top: scrollY, left: 0, behavior: "auto" });
        html.style.scrollBehavior = prevScrollBehavior;
      };
    }
  }, [mobileOpen]);

  const canShrink = windowWidth >= 1024; // md breakpoint

  // Check scroll position to adjust menu if not scrolled to the top
  function useScrollPosition(threshold = 50) {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
      const onScroll = () => {
        setIsScrolled(window.scrollY > threshold);
      };
      window.addEventListener("scroll", onScroll);
      return () => window.removeEventListener("scroll", onScroll);
    }, [threshold]);

    return isScrolled;
  }

  const isScrolled = useScrollPosition(40);

  const headerHeightClass =
    !canShrink || prefersReducedMotion ? "h-20" : isScrolled ? "h-20" : "h-32";

  return (
    <header
      className={`fixed top-0 left-0 w-full 
        text-black dark:text-white transition-all duration-300 z-50 ${headerHeightClass}`}
    >
      {/* Header Background */}
      <div
        className={`w-full h-full absolute top-0 transition-all duration-300 ${
          !canShrink || prefersReducedMotion
            ? "bg-black/80 backdrop-blur-lg shadow-md" // always small / static background for mobile or reduced motion
            : isScrolled
            ? "bg-black/80 backdrop-blur-lg shadow-md" // shrink background when scrolled on desktop
            : "bg-black/70 backdrop-blur-sm shadow-sm" // default large header background
        }`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-end relative z-[55]">
        {/* Logo */}
        <Link href="/" className="absolute left-4 top-4">
          <Image
            src="/Avery-Logo.svg"
            alt="Avery Logo"
            width={headerHeightClass === "h-20" ? 108 : 192} // match w-27 / w-48
            height={headerHeightClass === "h-20" ? 108 : 192} // match h-27 / h-48
            className="transition-all duration-300 hover:brightness-85"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav
          className={`hidden h-full lg:flex gap-8 items-center font-heading transition-all duration-300 text-white ${
            headerHeightClass === "h-20" ? "text-lg" : "font-bold text-xl"
          }`}
        >
          {navLinks.map((link) => {
            if (!link.dropdown) {
              return (
                <Link key={link.name} href={link.href}>
                  <UnderlineHover>{link.name}</UnderlineHover>
                </Link>
              );
            }

            const isOpen = openDropdown === link.name;

            return (
              <div
                key={link.name}
                className="relative h-full"
                onMouseEnter={() => setOpenDropdown(link.name)}
                onMouseLeave={() => setOpenDropdown(null)}
                onFocus={() => setOpenDropdown(link.name)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    setOpenDropdown(null);
                  }
                }}
              >
                {/* Parent Link */}
                <Link
                  href={link.href}
                  className="h-full flex items-center cursor-pointer"
                  onClick={() => setOpenDropdown(null)}
                >
                  <UnderlineHover>{link.name}</UnderlineHover>
                </Link>

                {/* Dropdown Menu */}
                <div
                  className={`absolute left-0 top-full z-[45] text-lg font-normal w-48 
            rounded-b-md transition-all duration-200 ease-out origin-top
            ${
              isOpen
                ? "opacity-100 scale-y-100 translate-y-0 pointer-events-auto"
                : "opacity-0 scale-y-95 -translate-y-2 pointer-events-none"
            }
            ${
              isScrolled
                ? "bg-black/80 backdrop-blur-lg shadow-md"
                : "bg-black/70 backdrop-blur-sm shadow-sm"
            }`}
                >
                  <div className="flex flex-col py-2">
                    {link.dropdown.map((item, i) => (
                      <Link
                        key={i}
                        href={item.href}
                        className="px-4 py-2"
                        onClick={() => setOpenDropdown(null)}
                      >
                        <UnderlineHover>{item.name}</UnderlineHover>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          aria-controls={mobileMenuId}
        >
          {mobileOpen ? (
            ""
          ) : (
            <Menu className="text-accent-heavy-yellow transition-colors duration-200" />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay & Drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-60 ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-150
      ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0"}`}
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer */}
        <div
          id={mobileMenuId}
          className={`absolute top-0 right-0 h-full max-h-screen w-64 p-6 bg-white/98 rounded-l-lg shadow-lg 
      z-70 transform transition-transform duration-150 ease-in-out overflow-y-auto
      ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}
          onClick={(e) => e.stopPropagation()}
          aria-label="Mobile navigation menu"
        >
          {/* Close Button */}
          <button
            className="absolute top-7 right-4 cursor-pointer hover:text-light-blue text-main-blue-dark transition-colors"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Nav Links */}
          <nav className="mt-12 flex flex-col gap-6 text-right">
            {mobileNavLinks.map((link) => (
              <div key={link.name} className="flex flex-col gap-2">
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-bold tracking-wide hover:text-main-blue"
                >
                  {link.name}
                </Link>

                {link.dropdown && (
                  <div className="ml-4 flex flex-col gap-1 border-r-2 border-main-blue pr-4">
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="text-base text-gray-700 hover:text-main-blue"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
