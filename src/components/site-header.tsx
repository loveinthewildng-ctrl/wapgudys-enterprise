"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "/about" },
  { label: "Our Businesses", href: "/businesses" },
  { label: "Digital Services", href: "/digital-services" },
  { label: "Learning Hub", href: "/learning-hub" },
  { label: "Wholesale", href: "/wholesale" },
  { label: "Products", href: "/products" },
  { label: "Shop", href: "/shop" },
  { label: "Partners", href: "/partners" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner shell">
        <Link href="/" className="brand" aria-label="Wapgudys Enterprise home" onClick={closeMenu}>
          <Image src="/assets/wapgudys-logo.svg" alt="Wapgudys Enterprise" width={230} height={55} priority sizes="(max-width: 760px) 174px, 205px" />
        </Link>
        <nav id="primary-navigation" className={open ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={closeMenu}>{link.label}</Link>)}
          <Link className="mobile-account-link" href="/login" onClick={closeMenu}>Sign in</Link>
          <Link className="mobile-account-link mobile-account-primary" href="/register" onClick={closeMenu}>Create an account <ArrowUpRight size={15} /></Link>
          <Link className="mobile-contact" href="/contact" onClick={closeMenu}>Start a conversation <ArrowUpRight size={15} /></Link>
        </nav>
        <div className="header-actions">
          <Link className="header-login" href="/login">Sign in</Link>
          <Link className="header-contact" href="/register">Create account <ArrowUpRight size={15} /></Link>
          <Link className="header-talk" href="/contact">Let’s talk</Link>
        </div>
        <button className="menu-toggle" type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-controls="primary-navigation" aria-expanded={open} onClick={() => setOpen((current) => !current)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}
