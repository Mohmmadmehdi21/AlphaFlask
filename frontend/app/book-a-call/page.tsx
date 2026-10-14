import { Metadata } from "next";
import { Suspense } from "react";
import { BookACallPageContent } from "@/components/scheduling/BookACallPageContent";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Book a Discovery Call | AlphaFlask",
  description:
    "Schedule a conversation with AlphaFlask about your product, brand, business goals and execution priorities.",
  openGraph: {
    title: "Book a Discovery Call | AlphaFlask",
    description:
      "Schedule a conversation with AlphaFlask about your product, brand, business goals and execution priorities.",
    url: "https://alphaflask.com/book-a-call",
    siteName: "AlphaFlask",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Discovery Call | AlphaFlask",
    description:
      "Schedule a conversation with AlphaFlask about your product, brand, business goals and execution priorities.",
  },
  alternates: {
    canonical: "https://alphaflask.com/book-a-call",
  },
};

export default function BookACallPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-28 pb-20 bg-ivory min-h-screen">
          <Container>
            <div className="py-20 text-center text-muted-grey">Loading scheduling portal...</div>
          </Container>
        </div>
      }
    >
      <BookACallPageContent />
    </Suspense>
  );
}
