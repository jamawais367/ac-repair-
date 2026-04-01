"use client";
import React from "react";
import Link from "next/link";
import { Snowflake, Phone, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="bg-white/10 p-2 rounded-lg">
                <Snowflake className="h-6 w-6 text-accent" />
              </div>
              <span className="font-heading font-bold text-2xl">Queen City AC</span>
            </Link>
            <p className="text-primary-foreground/80 leading-relaxed mb-6">
              Fast, reliable, and affordable emergency AC repair services in Queen City, TX and surrounding areas. Available 24/7.
            </p>
          </div>
          
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-primary-foreground/80 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/services" className="text-primary-foreground/80 hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/about" className="text-primary-foreground/80 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/blog" className="text-primary-foreground/80 hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="text-primary-foreground/80 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-3">
              <li className="text-primary-foreground/80">Emergency AC Repair</li>
              <li className="text-primary-foreground/80">System Diagnostics</li>
              <li className="text-primary-foreground/80">Freon Leak Repair</li>
              <li className="text-primary-foreground/80">Thermostat Replacement</li>
              <li className="text-primary-foreground/80">Preventative Maintenance</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <a href="tel:+19035550100" className="text-primary-foreground/80 hover:text-white transition-colors">(903) 555-0100</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-primary-foreground/80">Queen City, TX 75572<br/>Serving Cass & Bowie Counties</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-primary-foreground/80">24/7 Emergency Service<br/>Open 365 days a year</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Queen City AC Repair. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}