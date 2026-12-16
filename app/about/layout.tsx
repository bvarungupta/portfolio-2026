import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Varun Gupta | Product Designer, Hyderabad",
  description: "Learn about Varun Gupta — a product designer based in Hyderabad who works with early-stage startups on brand identity, product design, and design systems.",
  keywords: ["Varun Gupta", "About Varun Gupta", "Product Designer Hyderabad", "UX Designer India"],
  openGraph: {
    title: "About Varun Gupta | Product Designer, Hyderabad",
    description: "Learn about Varun Gupta — a product designer based in Hyderabad who works with early-stage startups on brand identity, product design, and design systems.",
    url: "https://bvarungupta.com/about",
    type: "profile",
    images: [
      {
        url: "/OG3.jpg",
        width: 1200,
        height: 630,
        alt: "Varun Gupta — Product Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Varun Gupta | Product Designer, Hyderabad",
    description: "Learn about Varun Gupta — a product designer based in Hyderabad who works with early-stage startups.",
    images: ["/OG3.jpg"],
  },
  alternates: {
    canonical: "https://bvarungupta.com/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
