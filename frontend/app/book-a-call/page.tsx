import { Metadata } from "next";
import { Suspense } from "react";
import { BookACallPageContent } from "@/components/scheduling/BookACallPageContent";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "AlphaFlask Discovery Call | Book a Conversation",
  description:
    "Book a discovery call with AlphaFlask to discuss your business, product, brand and growth goals.",
  openGraph: {
    title: "AlphaFlask Discovery Call | Book a Conversation",
    description:
      "Book a discovery call with AlphaFlask to discuss your business, product, brand and growth goals.",
    url: "https://alphaflask.com/book-a-call",
    siteName: "AlphaFlask",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AlphaFlask Discovery Call | Book a Conversation",
    description:
      "Book a discovery call with AlphaFlask to discuss your business, product, brand and growth goals.",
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
