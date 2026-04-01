import { Metadata } from "next";
import { HomeContent } from "@/components/HomeContent";

export const metadata: Metadata = {
  title: "Emergency AC Repair in Queen City, TX | 24/7 Fast HVAC Service",
  description: "Need emergency AC repair in Queen City, TX? We provide 24/7 fast, affordable HVAC services. Call now for immediate assistance!"
};

export default function Page() {
  return <HomeContent />;
}