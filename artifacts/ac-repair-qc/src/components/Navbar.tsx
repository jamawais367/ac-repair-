"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Snowflake, Phone, Menu, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PHONE_NUMBER = "(903) 555-0100";
const PHONE_LINK = "tel:+19035550100";

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <div className="bg-accent text-accent-foreground py-2 px-4 text-center font-medium text-sm sm:text-base flex items-center justify-center gap-2 z-50 relative">
        <Zap className="h-4 w-4 animate-pulse" />
        <span>24/7 EMERGENCY DISPATCH AVAILABLE NOW IN QUEEN CITY, TX</span>
      </div>

      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 border-b border-border shadow-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg text-primary-foreground">
              <Snowflake className="h-6 w-6" />
            </div>
            <div>
              <div className="font-heading font-bold text-xl leading-tight text-primary">Queen City AC</div>
              <div className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Emergency Repair</div>
            </div>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            {links.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  pathname === link.href ? "text-primary font-bold" : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex flex-col items-end mr-2">
              <span className="text-xs font-bold text-muted-foreground uppercase">Call 24/7</span>
              <a href={PHONE_LINK} className="font-heading font-bold text-xl text-primary hover:text-accent transition-colors">
                {PHONE_NUMBER}
              </a>
            </div>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-lg shadow-accent/20" asChild>
              <a href={PHONE_LINK} className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                <span>Call Now</span>
              </a>
            </Button>
          </div>

          <button className="md:hidden p-2 text-foreground" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden border-t border-border bg-white py-4 px-4 space-y-4 shadow-lg absolute w-full left-0 z-50">
            {links.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "block py-2 text-base font-medium",
                  pathname === link.href ? "text-primary font-bold" : "text-foreground"
                )}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-border flex flex-col gap-4">
              <a href={PHONE_LINK} className="flex items-center justify-center gap-2 font-heading font-bold text-xl text-primary">
                <Phone className="h-5 w-5" />
                {PHONE_NUMBER}
              </a>
              <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold" asChild>
                <a href={PHONE_LINK}>Call Now for Emergency</a>
              </Button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}