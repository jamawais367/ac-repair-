import { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "About Queen City AC Repair | Trusted Local Experts",
  description: "Learn about Queen City AC Repair. We are a locally owned and operated HVAC company dedicated to providing reliable, 24/7 air conditioning repair to Queen City and surrounding areas."
};

export default function Page() {
  return <AboutContent />;
}