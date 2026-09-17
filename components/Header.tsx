"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, MessageCircle } from "lucide-react";
import { navLinks, siteConfig, buildWhatsappUrl } from "@/data/siteData";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-beige/40 bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 py-3 md:h-20">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Image
            src="/images/logo.png"
            alt="شعار مؤسسة النهضة لجلي وتلميع الرخام في الرياض"
            width={44}
            height={44}
            priority
            className="h-9 w-9 shrink-0 object-contain md:h-11 md:w-11"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-arabic text-lg font-bold text-charcoal md:text-xl">
              {siteConfig.nameAr}
            </span>
            <span className="font-latin text-[11px] tracking-wide text-stone">
              {siteConfig.nameEn}
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="التنقل الرئيسي">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-arabic text-sm text-charcoal/80 transition-colors hover:text-gold"
            >
              {link.labelAr}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 font-arabic text-sm text-ivory transition-colors duration-300 hover:bg-gold hover:text-charcoal"
          >
            <MessageCircle className="h-4 w-4" />
            تواصل عبر واتساب
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-md text-charcoal md:hidden"
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          className="border-t border-beige/40 bg-ivory px-4 pb-6 pt-2 md:hidden"
          aria-label="التنقل - الهاتف"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-3 font-arabic text-base text-charcoal hover:bg-beige/30"
                >
                  {link.labelAr}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 font-arabic text-sm text-charcoal"
          >
            <MessageCircle className="h-4 w-4" />
            تواصل عبر واتساب
          </a>
        </nav>
      )}
    </header>
  );
}
