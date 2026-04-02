"use client";

import React from "react";
import { Phone, Clock, ThermometerSun, Wrench, Snowflake, Fan, Zap, ArrowRight, Home, Building2, ShieldCheck, Wind, Droplets, Cpu, Thermometer, Settings2, Volume2, Filter, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/FadeIn";
import Link from "next/link";

const PHONE_NUMBER = "(903) 555-0100";
const PHONE_LINK = "tel:+19035550100";

export function ServicesContent() {
  return (
    <>
      <section className="pt-24 pb-16 text-primary-foreground relative overflow-hidden">
        {/* Background photo — technician repairing AC unit */}
        <div className="absolute inset-0 z-0">
          <img
            src="/services-bg.png"
            alt="HVAC technician repairing an air conditioning unit"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold mb-6">Our AC Repair Services</h1>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              Professional, reliable, and fast HVAC services in Queen City, TX. From emergency repairs to preventative maintenance, we've got you covered.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: ThermometerSun, title: "AC Not Cooling Repair", desc: "Is your system running but blowing warm air? We diagnose the root cause — dirty coils, refrigerant leaks, or failing compressors — and get your AC cooling again fast." },
              { icon: Wrench, title: "AC Installation Service", desc: "Need a brand-new system? We professionally install all major AC brands with proper sizing, duct connections, and electrical hookups for maximum efficiency from day one." },
              { icon: ShieldCheck, title: "AC Maintenance Service", desc: "Prevent costly breakdowns with regular tune-ups. Our maintenance service includes coil cleaning, electrical checks, refrigerant level inspection, and a full system performance report." },
              { icon: Clock, title: "Emergency AC Repair (24/7)", desc: "AC failures don't follow business hours. We're on call 24 hours a day, 7 days a week, including weekends and holidays, to restore your comfort as quickly as possible." },
              { icon: Snowflake, title: "Gas / Refrigerant Refill", desc: "Low refrigerant means poor cooling and higher energy bills. We safely locate leaks, fix them, and recharge your system with the precise amount of refrigerant it needs." },
              { icon: Settings2, title: "Compressor Repair & Replacement", desc: "The compressor is the heart of your AC. If it's overheating, making clicking sounds, or not starting, we'll repair or replace it promptly to bring your system back to life." },
              { icon: Zap, title: "Electrical Wiring Repair", desc: "Faulty wiring is a common cause of AC failure and a serious safety risk. Our certified technicians inspect, repair, and replace damaged wiring and electrical connections safely." },
              { icon: Fan, title: "AC Fan / Motor Repair", desc: "A damaged fan or motor means poor airflow and overheating. We repair or replace indoor blower fans and outdoor condenser fan motors to restore proper system operation." },
              { icon: Wind, title: "Airflow Problem Fix", desc: "Weak or uneven airflow affects your comfort and your AC's efficiency. We inspect ducts, blowers, and filters to find the blockage or mechanical issue and resolve it completely." },
              { icon: Sparkles, title: "AC Coil Cleaning", desc: "Dirty evaporator and condenser coils reduce cooling efficiency and can cause ice buildup. We deep-clean both coils so your system runs at peak performance all season long." },
              { icon: Filter, title: "Filter Cleaning Service", desc: "Clogged filters restrict airflow and put strain on your entire system. We clean or replace your air filters and advise on the right replacement schedule for your home." },
              { icon: Droplets, title: "Water Leakage Repair", desc: "Water dripping from your AC unit is a sign of a blocked drain line, frozen coil, or condensate pump failure. We quickly find the source and fix the leak before it causes damage." },
              { icon: Thermometer, title: "Thermostat Repair / Replacement", desc: "A faulty thermostat can cause your AC to run constantly or not at all. We repair, recalibrate, or upgrade your thermostat — including smart thermostat installation." },
              { icon: Volume2, title: "Strange Noise Fixing", desc: "Banging, squealing, or rattling from your AC unit signals a mechanical problem. We identify the exact cause — loose parts, worn bearings, or debris — and fix it on the spot." },
              { icon: Cpu, title: "PCB / Circuit Board Repair", desc: "A faulty PCB can shut down your entire AC system. Our technicians diagnose and repair or replace printed circuit boards to restore full electronic control of your unit." },
            ].map((service, i) => (
              <FadeIn key={i} delay={(i % 3) * 0.1}>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-border h-full flex flex-col">
                  <div className="h-16 w-16 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                    <service.icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed flex-grow">{service.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">Complete HVAC Solutions</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Beyond emergency repairs, we offer comprehensive services to keep your residential or commercial space comfortable year-round.
              </p>
              
              <div className="space-y-8">
                <div className="flex gap-5">
                  <div className="mt-1 bg-primary/10 p-3 rounded-lg shrink-0">
                    <Home className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Residential Services</h4>
                    <p className="text-muted-foreground">Keep your family comfortable with our home AC repair, installation, and maintenance services. We treat your home with respect and leave it cleaner than we found it.</p>
                  </div>
                </div>
                
                <div className="flex gap-5">
                  <div className="mt-1 bg-primary/10 p-3 rounded-lg shrink-0">
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Commercial Services</h4>
                    <p className="text-muted-foreground">Minimize downtime for your business with our prompt commercial HVAC services. We understand that a broken AC affects your customers and employees.</p>
                  </div>
                </div>
                
                <div className="flex gap-5">
                  <div className="mt-1 bg-primary/10 p-3 rounded-lg shrink-0">
                    <ShieldCheck className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Preventative Maintenance</h4>
                    <p className="text-muted-foreground">Stop breakdowns before they happen. Our maintenance plans include regular tune-ups, priority scheduling, and discounts on repairs.</p>
                  </div>
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="bg-secondary/50 p-10 rounded-3xl border border-border text-center">
                <h3 className="text-2xl font-heading font-bold mb-4">Need a new system?</h3>
                <p className="text-muted-foreground mb-8">
                  Sometimes repairing an old, inefficient system isn't the best financial choice. We provide honest assessments and offer professional AC installation and replacement services when a repair is no longer cost-effective.
                </p>
                <Button variant="outline" size="lg" className="w-full bg-white font-bold" asChild>
                  <Link href="/contact">Get a Replacement Estimate</Link>
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-16 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Ready to schedule a service?</h2>
            <p className="text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
              Whether it's an emergency or routine maintenance, we're here to help.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="h-14 px-8 text-lg bg-accent hover:bg-accent/90 text-accent-foreground font-bold" asChild>
                <a href={PHONE_LINK} className="flex items-center gap-3">
                  <Phone className="h-5 w-5" />
                  Call {PHONE_NUMBER}
                </a>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg bg-white/10 hover:bg-white/20 text-white border-white/30" asChild>
                <Link href="/contact" className="flex items-center gap-2">
                  Request Service Online <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}