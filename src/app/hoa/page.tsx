import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import type { ReactNode } from "react";
import EstimateForm from "../components/EstimateForm";

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.paintpdx.com/hoa#service",
  name: "HOA Painting & Maintenance Services",
  description:
    "Exterior and interior painting services for homeowner associations, condo boards, and planned communities across Portland and Vancouver.",
  serviceType:
    "HOA painting, maintenance coatings, and community common-area upgrades",
  provider: {
    "@id": "https://www.paintpdx.com/#organization",
  },
  areaServed: [
    { "@type": "City", name: "Portland" },
    { "@type": "City", name: "Vancouver" },
  ],
  url: "https://www.paintpdx.com/hoa",
  image: "https://www.paintpdx.com/logo.png",
  slogan: "Reliable painting partners for condo boards and managed communities.",
};

export const metadata: Metadata = {
  title: "HOA Painting Services | Portland Painting & Restoration",
  description:
    "Dedicated painting, repair, and maintenance programs for HOAs, condo associations, and multi-building communities in the Portland metro.",
  keywords: [
    "HOA painting",
    "condo association painting",
    "community maintenance painting",
    "Portland HOA painters",
    "common area painting",
    "multi-family painting",
  ],
  alternates: {
    canonical: "https://www.paintpdx.com/hoa",
  },
  openGraph: {
    title: "HOA Painting Services | Portland Painting & Restoration",
    description:
      "Reliable HOA painting services with flexible scheduling, transparent communication, and maintenance planning.",
    url: "https://www.paintpdx.com/hoa",
    type: "website",
    images: [
      {
        url: "https://www.paintpdx.com/logo.png",
        width: 1200,
        height: 630,
        alt: "Portland Painting & Restoration Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HOA Painting Services | Portland Painting & Restoration",
    description:
      "Reliable HOA painting services with flexible scheduling, transparent communication, and maintenance planning.",
    images: ["https://www.paintpdx.com/logo.png"],
  },
};

const process = [
  ["Walkthrough", "Meet on site and document priorities."],
  ["Scope", "Build a phased proposal for board review."],
  ["Work", "Coordinate access, signage, and daily updates."],
  ["Handoff", "Complete the punch list and maintenance record."],
];

const photo = {
  hero: { file: "main-property", alt: "Landscaped walkway between multistory homes" },
  boards: { file: "multi-unit-property", alt: "Multi-unit house with two levels of covered porches" },
  exterior: { file: "multi-building-exterior", alt: "Multistory exterior with balconies and contrasting siding" },
  amenity: { file: "byway-amenity", alt: "Wood siding and covered entry at the Byway café" },
  courtyard: { file: "shared-courtyard", alt: "Shared courtyard surrounded by multi-unit buildings" },
  byway: { file: "byway-exterior", alt: "Exterior of the Byway café with timber framing" },
};

const eyebrow = "font-mono text-xs uppercase tracking-widest";
const heading = "font-serif text-3xl leading-tight sm:text-4xl";
const inset = "mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16";
const action = "inline-flex w-fit items-center rounded-sm bg-[#16733d] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115c31] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

function Photo({ image, className, priority = false }: {
  image: { file: string; alt: string };
  className: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={`/hoa/${image.file}.webp`} alt={image.alt} fill unoptimized priority={priority} className="object-cover" />
    </div>
  );
}

function TalkLink({ children }: { children: ReactNode }) {
  return <Link href="#hoa-estimate" className={action}>{children}</Link>;
}

function Scope({ label, title, description, items, image, reverse = false }: {
  label: string;
  title: string;
  description: string;
  items: string[];
  image: { file: string; alt: string };
  reverse?: boolean;
}) {
  return (
    <section className="grid gap-6 py-9 lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-14">
      <Photo image={image} className={`aspect-[4/3] ${reverse ? "lg:order-last" : ""}`} />
      <div className="space-y-3">
        <p className={`${eyebrow} text-[#53624c]`}>{label}</p>
        <h2 className={heading}>{title}</h2>
        <p className="leading-relaxed">{description}</p>
        <ol className="divide-y divide-[#17352b]/20 border-t border-[#17352b]/20">
          {items.map((item, i) => (
            <li key={item} className="flex gap-4 py-2.5 text-sm">
              <span aria-hidden="true" className="font-mono text-[#53624c]">0{i + 1}</span>
              {item}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function HoaPage() {
  const boardCopy = (
    <div className="space-y-3">
      <h2 className={heading}>Boards Have Enough to Manage</h2>
      <h3 className="font-serif text-2xl">Let Us Handle Your HOA&apos;s Painting &amp; Repairs</h3>
      <p className="max-w-prose text-base leading-relaxed text-white/85">
        Our experienced painters and carpenters are backed by a dedicated operations team to help board members plan projects, coordinate schedules, and keep residents informed. We offer clear scopes, transparent pricing, and a 5-year HOA warranty.
      </p>
    </div>
  );

  return (
    <>
      <Script async id="hoa-service" type="application/ld+json">{JSON.stringify(serviceJsonLd)}</Script>
      <div className="bg-[#17352b] text-white">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[57fr_43fr]">
          <section className="space-y-6 px-6 py-10 sm:px-10 lg:px-16 lg:py-16">
            <p className={eyebrow}>HOA Painting / Portland &amp; Vancouver</p>
            <h1 className="max-w-3xl font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.1] tracking-tight">HOAs and Self-Managed Communities of All Sizes</h1>
            <p className="font-serif text-2xl leading-snug text-white/90 lg:text-[1.75rem]">Experienced Painting, Repairs, and Maintenance</p>
            <div className="lg:hidden"><TalkLink>Talk with our team</TalkLink></div>
            <Photo image={photo.hero} priority className="aspect-[4/3] lg:aspect-[7/3]" />
            <div className="hidden lg:block">{boardCopy}</div>
            <p className="font-serif text-2xl lg:hidden">Clear scopes, Transparent pricing, 5-Year Warranty.</p>
          </section>
          <section id="hoa-estimate" className="scroll-mt-36 bg-[#f2eee5] px-6 py-8 text-[#17352b] sm:px-10">
            <EstimateForm variant="hoa" />
          </section>
        </div>

        <section className={`${inset} grid gap-6 py-10 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-12 lg:py-16`}>
          <div className="space-y-3">
            <p className={eyebrow}>For HOA Boards</p>
            <div className="lg:hidden">{boardCopy}</div>
            <h2 className={`${heading} hidden lg:block`}>Clear scopes, Transparent pricing, 5-Year Warranty.</h2>
          </div>
          <Photo image={photo.boards} className="aspect-[7/5]" />
        </section>

        <section className="border-y-2 border-[#f2eee5]/40">
          <div className={`${inset} py-10 lg:py-16`}>
            <p className={eyebrow}>Board Meetings</p>
            <div className="mt-3 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
              <h2 className={heading}>Invite Us to Your Next Board Meeting</h2>
              <div className="hidden lg:block"><TalkLink>Talk with our team</TalkLink></div>
            </div>
            <p className="mt-3 max-w-prose leading-relaxed text-white/85">We welcome the opportunity to discuss options, answer questions, and help everyone understand the process.</p>
            <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {process.map(([title, body], index) => (
                <li key={title} className="space-y-2 border-t border-white/30 pt-3">
                  <span className={eyebrow} aria-hidden="true">0{index + 1}</span>
                  <h3 className="font-serif text-2xl">{title}</h3>
                  <p className="text-sm leading-relaxed text-white/85">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      <div className="bg-[#faf8f3] text-[#20231f]">
        <div className={`${inset} divide-y divide-[#17352b]/15`}>
          <Scope label="Exterior Painting & Repairs"
            title="Phased work for multi-building communities"
            description="We look ahead and make a plan across multiple years."
            items={["Full-building repaints, trim, and fascia repairs", "Fence, railing, and pergola maintenance", "Prioritized punch lists and budgeting support"]}
            image={photo.exterior}
          />
          <Scope label="Common Areas" title="Amenity and Common Areas"
            description="Low-odor products and fast-drying finishes help minimize closure time while residents stay informed."
            items={["Color refreshes aligned with community branding", "Drywall repairs, trim refinishing, and door updates", "Scheduling around events to keep amenities open"]}
            image={photo.amenity} reverse
          />
        </div>
      </div>

      <section className="bg-[#f2eee5] text-[#20231f]">
        <div className={`${inset} space-y-4 py-10 lg:py-16`}>
          <p className={`${eyebrow} text-[#53624c]`}>HOA Projects</p>
          <h2 className={heading}>A closer look at shared properties.</h2>
          <p>Project photos and common spaces for board review.</p>
          <div className="grid gap-3 sm:grid-cols-3">
            {[photo.boards, photo.courtyard, photo.byway].map(image => <Photo key={image.file} image={image} className="aspect-[4/3]" />)}
          </div>
        </div>
      </section>

      <section className="bg-[#a84f36] text-white">
        <div className={`${inset} grid items-center gap-5 py-10 lg:grid-cols-[1fr_auto] lg:py-12`}>
          <div className="space-y-3">
            <p className={eyebrow}>Ready for Board Review</p>
            <h2 className={heading}>We&apos;re Here to Help</h2>
            <p className="leading-relaxed">Let&apos;s discuss your community&apos;s needs, priorities, budget, and long-term maintenance plan.</p>
          </div>
          <TalkLink>Start the Conversation</TalkLink>
        </div>
      </section>
    </>
  );
}
