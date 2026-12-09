import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import ReviewsWidget from "../components/ReviewsWidget";

type ProjectPhoto = {
  src: string;
  alt: string;
  caption: string;
};

type ServiceSection = {
  number: string;
  title: string;
  summary: string;
  description: string[];
  photos: ProjectPhoto[];
};

const heroPhoto: ProjectPhoto = {
  src: "/images/carpentry/services/front-porch-after-rebuild.jpg",
  alt: "Completed front porch rebuild on a Portland home",
  caption: "Completed porch rebuild",
};

const serviceSections: ServiceSection[] = [
  {
    number: "01",
    title: "Repairs, Adjustments & Discovery",
    summary:
      "We help determine what needs attention, from dry rot and structural repairs to siding, flashing, and trim.",
    description: [
      "Prior to painting, our carpenters address damaged siding, railings, deteriorating porch and deck components, and flashing improvements.",
      "We focus on preserving your home through targeted, durable repairs that support the longevity of your paint job and help prevent premature deterioration.",
    ],
    photos: [
      {
        src: "/images/carpentry/services/damaged-trim.jpg",
        alt: "Damaged exterior trim discovered beneath the paint",
        caption: "Damaged trim",
      },
      {
        src: "/images/carpentry/services/repaired-deck-boards.jpg",
        alt: "Individual deck boards replaced during a targeted repair",
        caption: "Targeted deck repair",
      },
      {
        src: "/images/carpentry/services/damaged-window-trim.jpg",
        alt: "Deteriorated exterior window trim before repair",
        caption: "Window trim damage",
      },
      {
        src: "/images/carpentry/services/siding-repair-in-progress.jpg",
        alt: "Replacement siding installed in a damaged area",
        caption: "Siding repair in progress",
      },
      {
        src: "/images/carpentry/services/siding-repair-areas.jpg",
        alt: "Several targeted siding repair areas on an older home",
        caption: "Targeted repair areas",
      },
    ],
  },
  {
    number: "02",
    title: "Full & Partial Rebuilds",
    summary:
      "Whether rebuilding an entire structure or replacing individual components, we focus on improving durability, functionality, and appearance while respecting the existing character of your home.",
    description: [
      "This project combined a partial rebuild of the front porch steps with a complete deck rebuild.",
      "We incorporated composite decking, updated framing, and new railing details while retaining the existing look. We even built a custom planter.",
    ],
    photos: [
      {
        src: "/images/carpentry/services/front-porch-before-rebuild.jpg",
        alt: "Front porch steps before a partial rebuild",
        caption: "Front steps — before",
      },
      {
        src: "/images/carpentry/services/porch-step-framing.jpg",
        alt: "New stair framing during a front porch rebuild",
        caption: "New stair framing",
      },
      {
        src: "/images/carpentry/services/front-porch-after-rebuild.jpg",
        alt: "Completed front porch steps and railing",
        caption: "Front steps — after",
      },
      {
        src: "/images/carpentry/services/custom-planter-before.jpg",
        alt: "Existing planter before a custom rebuild",
        caption: "Custom planter — before",
      },
      {
        src: "/images/carpentry/services/custom-planter-after.jpg",
        alt: "Completed custom planter beside rebuilt steps",
        caption: "Custom planter — after",
      },
    ],
  },
  {
    number: "03",
    title: "Remodels & Updates",
    summary:
      "We offer custom improvements and small additions to make your home work better for you.",
    description: [
      "PPR is the bridge between a handy person and a large-scale contractor.",
      "Two longtime clients, two beautiful updates, and PPR was there from start to finish.",
    ],
    photos: [
      {
        src: "/images/carpentry/services/porch-addition-after.jpg",
        alt: "Completed screened porch addition",
        caption: "Porch addition — finished",
      },
      {
        src: "/images/carpentry/services/porch-addition-framing.jpg",
        alt: "Early framing for a porch addition",
        caption: "Porch addition — framing",
      },
      {
        src: "/images/carpentry/services/porch-addition-in-progress.jpg",
        alt: "Roof and wall framing during a porch addition",
        caption: "Porch addition — in progress",
      },
      {
        src: "/images/carpentry/services/bathroom-before.jpg",
        alt: "Bathroom before a custom interior update",
        caption: "Bathroom update — before",
      },
      {
        src: "/images/carpentry/services/bathroom-after.jpg",
        alt: "Bathroom after a custom interior update",
        caption: "Bathroom update — after",
      },
    ],
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.paintpdx.com/carpentry#service",
  name: "Carpentry Services",
  description:
    "Carpentry repairs, partial and full rebuilds, and home updates for Portland-area homes.",
  serviceType: "Residential Carpentry Services",
  provider: {
    "@id": "https://www.paintpdx.com/#organization",
  },
  areaServed: [
    { "@type": "City", name: "Portland" },
    { "@type": "City", name: "Vancouver" },
  ],
  url: "https://www.paintpdx.com/carpentry",
  image: `https://www.paintpdx.com${heroPhoto.src}`,
};

export const metadata: Metadata = {
  title: "Carpentry Services | Portland Painting & Restoration",
  description:
    "Explore carpentry repairs, rebuilds, and home updates from Portland Painting & Restoration, including siding, porches, decks, railings, and trim.",
  alternates: {
    canonical: "https://www.paintpdx.com/carpentry",
  },
  openGraph: {
    title: "Carpentry Services | Portland Painting & Restoration",
    description:
      "Carpentry repairs, rebuilds, and practical home updates for Portland-area homes.",
    url: "https://www.paintpdx.com/carpentry",
    type: "website",
    images: [`https://www.paintpdx.com${heroPhoto.src}`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Carpentry Services | Portland Painting & Restoration",
    description:
      "Carpentry repairs, rebuilds, and practical home updates for Portland-area homes.",
    images: [`https://www.paintpdx.com${heroPhoto.src}`],
  },
};

function PhotoGrid({ photos }: { photos: ProjectPhoto[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4">
      {photos.map((photo, index) => (
        <figure
          key={photo.caption}
          className={index === 0 ? "col-span-2" : ""}
        >
          <div
            className={`relative overflow-hidden bg-[#d9ddd5] ${
              index === 0 ? "aspect-[16/9]" : "aspect-[4/5]"
            }`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover"
              sizes={
                index === 0
                  ? "(min-width: 1024px) 50vw, 100vw"
                  : "(min-width: 1024px) 25vw, 50vw"
              }
            />
          </div>
          <figcaption className="border-l border-[#9c3f2f] pl-3 pt-2 text-xs uppercase tracking-[0.14em] text-[#59625c]">
            {photo.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function CarpentrySection({
  section,
  reverse,
}: {
  section: ServiceSection;
  reverse: boolean;
}) {
  return (
    <section className="border-t border-[#b9beb6] px-6 py-14 lg:px-20 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
        <div className={reverse ? "lg:order-2" : ""}>
          <div className="flex items-center gap-4">
            <span className="font-serif text-sm text-[#9c3f2f]">
              {section.number}
            </span>
            <span className="h-px flex-1 bg-[#b9beb6]" aria-hidden="true" />
          </div>
          <h2 className="mt-6 max-w-xl font-serif text-4xl leading-[1.08] text-[#20362b] sm:text-5xl">
            {section.title}
          </h2>
          <p className="mt-6 max-w-xl text-xl leading-8 text-[#303934]">
            {section.summary}
          </p>
          <div className="mt-7 max-w-xl space-y-5 text-base leading-7 text-[#555d58]">
            {section.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className={reverse ? "lg:order-1" : ""}>
          <PhotoGrid photos={section.photos} />
        </div>
      </div>
    </section>
  );
}

export default function CarpentryPage() {
  return (
    <>
      <Script async id="carpentry-service" type="application/ld+json">
        {JSON.stringify(serviceJsonLd)}
      </Script>

      <main className="bg-[#f4f0e7]">
        <section className="px-6 py-12 lg:px-20 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
            <div>
              <div className="flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-[#59625c]">
                <span>Portland Painting &amp; Restoration</span>
                <span className="h-px flex-1 bg-[#b9beb6]" aria-hidden="true" />
              </div>
              <h1 className="mt-8 font-serif text-5xl leading-[0.98] text-[#20362b] sm:text-6xl lg:text-7xl">
                Carpentry Services
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-[#3f4843] lg:text-xl">
                From discovering hidden damage to custom builds and
                improvements, our experienced carpenters and operations team
                guide you through the findings, recommended solutions, and scope
                of work. Together, we determine the right approach to protect,
                preserve, and improve your home.
              </p>
              <Link
                href="/estimate"
                className="mt-8 inline-flex min-h-12 items-center justify-center border border-[#20362b] bg-[#20362b] px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#315342] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20362b]"
              >
                Request an Estimate
              </Link>
            </div>

            <figure>
              <div className="relative aspect-[4/3] overflow-hidden bg-[#d9ddd5]">
                <Image
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(min-width: 1024px) 58vw, 100vw"
                />
              </div>
              <figcaption className="mt-3 flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-[#59625c]">
                <span className="h-px w-8 bg-[#9c3f2f]" aria-hidden="true" />
                {heroPhoto.caption}
              </figcaption>
            </figure>
          </div>
        </section>

        {serviceSections.map((section, index) => (
          <CarpentrySection
            key={section.title}
            section={section}
            reverse={index % 2 === 1}
          />
        ))}

        <section className="border-y border-[#9eaaa1] bg-[#20362b] px-6 py-14 text-[#f7f3ea] lg:px-20 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#c9d6cb]">
                Start a conversation
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
                Have a Project in Mind?
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#e3e9e3]">
                Whether you&apos;ve discovered a problem or have an idea for
                improving your home, our team can help you explore your options.
              </p>
            </div>
            <Link
              href="/estimate"
              className="inline-flex min-h-12 w-fit items-center justify-center border border-[#f7f3ea] px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-[#20362b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Request an Estimate
            </Link>
          </div>
        </section>
      </main>

      <ReviewsWidget
        title="What Clients Say About Our Carpentry Work"
        className="bg-gray-50"
      />
    </>
  );
}
