"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { services } from "@/lib/site-data";
import { WHATSAPP_LINK, WhatsAppIcon } from "@/lib/clinic";
import BrandLogo from "@/components/BrandLogo";
const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Treatments" },
  { href: "/patient-stories", label: "Patient Stories" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-slate-100/80 bg-white/90 py-2 shadow-sm backdrop-blur-xl" : "bg-white/75 py-3 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label="Dr. Manu Gautam home">
          <BrandLogo compact className="transition-transform group-hover:scale-105" />
          
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => {
            const treatmentLink = link.href === "/services";
            return (
              <div key={link.href} className="relative" onMouseEnter={() => treatmentLink && setServicesOpen(true)} onMouseLeave={() => treatmentLink && setServicesOpen(false)}>
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive(link.href) ? "bg-primary/8 text-primary" : "text-slate-600 hover:bg-primary/5 hover:text-primary"
                  }`}
                >
                  {link.label}
                  {treatmentLink && (
                    <svg className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </Link>
                {treatmentLink && (
                  <div className={`absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3 transition-all duration-200 ${servicesOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}>
                    <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-2xl shadow-slate-900/10">
                      <div className="mb-2 flex items-center justify-between px-2 py-1">
                        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Specialised care</p>
                        <Link href="/services" className="text-xs font-semibold text-primary hover:underline">View all treatments</Link>
                      </div>
                      <div className="grid grid-cols-2 gap-1">
                        {services.map((service) => (
                          <Link key={service.slug} href={`/services/${service.slug}`} className="group/item rounded-xl p-3 transition-colors hover:bg-primary/5">
                            <p className="text-sm font-semibold text-slate-800 transition-colors group-hover/item:text-primary">{service.shortTitle}</p>
                            <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">{service.eyebrow}</p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#25D366]/25 text-[#1ebe5d] transition-colors hover:bg-[#25D366]/10 md:flex"
            aria-label="Chat on WhatsApp"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>
          <a href="tel:+919769761602" className="hidden h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-primary transition-colors hover:border-primary/30 hover:bg-primary/5 md:flex" aria-label="Call clinic">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25A2.25 2.25 0 0021.75 19.5v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102A1.125 1.125 0 005.872 2.25H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
          </a>
          <Link href="/contact" className="hidden rounded-full bg-gradient-to-r from-primary to-primary-light px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-xl sm:inline-flex">
            Book appointment
          </Link>
          <button onClick={() => setIsOpen((open) => !open)} className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition-colors hover:bg-slate-100 lg:hidden" aria-expanded={isOpen} aria-label="Toggle navigation menu">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      <div className={`overflow-hidden transition-[max-height] duration-300 lg:hidden ${isOpen ? "max-h-[80vh]" : "max-h-0"}`}>
        <nav className="mx-4 mt-3 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-slate-100 bg-white p-3 shadow-xl sm:mx-6" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <div key={link.href}>
              <div className="flex items-center">
                <Link href={link.href} className={`flex-1 rounded-xl px-4 py-3 text-sm font-semibold ${isActive(link.href) ? "bg-primary/8 text-primary" : "text-slate-700"}`}>{link.label}</Link>
                {link.href === "/services" && (
                  <button onClick={() => setServicesOpen((open) => !open)} className="p-3 text-slate-500" aria-label="Toggle treatments submenu" aria-expanded={servicesOpen}>
                    <svg className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                  </button>
                )}
              </div>
              {link.href === "/services" && servicesOpen && (
                <div className="mb-2 ml-4 border-l border-slate-200 pl-3">
                  {services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`} className="block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-primary/5 hover:text-primary">{service.shortTitle}</Link>)}
                </div>
              )}
            </div>
          ))}
          <Link href="/contact" className="mt-2 block rounded-xl bg-gradient-to-r from-primary to-primary-light px-4 py-3 text-center text-sm font-semibold text-white sm:hidden">Book appointment</Link>
        </nav>
      </div>
    </header>
  );
}
