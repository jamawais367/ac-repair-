import { Metadata } from "next";
import { BlogContent } from "@/components/BlogContent";

export const metadata: Metadata = {
  title: "AC Tips & Resources Blog | Queen City AC",
  description: "Read our latest blog posts for tips on maintaining your air conditioning system, saving energy, and knowing when to call for emergency AC repair."
};

export default function Page() {
  return <BlogContent />;
}