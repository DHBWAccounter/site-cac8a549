import type { Metadata } from "next";
import { Header } from "@/components/header";
import { ContactHero } from "@/components/contact-hero";
import { ContactInfo } from "@/components/contact-info";
import { ContactForm } from "@/components/contact-form";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Connect with ArchAI",
  description:
    "A dedicated page for inquiries, partnership opportunities, and scheduling private demonstrations of the ArchAI platform.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <ContactHero />
        <ContactInfo />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
