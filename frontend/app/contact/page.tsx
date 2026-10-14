import { Metadata } from "next";
import { Suspense } from "react";
import { ContactPageContent } from "@/components/contact/ContactPageContent";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Start a Conversation | AlphaFlask",
  description:
    "Tell AlphaFlask what you're building, where you are today and where you need help. Start a conversation with our startup execution team.",
  openGraph: {
    title: "Start a Conversation | AlphaFlask",
    description:
      "Tell AlphaFlask what you're building, where you are today and where you need help. Start a conversation with our startup execution team.",
    url: "https://alphaflask.com/contact",
    siteName: "AlphaFlask",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Start a Conversation | AlphaFlask",
    description:
      "Tell AlphaFlask what you're building, where you are today and where you need help. Start a conversation with our startup execution team.",
  },
  alternates: {
    canonical: "https://alphaflask.com/contact",
  },
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-28 pb-20 bg-ivory min-h-screen">
          <Container>
            <div className="py-20 text-center text-muted-grey">Loading conversation form...</div>
          </Container>
        </div>
      }
    >
      <ContactPageContent />
    </Suspense>
  );
}
