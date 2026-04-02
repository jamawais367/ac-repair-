"use client";

import React from "react";
import { FadeIn } from "@/components/FadeIn";
import { ServiceForm } from "@/components/ServiceForm";
import { Phone, MapPin, Clock, Mail } from "lucide-react";

const PHONE_NUMBER = "(903) 555-0100";
const PHONE_LINK = "tel:+19035550100";

export function ContactContent() {
  return (
    <>
      <section className="pt-24 pb-16 text-primary-foreground relative overflow-hidden">
        {/* Background photo — person on call */}
        <div className="absolute inset-0 z-0">
          <img
            src="/contact-bg.jpg"
            alt="Customer service representative ready to take your call"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold mb-6">Contact Us</h1>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              We're here to help. Reach out for 24/7 emergency service, to schedule maintenance, or for any general inquiries.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            
            {/* Contact Info Cards */}
            <div className="lg:col-span-1 space-y-6">
              <FadeIn delay={0.1}>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-border">
                  <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                    <Phone className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-2">Call Us 24/7</h3>
                  <p className="text-muted-foreground mb-4">We're always available for emergency repairs.</p>
                  <a href={PHONE_LINK} className="text-2xl font-bold text-primary hover:text-accent transition-colors">
                    {PHONE_NUMBER}
                  </a>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-border">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-2">Service Area</h3>
                  <p className="text-muted-foreground">
                    Queen City, TX 75572<br />
                    Serving Cass & Bowie Counties including Atlanta, Texarkana, and Linden.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.3}>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-border">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-2">Business Hours</h3>
                  <p className="text-muted-foreground">
                    <strong>Emergency Repair:</strong> 24/7/365<br />
                    <strong>Office Hours:</strong> Mon-Fri, 8am-5pm
                  </p>
                </div>
              </FadeIn>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <FadeIn>
                <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-lg border border-border h-full">
                  <h2 className="text-3xl font-heading font-bold text-primary mb-2">Send Us a Message</h2>
                  <p className="text-muted-foreground mb-8">
                    Fill out the form below and we'll get back to you as soon as possible. For immediate emergency service, please call us.
                  </p>
                  <ServiceForm />
                </div>
              </FadeIn>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}