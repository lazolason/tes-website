import { buildMetadata } from "@/lib/seo";
import type { Metadata } from "next";

const contactSocialImage = {
  url: "/og/contact.png",
  width: 1200,
  height: 630,
  alt: "Mexel Energy Sustain contact page social preview",
};

export const metadata: Metadata = buildMetadata({
  title: "Contact | Start a TES Engineering Enquiry",
  description: "Contact Mexel Energy Sustain to discuss TES pilots, Mexel®432 cooling-water treatment and condenser efficiency for power stations and industrial plants.",
  path: "/contact/",
  socialTitle: "Contact Mexel Energy Sustain | TES Technical Enquiry",
  socialDescription: "Start a technical conversation about TES cooling-water efficiency, Mexel®432 performance emulsions and condenser optimisation for your facility.",
  image: contactSocialImage,
  keywords: ["contact Mexel", "TES enquiry", "cooling water treatment contact", "power station efficiency", "Mexel432 contact", "technical audit request"],
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
