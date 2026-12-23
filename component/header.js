"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown } from "lucide-react";
import { SoftwareMegaPanel, SoftwareMobileList } from "./SoftwareMenu";
import Logo from "@/public/logo/logo.png"

// Main navigation. "Products" points at /brands (the brands-by-category
// landing page). "Software" opens a mega-menu (component/SoftwareMenu.js)
// styled after cloudcss.in: the six CloudCSS products, plus Munshi and Attenza.
// Calculator and Blog live in the footer to keep the top bar short.
const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/brands", label: "Products" },
  { href: "/services", label: "Services" },
  {
    href: "https://cctv-rentals.championsecuritysystem.com/",
    label: "Rentals",
    external: true,
  },
  { href: "/projects", label: "Projects" },
  { href: "/certificates", label: "Certificates" },
  { label: "Software", href: "/software", mega: true },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [softwareOpen, setSoftwareOpen] = useState(false);
  const [mobileSoftwareOpen, setMobileSoftwareOpen] = useState(false);

  const closeTimer = useRef(null);
  const openSoftware = () => {
    clearTimeout(closeTimer.current);
    setSoftwareOpen(true);
  };
  // Small delay so the pointer can travel from the link down to the panel.
  const closeSoftwareSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setSoftwareOpen(false), 160);
  };
  const closeSoftware = () => {
    clearTimeout(closeTimer.current);
    setSoftwareOpen(false);
  };

  useEffect(() => {
    if (!softwareOpen) return;
    const onKey = (e) => e.key === "Escape" && closeSoftware();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [softwareOpen]);

  // Close on route change.
  useEffect(() => {
    closeSoftware();
  }, [pathname]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMobile = () => {
    setMenuOpen(false);
    setMobileSoftwareOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between gap-4 px-4 md:px-0">
        <div className="flex shrink-0 items-center gap-2">
          <Link href="/" className="flex items-center gap-2 md:pl-7">
            <Image
              src={Logo}
              alt="Champion Security System Logo"
              width={40}
              height={40}
              className="rounded"
            />
            <span className="font-bold text-base lg:text-xl">
              Champion Security System
            </span>
          </Link>
        </div>

        {/* Desktop Nav — nine links plus the long brand name need room, so the
            full bar shows from xl (1280). Below that the hamburger carries it,
            which avoids a horizontal scroll on tablets / small laptops. */}
        <nav className="hidden flex-1 items-center justify-center gap-4 xl:flex xl:gap-6">
          {NAV_LINKS.map((link) =>
            link.mega ? (
              <div
                key={link.label}
                onMouseEnter={openSoftware}
                onMouseLeave={closeSoftwareSoon}
                onFocus={openSoftware}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) closeSoftwareSoon();
                }}
              >
                <Link
                  href={link.href}
                  aria-expanded={softwareOpen}
                  aria-haspopup="true"
                  className={`flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-1 text-sm font-medium transition-colors hover:text-primary xl:text-base ${
                    softwareOpen ? "bg-[#f2f5ff] text-[#3d5fe6]" : ""
                  }`}
                >
                  {link.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      softwareOpen ? "rotate-180" : ""
                    }`}
                  />
                </Link>
                {softwareOpen && (
                  <div className="absolute inset-x-0 top-full z-50 pt-2">
                    <div className="container mx-auto px-4">
                      <SoftwareMegaPanel onNavigate={closeSoftware} />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="whitespace-nowrap text-sm font-medium transition-colors hover:text-primary xl:text-base"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Hamburger for mobile */}
        <button
          onClick={toggleMenu}
          className="xl:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8 focus:outline-none"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-full bg-current transition-transform duration-300 ease-in-out ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-full bg-current transition-opacity duration-300 ease-in-out ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-0.5 w-full bg-current transition-transform duration-300 ease-in-out ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <nav
        className={`xl:hidden bg-background border-t border-gray-700 transition-max-height duration-300 ease-in-out ${
          menuOpen ? "max-h-[calc(100vh-4rem)] overflow-y-auto" : "max-h-0 overflow-hidden"
        }`}
      >
        <ul className="flex flex-col gap-4 p-4">
          {NAV_LINKS.map((link) =>
            link.mega ? (
              <li key={link.label}>
                <button
                  type="button"
                  onClick={() => setMobileSoftwareOpen((v) => !v)}
                  className="flex w-full items-center justify-between text-md font-medium transition-colors hover:text-primary"
                >
                  {link.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileSoftwareOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileSoftwareOpen && (
                  <SoftwareMobileList onNavigate={closeMobile} />
                )}
              </li>
            ) : (
              <li key={link.href}>
                <Link
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="block text-md font-medium transition-colors hover:text-primary"
                  onClick={closeMobile}
                >
                  {link.label}
                </Link>
              </li>
            )
          )}
        </ul>
      </nav>

      {/* Dim the page behind the open Software panel, like cloudcss.in.
          Portalled to <body> because the header's backdrop-blur would
          otherwise trap a fixed element inside the header. */}
      {softwareOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            aria-hidden="true"
            onMouseEnter={closeSoftwareSoon}
            onClick={closeSoftware}
            className="mega-fade fixed inset-0 z-40 hidden bg-[#0e1a55]/25 xl:block"
          />,
          document.body
        )}
    </header>
  );
}
