import EstimateForm from "./components/EstimateForm";
import Image from "next/image";
import About from "./components/home/About";
import Services from "./components/home/Services";
import { Metadata } from "next";
import Link from "next/link";
import ReviewsWidget from "./components/ReviewsWidget";

export const metadata: Metadata = {
  title: "Transform Your Space with Painting and Restoration Experts | Portland Painting & Restoration",
  description:
    "Portland Painting and Restoration is one of Portland and Vancouver’s premier repair, light remodel, and finish contractors. Transform your space with expert painting and restoration services.",
  keywords: [
    "painting",
    "restoration",
    "repair",
    "remodeling",
    "home improvement",
    "Portland Painting",
    "Vancouver",
    "finish contractors",
  ],
  alternates: {
    canonical: "https://www.paintpdx.com/",
  },
  openGraph: {
    title: "Transform Your Space with Painting and Restoration Experts | Portland Painting & Restoration",
    description:
      "Portland Painting and Restoration is one of Portland and Vancouver’s premier repair, light remodel, and finish contractors. Discover our expert painting and restoration services to transform your space.",
    url: "https://www.paintpdx.com/",
    type: "website",
    images: [
      {
        url: "https://www.paintpdx.com/logo.png",
        width: 1200,
        height: 630,
        alt: "Portland Painting and Restoration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Transform Your Space with Painting and Restoration Experts | Portland Painting & Restoration",
    description:
      "Portland Painting and Restoration is one of Portland and Vancouver’s premier repair, light remodel, and finish contractors. Discover our expert painting and restoration services.",
    images: ["https://www.paintpdx.com/logo.png"],
  },
};

export default function HomePage() {
  return (
    <>
      <div>
        <section className="bg-[#f2eee5] text-[#17352b]">
          <div className="mx-auto max-w-[1440px] px-6 py-8 sm:px-10 sm:py-12 lg:px-16 lg:py-16">
            <h1 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Painting, Carpentry &amp; Restoration
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#20231f] sm:text-xl">
              Expert repairs, preparation, and finishes throughout the Greater Portland area.
            </p>
            <div className="mt-8 grid items-start gap-7 lg:mt-10 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
              <picture className="relative block aspect-[11/10] overflow-hidden lg:aspect-[5/6]">
                <source media="(max-width: 639px)" srcSet="/home/craftsman-exterior-640.webp" />
                <Image
                  src="/home/craftsman-exterior-1200.webp"
                  alt="Yellow Craftsman house with gray shingles and white trim"
                  fill
                  priority
                  unoptimized
                  className="object-cover"
                />
              </picture>
              <div className="min-w-0 border-t border-[#17352b]/40 pt-5">
                <EstimateForm embedded />
                <Link href="/estimate" className="mt-4 inline-block text-sm underline underline-offset-4">
                  Open the full estimate form
                </Link>
              </div>
            </div>
          </div>
        </section>

        <About />
        <Services />
        <ReviewsWidget title="Recent Google Reviews" className="bg-[#f2eee5] text-[#17352b] [&_h2]:font-serif" />
      </div>
    </>
  );
}
