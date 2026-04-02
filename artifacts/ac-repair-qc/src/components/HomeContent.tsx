"use client";

import React from "react";
import {
  Phone, Clock, ShieldCheck, ThermometerSun, Wrench, Snowflake,
  Fan, MapPin, Zap, CheckCircle2, Star, Users, Award, Headphones
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FadeIn } from "@/components/FadeIn";
import { ServiceForm } from "@/components/ServiceForm";

const PHONE_NUMBER = "(903) 555-0100";
const PHONE_LINK = "tel:+19035550100";

export function HomeContent() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ── 1. HERO SECTION ── */}
      <section id="home" className="relative pt-24 pb-32 lg:pt-36 lg:pb-48 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-bg.png"
            alt="HVAC technician repairing AC unit"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-white font-semibold text-sm mb-6 backdrop-blur-sm">
                <Clock className="h-4 w-4 text-accent" />
                <span>Fast Response Time (1-2 Hours)</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 drop-shadow-lg">
                Emergency AC Repair in Queen City, TX{" "}
                <span className="text-accent block mt-2">– 24/7 Fast Service</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-lg sm:text-xl text-white/90 mb-10 leading-relaxed max-w-2xl font-medium drop-shadow-md">
                When your air conditioner suddenly stops working in the middle of a hot Texas day, you need fast and reliable help. Our emergency AC repair services in Queen City are available 24/7 to restore your comfort quickly and efficiently.
              </p>
            </FadeIn>

            <FadeIn delay={0.3} className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-16 px-8 text-lg bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-xl shadow-accent/25 w-full sm:w-auto" asChild>
                <a href={PHONE_LINK} className="flex items-center justify-center gap-3">
                  <Phone className="h-6 w-6" />
                  {PHONE_NUMBER}
                </a>
              </Button>
              <Button size="lg" variant="outline" className="h-16 px-8 text-lg bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-sm font-semibold w-full sm:w-auto" onClick={scrollToContact}>
                Request Service Online
              </Button>
            </FadeIn>

            <FadeIn delay={0.4} className="mt-8 flex items-center gap-6 text-white/80 text-sm font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-accent" />
                <span>Licensed &amp; Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-accent" />
                <span>All Brands</span>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── 2. ABOUT US ── */}
      <section id="about" className="py-20 bg-white relative z-20 -mt-10 rounded-t-3xl border-t border-border shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-14 items-center max-w-6xl mx-auto">

            {/* Image side */}
            <FadeIn delay={0.1} className="order-2 lg:order-1">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="/ac-technician.jpg"
                    alt="AC repair technician working on air conditioning unit"
                    className="w-full h-[480px] object-cover object-top"
                  />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-5 -left-5 bg-accent text-accent-foreground rounded-2xl px-6 py-4 shadow-xl">
                  <div className="text-3xl font-heading font-extrabold leading-none">10+</div>
                  <div className="text-sm font-semibold mt-1">Years of Experience</div>
                </div>
                {/* Second badge */}
                <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground rounded-xl px-4 py-3 shadow-lg text-center">
                  <div className="text-2xl font-heading font-extrabold leading-none">500+</div>
                  <div className="text-xs font-semibold mt-1">Happy Customers</div>
                </div>
              </div>
            </FadeIn>

            {/* Text side */}
            <FadeIn className="order-1 lg:order-2">
              <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-2">Who We Are</h2>
              <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">
                Queen City's Trusted AC Repair Specialists
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                We are a locally owned HVAC company serving Queen City, TX and the surrounding region. Our team of certified technicians understands how brutal East Texas summers can be — and we know a broken AC is never just an inconvenience, it's an emergency.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Founded on the principles of speed, honesty, and quality workmanship, we've helped hundreds of families and businesses get their comfort restored — day or night. When you call us, you'll speak to a real person who dispatches a technician right away.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Locally owned & community trusted",
                  "Fully licensed, bonded, and insured",
                  "Transparent pricing — no hidden fees",
                  "Service all major brands & models",
                  "Available nights, weekends & holidays",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border mb-8">
                {[
                  { icon: Users, value: "500+", label: "Customers Served" },
                  { icon: Award, value: "10+ Yrs", label: "Experience" },
                  { icon: Headphones, value: "24/7", label: "Availability" },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <stat.icon className="h-6 w-6 text-accent mx-auto mb-2" />
                    <div className="text-2xl font-heading font-bold text-primary">{stat.value}</div>
                    <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
              <Button className="bg-primary hover:bg-primary/90 font-bold" size="lg" asChild>
                <a href={PHONE_LINK} className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Call Us Now — {PHONE_NUMBER}
                </a>
              </Button>
            </FadeIn>

          </div>
        </div>
      </section>

      {/* ── 3. WHY CHOOSE US ── */}
      <section id="why-us" className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-2">Dependable Experts</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold mb-4">Why Choose Us for Your Emergency?</h3>
            <p className="text-primary-foreground/75 text-lg">
              When you're dealing with an AC emergency, you need a team you can trust to show up fast, diagnose accurately, and fix it right the first time.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Clock, title: "Same-Day Response", desc: "We dispatch within 60 minutes of your call — day, night, weekends, or holidays." },
              { icon: ShieldCheck, title: "Licensed & Insured", desc: "Every technician is certified, background-checked, and fully insured for your peace of mind." },
              { icon: ThermometerSun, title: "All Brands Serviced", desc: "We repair and maintain every major AC brand — Carrier, Trane, Lennox, Rheem, and more." },
              { icon: Zap, title: "Upfront Pricing", desc: "No surprise charges. You'll know the cost before any work begins, guaranteed." },
              { icon: Wrench, title: "Expert Technicians", desc: "Years of hands-on HVAC experience means your repair is done right the first time." },
              { icon: Headphones, title: "24/7 Availability", desc: "Our phones are always answered. Real help, real fast — any hour, any day." },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="bg-white/10 hover:bg-white/15 transition-colors border border-white/10 rounded-2xl p-7 h-full">
                  <div className="h-12 w-12 rounded-xl bg-accent/20 flex items-center justify-center mb-5">
                    <item.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h4 className="text-lg font-heading font-bold mb-3">{item.title}</h4>
                  <p className="text-primary-foreground/70 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. OUR SERVICES ── */}
      <section id="services" className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-2">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">Emergency AC Services We Offer</h3>
            <div className="w-20 h-1.5 bg-accent mx-auto rounded-full" />
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Clock, title: "24/7 Emergency AC Repair", desc: "Round-the-clock rapid response when your system fails completely." },
              { icon: ThermometerSun, title: "AC Not Cooling Fix", desc: "System running but blowing warm air? We'll diagnose and fix it fast." },
              { icon: Wrench, title: "Thermostat Issues", desc: "Calibration, repair, or replacement of malfunctioning thermostats." },
              { icon: Snowflake, title: "Refrigerant Leak Repair", desc: "Safe detection and repair of leaks, plus proper recharging." },
              { icon: Fan, title: "Compressor Repair", desc: "Expert diagnosis and replacement of failing compressors." },
              { icon: Zap, title: "Complete System Diagnostics", desc: "Thorough inspection to identify hidden issues before they worsen." },
            ].map((service, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-md hover:border-primary/20 transition-all group h-full">
                  <div className="h-14 w-14 rounded-xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                    <service.icon className="h-7 w-7 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="text-xl font-heading font-bold text-foreground mb-3">{service.title}</h4>
                  <p className="text-muted-foreground">{service.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── IMAGE SHOWCASE ── */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center mb-10">
            <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-2">Our Work</h2>
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-primary">AC Systems We Service &amp; Repair</h3>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <FadeIn delay={0.05}>
              <div className="rounded-2xl overflow-hidden shadow-md group">
                <img
                  src="/ac-unit-outdoor.jpg"
                  alt="Outdoor AC compressor unit repair and maintenance"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="bg-secondary/60 px-5 py-3 flex items-center gap-2">
                  <Snowflake className="h-5 w-5 text-accent shrink-0" />
                  <span className="font-semibold text-foreground">Outdoor Compressor Units</span>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="rounded-2xl overflow-hidden shadow-md group">
                <img
                  src="/ac-unit-indoor.jpg"
                  alt="Indoor mini-split AC unit installation and repair"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="bg-secondary/60 px-5 py-3 flex items-center gap-2">
                  <Fan className="h-5 w-5 text-accent shrink-0" />
                  <span className="font-semibold text-foreground">Indoor Mini-Split &amp; Wall Units</span>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── 5. TESTIMONIALS ── */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-2">What Our Customers Say</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">Real Reviews from Queen City Residents</h3>
            <div className="w-20 h-1.5 bg-accent mx-auto rounded-full" />
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Maria T.",
                location: "Queen City, TX",
                review: "My AC went out at 10 PM on the hottest night of the year. They had a technician at my door within 90 minutes. Fixed the problem same night — I couldn't believe it. Absolutely outstanding service!",
                stars: 5,
              },
              {
                name: "James R.",
                location: "Atlanta, TX",
                review: "Called them on a Sunday morning when my compressor died. Honest diagnosis, fair pricing, and the repair was done in under two hours. This is the only AC company I'll ever call again.",
                stars: 5,
              },
              {
                name: "Sandra & Mike H.",
                location: "Texarkana, TX",
                review: "Professional, punctual, and knowledgeable. They explained everything clearly and didn't try to upsell us on things we didn't need. Our AC has been running perfectly ever since. Highly recommend!",
                stars: 5,
              },
            ].map((t, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-secondary/40 border border-border/50 rounded-2xl p-8 flex flex-col h-full">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.stars }).map((_, s) => (
                      <Star key={s} className="h-5 w-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-foreground leading-relaxed flex-1 mb-6 italic">"{t.review}"</p>
                  <div className="border-t border-border pt-4">
                    <div className="font-heading font-bold text-primary">{t.name}</div>
                    <div className="text-sm text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {t.location}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. CALL TO ACTION + FORM ── */}
      <section id="contact" className="py-20 relative overflow-hidden">
        {/* Background photo */}
        <div className="absolute inset-0 z-0">
          <img
            src="/contact-bg.jpg"
            alt="Customer service representative on phone call"
            className="w-full h-full object-cover object-center"
          />
          {/* Dark navy overlay for readability */}
          <div className="absolute inset-0 bg-primary/88" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-14 items-start max-w-6xl mx-auto">

            {/* CTA copy */}
            <FadeIn className="text-primary-foreground">
              <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-2">Get Help Now</h2>
              <h3 className="text-3xl md:text-5xl font-heading font-bold mb-6 leading-tight">
                Don't let the heat take over your home.
              </h3>
              <p className="text-xl text-primary-foreground/80 mb-10 leading-relaxed">
                Call now for emergency AC repair in Queen City and get your system fixed today. Our technicians are standing by around the clock.
              </p>
              <Button size="lg" className="h-20 px-10 text-2xl bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-2xl shadow-black/20 mb-10" asChild>
                <a href={PHONE_LINK} className="flex items-center justify-center gap-4">
                  <Phone className="h-8 w-8 animate-bounce" />
                  {PHONE_NUMBER}
                </a>
              </Button>

              <div className="space-y-4 pt-6 border-t border-white/20">
                {[
                  "Available 24/7 — including weekends & holidays",
                  "Same-day service in Queen City and nearby areas",
                  "Upfront pricing, no surprise fees",
                ].map((point, i) => (
                  <div key={i} className="flex items-center gap-3 text-primary-foreground/85 font-medium">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
                    {point}
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* Service Request Form */}
            <FadeIn delay={0.15}>
              <div id="service-form" className="bg-white rounded-2xl shadow-2xl p-8 sm:p-10">
                <div className="mb-6">
                  <h4 className="text-2xl font-heading font-bold text-primary mb-1">Request Emergency Service</h4>
                  <p className="text-muted-foreground text-sm">Fill out the form and a technician will contact you shortly.</p>
                </div>
                <ServiceForm />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section id="faq" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">Frequently Asked Questions</h2>
            <div className="w-20 h-1.5 bg-accent mx-auto rounded-full" />
          </FadeIn>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {[
                {
                  q: "How fast can you arrive?",
                  a: "We usually respond within 1–2 hours for emergency calls in Queen City. We dispatch the nearest available technician immediately to minimize your wait time in the heat.",
                },
                {
                  q: "Do you offer 24/7 service?",
                  a: "Yes, we are available 24 hours a day, 7 days a week. AC emergencies don't stick to business hours, and neither do we.",
                },
                {
                  q: "What if my AC stops at night?",
                  a: "No problem — our technicians are available anytime for emergency repairs. Whether it's 2 PM or 2 AM, give us a call and we'll get your system running again.",
                },
                {
                  q: "What brands do you service?",
                  a: "We work on all major brands including Carrier, Trane, Lennox, Rheem, Goodman, York, and more. No matter what system you have, we can fix it.",
                },
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <AccordionItem value={`item-${i}`} className="bg-white border border-border rounded-lg px-6">
                    <AccordionTrigger className="text-lg font-heading font-semibold py-6 hover:no-underline hover:text-primary text-left">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base pb-6 leading-relaxed">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                </FadeIn>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* ── AREAS WE SERVE ── */}
      <section className="py-16 bg-white border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <FadeIn>
            <MapPin className="h-8 w-8 text-accent mx-auto mb-4" />
            <h3 className="text-2xl font-heading font-bold text-primary mb-6">Areas We Serve</h3>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-muted-foreground font-medium text-lg">
              <span className="hover:text-primary cursor-default transition-colors">Atlanta, TX</span>
              <span className="text-border">|</span>
              <span className="hover:text-primary cursor-default transition-colors">Texarkana, TX</span>
              <span className="text-border">|</span>
              <span className="hover:text-primary cursor-default transition-colors">Linden, TX</span>
              <span className="text-border">|</span>
              <span className="hover:text-primary cursor-default transition-colors">Nearby areas around Queen City</span>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
