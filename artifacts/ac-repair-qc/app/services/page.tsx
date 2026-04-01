import { Metadata } from "next";
import { ServicesContent } from "@/components/ServicesContent";

export const metadata: Metadata = {
  title: "Our AC Repair Services | Queen City AC",
  description: "Comprehensive AC repair and maintenance services in Queen City, TX. We fix all brands of air conditioners, offer 24/7 emergency repair, and perform preventative maintenance."
};

export default function Page() {
  return <ServicesContent />;
}