import React, { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Phone, Clock, ShieldCheck, ThermometerSun, Wrench, Snowflake, Fan, MapPin, Zap, CheckCircle2, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";
import { useSEO } from "@/hooks/use-seo";
import { motion, useInView, useAnimation } from "framer-motion";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required"),
  message: z.string().min(10, "Please describe the issue"),
});

const PHONE_NUMBER = "(903) 555-0100";
const PHONE_LINK = "tel:+19035550100";

const FadeIn = ({ children, delay = 0, direction = "up", className = "" }: { children: React.ReactNode, delay?: number, direction?: "up"|"down"|"left"|"right", className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const yOffset = direction === "up" ? 40 : direction === "down" ? -40 : 0;
  const xOffset = direction === "left" ? 40 : direction === "right" ? -40 : 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset, x: xOffset }}
      animate={isInView ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y: yOffset, x: xOffset }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function Home() {
  const { toast } = useToast();
  
  useSEO({
    title: "Emergency AC Repair in Queen City, TX | 24/7 Fast HVAC Service",
    description: "Need emergency AC repair in Queen City, TX? We provide 24/7 fast, affordable HVAC services. Call now for immediate assistance!"
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Request Sent Successfully!",
      description: "We've received your emergency request. A technician will contact you shortly.",
      variant: "default",
    });
    form.reset();
  }

  const scrollToForm = () => {
    document.getElementById('service-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden">
      {/* Schema Markup Hint */}
      {/* 
        <!--
        <script type="application/ld+json">
        {
          "@context": "https://schema.org",
          "@type": "HVACBusiness",
          "name": "Queen City Emergency AC Repair",
          "image": "/hero-bg.png",
          "telephone": "903-555-0100",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Queen City",
            "addressRegion": "TX",
            "addressCountry": "US"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 33.1485,
            "longitude": -94.1507
          },
          "url": "https://yourdomain.com",
          "priceRange": "$$",
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            "opens": "00:00",
            "closes": "23:59"
          }
        }
        </script>
        -->
      */}

      {/* Top Warning Bar */}
      <div className="bg-accent text-accent-foreground py-2 px-4 text-center font-medium text-sm sm:text-base flex items-center justify-center gap-2 z-50 relative">
        <Zap className="h-4 w-4 animate-pulse" />
        <span>24/7 EMERGENCY DISPATCH AVAILABLE NOW IN QUEEN CITY, TX</span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 border-b border-border shadow-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg text-primary-foreground">
              <Snowflake className="h-6 w-6" />
            </div>
            <div>
              <div className="font-heading font-bold text-xl leading-tight text-primary">Queen City AC</div>
              <div className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Emergency Repair</div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</a>
            <a href="#why-us" className="text-sm font-medium hover:text-primary transition-colors">Why Us</a>
            <a href="#faq" className="text-sm font-medium hover:text-primary transition-colors">FAQ</a>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end mr-2">
              <span className="text-xs font-bold text-muted-foreground uppercase">Call 24/7</span>
              <a href={PHONE_LINK} className="font-heading font-bold text-xl text-primary hover:text-accent transition-colors">
                {PHONE_NUMBER}
              </a>
            </div>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-lg shadow-accent/20" asChild>
              <a href={PHONE_LINK} className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                <span className="hidden sm:inline">Call Now</span>
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 lg:pt-36 lg:pb-48 overflow-hidden">
        {/* Background Image with Overlay */}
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
                Emergency AC Repair in Queen City, TX <span className="text-accent block mt-2">– 24/7 Fast Service</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-lg sm:text-xl text-white/90 mb-10 leading-relaxed max-w-2xl font-medium drop-shadow-md">
                When your air conditioner suddenly stops working in the middle of a hot Texas day, you need fast and reliable help. Our emergency AC repair services in Queen City are available 24/7 to restore your comfort quickly and efficiently.
              </p>
            </FadeIn>

            <FadeIn delay={0.3} className="flex flex-col sm:flex-row gap-4">
              <Button size="xl" className="h-16 px-8 text-lg bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-xl shadow-accent/25 w-full sm:w-auto" asChild>
                <a href={PHONE_LINK} className="flex items-center justify-center gap-3">
                  <Phone className="h-6 w-6" />
                  {PHONE_NUMBER}
                </a>
              </Button>
              <Button size="xl" variant="outline" className="h-16 px-8 text-lg bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-sm font-semibold w-full sm:w-auto" onClick={scrollToForm}>
                Request Service Online
              </Button>
            </FadeIn>

            <FadeIn delay={0.4} className="mt-8 flex items-center gap-6 text-white/80 text-sm font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-accent" />
                <span>Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-accent" />
                <span>All Brands</span>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Urgent Context Section */}
      <section className="py-16 bg-white relative z-20 -mt-10 rounded-t-3xl border-t border-border shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn>
              <h2 className="text-3xl font-heading font-bold text-primary mb-6">Don't suffer in the Texas heat.</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We understand how extreme the heat can get, and a broken AC is not something you can wait to fix. That's why our team is always ready to respond to urgent calls, day or night.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-2">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">Our Emergency AC Services Include</h3>
            <div className="w-20 h-1.5 bg-accent mx-auto rounded-full"></div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Clock, title: "24/7 Emergency AC Repair", desc: "Round-the-clock rapid response when your system fails completely." },
              { icon: ThermometerSun, title: "AC Not Cooling Fix", desc: "System running but blowing warm air? We'll diagnose and fix it." },
              { icon: Wrench, title: "Thermostat Issues", desc: "Calibration, repair, or replacement of malfunctioning thermostats." },
              { icon: Snowflake, title: "Refrigerant Leak Repair", desc: "Safe detection and repair of leaks, plus proper recharging." },
              { icon: Fan, title: "Compressor Repair", desc: "Expert diagnosis and replacement of failing compressors." },
              { icon: Zap, title: "Complete System Diagnostics", desc: "Thorough inspection to identify hidden issues before they worsen." }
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

      {/* Why Choose Us & Form Section */}
      <section id="why-us" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Why Choose Us Text */}
            <div>
              <FadeIn>
                <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-2">Dependable Experts</h2>
                <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">Why Choose Us for Your Emergency?</h3>
                <p className="text-lg text-muted-foreground mb-8">
                  When you're dealing with an AC emergency, you need a team you can trust to show up fast, diagnose the problem accurately, and fix it right the first time.
                </p>
                
                <div className="space-y-6">
                  {[
                    "Fast response time (same-day service)",
                    "Experienced HVAC technicians",
                    "Affordable pricing",
                    "Fully equipped for all AC brands",
                    "Available nights, weekends & holidays"
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="mt-1 bg-accent/10 p-1 rounded-full">
                        <CheckCircle2 className="h-5 w-5 text-accent" />
                      </div>
                      <p className="text-lg font-medium text-foreground">{benefit}</p>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* Service Request Form */}
            <div id="service-form" className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl -z-10 transform rotate-1"></div>
              <FadeIn delay={0.2} className="bg-white p-8 sm:p-10 rounded-2xl shadow-xl border border-border relative z-10">
                <div className="mb-8">
                  <h4 className="text-2xl font-heading font-bold text-primary mb-2">Request Emergency Service</h4>
                  <p className="text-muted-foreground text-sm">Fill out the form below or call us directly for immediate assistance.</p>
                </div>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-semibold">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" className="bg-secondary/50 h-12" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold">Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="(903) 555-0000" className="bg-secondary/50 h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold">Email Address</FormLabel>
                            <FormControl>
                              <Input placeholder="john@example.com" className="bg-secondary/50 h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-semibold">Describe the Issue</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="e.g., The AC is running but blowing warm air, and there's a strange noise." 
                              className="resize-none bg-secondary/50 min-h-[120px]" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button type="submit" size="lg" className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 mt-4">
                      Submit Service Request
                    </Button>
                  </form>
                </Form>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="bg-primary text-primary-foreground py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjwvc3ZnPg==')]"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Don't let the heat take over your home.</h2>
            <p className="text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
              Call now for emergency AC repair in Queen City and get your system fixed today. Our technicians are standing by.
            </p>
            <Button size="xl" className="h-20 px-10 text-2xl bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-2xl shadow-black/20" asChild>
              <a href={PHONE_LINK} className="flex items-center justify-center gap-4">
                <Phone className="h-8 w-8 animate-bounce" />
                {PHONE_NUMBER}
              </a>
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* FAQs Section */}
      <section id="faq" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">Frequently Asked Questions</h2>
            <div className="w-20 h-1.5 bg-accent mx-auto rounded-full"></div>
          </FadeIn>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-4">
              <FadeIn delay={0.1}>
                <AccordionItem value="item-1" className="bg-white border border-border rounded-lg px-6">
                  <AccordionTrigger className="text-lg font-heading font-semibold py-6 hover:no-underline hover:text-primary">
                    How fast can you arrive?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base pb-6 leading-relaxed">
                    We usually respond within 1–2 hours for emergency calls in Queen City. We dispatch the nearest available technician immediately to minimize your wait time in the heat.
                  </AccordionContent>
                </AccordionItem>
              </FadeIn>
              
              <FadeIn delay={0.2}>
                <AccordionItem value="item-2" className="bg-white border border-border rounded-lg px-6">
                  <AccordionTrigger className="text-lg font-heading font-semibold py-6 hover:no-underline hover:text-primary">
                    Do you offer 24/7 service?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base pb-6 leading-relaxed">
                    Yes, we are available 24 hours a day, 7 days a week. AC emergencies don't stick to business hours, and neither do we.
                  </AccordionContent>
                </AccordionItem>
              </FadeIn>

              <FadeIn delay={0.3}>
                <AccordionItem value="item-3" className="bg-white border border-border rounded-lg px-6">
                  <AccordionTrigger className="text-lg font-heading font-semibold py-6 hover:no-underline hover:text-primary">
                    What if my AC stops at night?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base pb-6 leading-relaxed">
                    No problem — our technicians are available anytime for emergency repairs. Whether it's 2 PM or 2 AM, give us a call and we'll get your system running again.
                  </AccordionContent>
                </AccordionItem>
              </FadeIn>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Areas We Serve */}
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

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-white/10 p-2 rounded-lg">
                  <Snowflake className="h-6 w-6 text-accent" />
                </div>
                <span className="font-heading font-bold text-2xl">Queen City AC</span>
              </div>
              <p className="text-primary-foreground/70 mb-6 max-w-sm">
                Your trusted local experts for 24/7 emergency AC repair in Queen City, Texas and surrounding areas.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-heading font-bold mb-6 border-b border-white/10 pb-2 inline-block">Contact</h4>
              <ul className="space-y-4">
                <li>
                  <a href={PHONE_LINK} className="flex items-center gap-3 hover:text-accent transition-colors group">
                    <div className="bg-white/10 p-2 rounded-full group-hover:bg-accent/20 transition-colors">
                      <Phone className="h-4 w-4" />
                    </div>
                    <span className="font-bold text-xl">{PHONE_NUMBER}</span>
                  </a>
                </li>
                <li className="flex items-center gap-3 text-primary-foreground/70">
                  <div className="bg-white/10 p-2 rounded-full">
                    <Clock className="h-4 w-4" />
                  </div>
                  <span>Available 24/7, 365 Days</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-heading font-bold mb-6 border-b border-white/10 pb-2 inline-block">Quick Links</h4>
              <ul className="space-y-2 text-primary-foreground/70">
                <li><a href="#services" className="hover:text-white transition-colors">Emergency Services</a></li>
                <li><a href="#why-us" className="hover:text-white transition-colors">Why Choose Us</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#service-form" className="hover:text-white transition-colors">Request Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50">
            <p>&copy; {new Date().getFullYear()} Queen City AC Repair. All rights reserved.</p>
            <p>Licensed & Insured HVAC Professionals</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
