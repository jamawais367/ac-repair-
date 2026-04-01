import { Metadata } from "next";
import { ContactContent } from "@/components/ContactContent";

export const metadata: Metadata = {
  title: "Contact Us | Queen City AC Repair",
  description: "Contact Queen City AC Repair for 24/7 emergency service, maintenance plans, or general inquiries. Call us now or fill out our online request form."
};

export default function Page() {
  return <ContactContent />;
}