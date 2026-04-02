"use client";

import React from "react";
import { FadeIn } from "@/components/FadeIn";
import { Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const blogPosts = [
  {
    id: 1,
    title: "5 Signs Your AC Needs Emergency Repair",
    excerpt: "Don't wait until your system completely fails. Learn the early warning signs that indicate your air conditioner needs immediate professional attention.",
    category: "Emergency Repair",
    date: "May 12, 2024",
    readTime: "4 min read"
  },
  {
    id: 2,
    title: "Why Is My AC Blowing Warm Air?",
    excerpt: "It's the middle of summer in Texas and your vents are blowing warm air. Here are the most common causes and what you should do about it.",
    category: "Troubleshooting",
    date: "June 05, 2024",
    readTime: "5 min read"
  },
  {
    id: 3,
    title: "How Often Should You Schedule AC Maintenance?",
    excerpt: "Preventative maintenance is key to a long-lasting HVAC system. Find out how often you should have a professional inspect your unit.",
    category: "Maintenance",
    date: "April 20, 2024",
    readTime: "3 min read"
  },
  {
    id: 4,
    title: "Repair vs. Replace: Making the Right Call",
    excerpt: "Facing a major repair bill? Discover the rule of thumb for deciding whether to fix your old AC or invest in a new, energy-efficient model.",
    category: "Buying Guide",
    date: "July 18, 2024",
    readTime: "6 min read"
  },
  {
    id: 5,
    title: "Simple Ways to Lower Your Cooling Bills",
    excerpt: "Keep your home comfortable without breaking the bank. These simple tips can help reduce your energy consumption during the hot Texas summers.",
    category: "Energy Saving",
    date: "August 02, 2024",
    readTime: "4 min read"
  },
  {
    id: 6,
    title: "Understanding SEER Ratings",
    excerpt: "What does SEER mean and why does it matter? We break down Seasonal Energy Efficiency Ratios and how they impact your comfort and wallet.",
    category: "Education",
    date: "March 15, 2024",
    readTime: "5 min read"
  }
];

export function BlogContent() {
  return (
    <>
      <section className="pt-24 pb-16 text-primary-foreground relative overflow-hidden">
        {/* Background photo — technician inspecting AC unit */}
        <div className="absolute inset-0 z-0">
          <img
            src="/blog-bg.png"
            alt="HVAC technician inspecting air conditioning unit"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold mb-6">AC Tips &amp; Resources</h1>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              Expert advice, troubleshooting guides, and energy-saving tips to help you get the most out of your HVAC system.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <FadeIn key={post.id} delay={i * 0.1}>
                <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden h-full flex flex-col group hover:shadow-md transition-all hover:border-primary/30">
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-accent bg-accent/10 px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-heading font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 flex-grow">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground pt-4 border-t border-border mt-auto">
                      <span>{post.date}</span>
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="text-3xl font-heading font-bold text-primary mb-6">Have a specific question?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Our experts are always ready to help. If you're experiencing an issue that isn't covered here, don't hesitate to reach out.
            </p>
            <Button size="lg" className="h-14 px-8 text-lg font-bold bg-primary hover:bg-primary/90" asChild>
              <Link href="/contact">Contact Our Team</Link>
            </Button>
          </FadeIn>
        </div>
      </section>
    </>
  );
}