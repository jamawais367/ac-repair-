"use client";

import React from "react";
import { FadeIn } from "@/components/FadeIn";
import { CheckCircle2, Award, Users, MapPin, HeartHandshake, Wrench } from "lucide-react";

export function AboutContent() {
  return (
    <>
      <section className="pt-24 pb-16 text-primary-foreground relative overflow-hidden">
        {/* Background photo — HVAC team */}
        <div className="absolute inset-0 z-0">
          <img
            src="/about-bg.png"
            alt="Queen City AC Repair professional team"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold mb-6">About Queen City AC Repair</h1>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              Your trusted, local experts for fast and reliable air conditioning services in Queen City, TX.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="aspect-square rounded-3xl overflow-hidden border border-border shadow-xl">
                <img
                  src="/about-bg.png"
                  alt="Queen City AC Repair team of professional technicians"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-2">Our Story</h2>
              <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">Dedicated to Your Comfort</h3>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Queen City AC Repair was founded with a simple mission: to provide the residents and businesses of Queen City, TX with honest, reliable, and high-quality HVAC services. We know firsthand how unbearable the Texas heat can be, which is why we've built our company around fast response times and dependable repairs.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                As a locally owned and operated business, we treat our customers like our neighbors—because they are. We don't believe in high-pressure sales tactics or unnecessary upsells. Instead, we focus on diagnosing the problem accurately and offering the most cost-effective solutions.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                  <span className="font-bold text-foreground">Fully Licensed & Insured</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                  <span className="font-bold text-foreground">Experienced Technicians</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                  <span className="font-bold text-foreground">Transparent Pricing</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                  <span className="font-bold text-foreground">24/7 Emergency Service</span>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary/50 border-y border-border">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">Our Core Values</h2>
            <div className="w-20 h-1.5 bg-accent mx-auto rounded-full"></div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            <FadeIn delay={0.1} className="bg-white p-8 rounded-2xl shadow-sm border border-border text-center">
              <Award className="h-12 w-12 text-accent mx-auto mb-6" />
              <h4 className="text-xl font-bold mb-4">Excellence</h4>
              <p className="text-muted-foreground">We take pride in our workmanship. We use high-quality parts and follow industry best practices to ensure every repair is done right.</p>
            </FadeIn>
            <FadeIn delay={0.2} className="bg-white p-8 rounded-2xl shadow-sm border border-border text-center">
              <HeartHandshake className="h-12 w-12 text-accent mx-auto mb-6" />
              <h4 className="text-xl font-bold mb-4">Integrity</h4>
              <p className="text-muted-foreground">Honesty is our policy. We provide upfront pricing before any work begins and never recommend services you don't actually need.</p>
            </FadeIn>
            <FadeIn delay={0.3} className="bg-white p-8 rounded-2xl shadow-sm border border-border text-center">
              <Wrench className="h-12 w-12 text-accent mx-auto mb-6" />
              <h4 className="text-xl font-bold mb-4">Reliability</h4>
              <p className="text-muted-foreground">When you call us, you can count on us to show up. We respect your time and strive to resolve issues on our first visit.</p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <FadeIn>
            <MapPin className="h-16 w-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-heading font-bold text-primary mb-6">Proudly Serving Queen City & Beyond</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
              Based in Queen City, TX, we provide comprehensive air conditioning services to Cass and Bowie counties. Whether you're in Queen City, Atlanta, Texarkana, or Linden, our technicians are ready to be dispatched to your location.
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}