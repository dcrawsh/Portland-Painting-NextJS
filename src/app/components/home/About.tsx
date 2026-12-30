"use client";

import styled from "styled-components";
import PageSection from "../PageSection";
import Link from "next/link";
import Image from "next/image";

export const SectionHeaderWrapper = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 40px;
  align-self: stretch;
  .sectionNumber {
    color: #167f3f;
  }
  hr {
    flex-grow: 1;
    height: 1px;
    border: none;
    background-color: lightgray;
  }
`;

export const SectionHeader = styled.h2`
  font-family: "Helvetica Neue";
  font-size: 18px;
  font-style: normal;
  font-weight: 500;
  line-height: 140%;
  margin: 0;
  @media (min-width: 1024px) {
    font-size: 20px;
  }
`;

export const SectionBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  align-self: stretch;
`;

const AboutRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media (min-width: 1024px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

export const SectionSubHeader = styled.h3`
  font-family: "Helvetica Neue";
  font-size: 32px;
  font-style: normal;
  font-weight: 500;
  line-height: 120%;
  text-transform: capitalize;

  @media (min-width: 1024px) {
    font-size: 48px;
    line-height: 130%;
    max-width: 50%;
  }
`;

export const SectionContent = styled.div`
  font-family: "Helvetica Neue";
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 160%;
  max-width: 600px;
`;

const AboutLink = styled(Link)`
  display: inline-block;
  margin-top: 16px;
  color: #17352b;
  font-size: 15px;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 4px;
`;

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }
`;

const StatCard = styled.div`
  padding: 16px 12px 4px;
  border-top: 1px solid #17352b40;
  color: #20231f;

  h4 {
    color: #17352b;
    font-size: 28px;
    line-height: 1.2;
    margin: 0;
  }

  p {
    font-size: 14px;
    margin: 8px 0 0;
  }
`;

const About = () => {
  return (
    <PageSection bgcolor="#f2eee5" className="text-[#20231f]">
      <SectionHeaderWrapper>
        <SectionHeader>
          <span className="sectionNumber">02/</span> About Us
        </SectionHeader>
        <hr />
      </SectionHeaderWrapper>
      <SectionBody>
        {/* Title and Content Side-by-Side */}
        <AboutRow>
          <h3 className="max-w-xl font-serif text-4xl leading-tight text-[#17352b] lg:text-5xl">
            More Than a Painting Company
          </h3>
          <SectionContent>
            <p>
              Our skilled painters, carpenters, and operations team work with
              our clients to provide thoughtful improvements to properties
              throughout the Portland area.
            </p>
            <p className="mt-3">
              We prioritize communication, clear scopes, and quality
              workmanship. PPR focuses on protecting your property and
              preserving its character.
            </p>
            <AboutLink href="/about-us/green-and-safe">About Us</AboutLink>
          </SectionContent>
        </AboutRow>

        <div className="grid gap-3 lg:grid-cols-[1.85fr_1fr]" aria-label="Exterior and deck photos">
          <picture className="relative block aspect-[5/4] overflow-hidden rounded-sm lg:aspect-auto">
            <source media="(max-width: 767px)" srcSet="/home/red-house-720.webp" />
            <Image
              src="/home/red-house-1440.webp"
              alt="Red house with cream trim and an enclosed front porch"
              fill
              unoptimized
              className="object-cover"
            />
          </picture>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
            <div className="relative aspect-[9/8] overflow-hidden rounded-sm lg:aspect-[17/10]">
              <Image
                src="/home/cedar-deck.webp"
                alt="Wood deck with broad steps and a built-in bench"
                fill
                unoptimized
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[9/8] overflow-hidden rounded-sm lg:aspect-[17/10]">
              <Image
                src="/home/blue-house.webp"
                alt="Narrow blue house with white trim and dark front steps"
                fill
                unoptimized
                className="object-cover object-[center_36%]"
              />
            </div>
          </div>
        </div>

        <StatsContainer>
          <StatCard>
            <h4 className="font-serif">20+ Years</h4>
            <p>
              <strong>Serving the Greater Portland area</strong> since 2004.
            </p>
          </StatCard>

          <StatCard>
            <h4 className="font-serif"><a className="underline-offset-4 hover:underline" rel="noreferrer" target="_blank" href="https://www.google.com/search?q=portland+painting+and+restoration&sca_esv=b597786ab811f977&sxsrf=AHTn8zoUbfzoLwGy0NWYQQ8Dc1RyfHJ1WA%3A1741233750133&ei=Vh7JZ6XmB-2w0PEPtci5UA&ved=0ahUKEwil6ZaZyfSLAxVtGDQIHTVkDgoQ4dUDCBA&uact=5&oq=portland+painting+and+restoration&gs_lp=Egxnd3Mtd2l6LXNlcnAiIXBvcnRsYW5kIHBhaW50aW5nIGFuZCByZXN0b3JhdGlvbjIOEC4YgAQYxwEYjgUYrwEyBhAAGBYYHjIGEAAYFhgeMgYQABgWGB4yBhAAGBYYHjICECYyCxAAGIAEGIYDGIoFMgsQABiABBiGAxiKBTIdEC4YgAQYxwEYjgUYrwEYlwUY3AQY3gQY4ATYAQJIiWBQ5g5Y6F5wCXgBkAEAmAGGAaAB5yCqAQQ0NS42uAEDyAEA-AEBmAI8oAK9IqgCEsICChAAGLADGNYEGEfCAg0QABiABBiwAxhDGIoFwgIZEC4YgAQYsAMY0QMYQxjHARjIAxiKBdgBAcICCBAAGIAEGLEDwgINEAAYgAQYsQMYQxiKBcICBRAAGIAEwgIQEAAYgAQYsQMYQxiDARiKBcICChAAGIAEGEMYigXCAgsQABiABBixAxiDAcICChAjGIAEGCcYigXCAhEQLhiABBixAxjRAxiDARjHAcICFhAuGIAEGLEDGNEDGEMYgwEYxwEYigXCAgsQLhiABBjRAxjHAcICBxAjGCcY6gLCAhMQABiABBhDGLQCGIoFGOoC2AECwgIcEC4YgAQY0QMYQxi0AhjHARjIAxiKBRjqAtgBAsICCxAAGIAEGJECGIoFwgIOEC4YgAQYsQMY0QMYxwHCAgQQIxgnwgITEC4YgAQYsQMY0QMYQxjHARiKBcICCxAuGIAEGLEDGIMBwgIPECMYgAQYJxiKBRhGGIACwgIREC4YgAQYkQIY0QMYxwEYigXCAhoQLhiABBiRAhjHARiYBRiZBRiKBRiOBRivAcICGRAAGIAEGIoFGEYYgAIYlwUYjAUY3QTYAQLCAhMQLhiABBhDGMcBGIoFGI4FGK8BwgIQEC4YgAQYsQMYQxiDARiKBcICBxAjGLACGCfCAgcQABiABBgNwgIQEC4YgAQYxwEYDRiOBRivAcICDRAuGIAEGNEDGMcBGA3CAgUQABjvBcICCBAAGIAEGKIEwgIFECEYoAHCAgUQIRifBZgDA_EF5HAw8-GxSNmIBgGQBgy6BgQIARgIugYGCAIQARgBkgcENTIuOKAHuvUE&sclient=gws-wiz-serp#lrd=0x54950a75b4ff066f:0x30fff5ed243d204f,1,,,,">Highly Rated</a></h4>
            <p>
              <strong>Google Rated 4.9 Stars</strong> by our satisfied
              customers.
            </p>
          </StatCard>

          <StatCard>
            <h4 className="font-serif">2500+ Projects</h4>
            <p>
              <strong>Completed Projects</strong> that transformed homes, HOAs,
              and businesses.
            </p>
          </StatCard>
        </StatsContainer>
      </SectionBody>
    </PageSection>
  );
};

export default About;

// <br />
// <p>
//   From the first consultation with our estimator to the final
//   walk-through with our project manager, we ensure every phase of the
//   project is handled with care and precision. Our office staff is
//   always available to provide support and keep communication seamless
//   throughout the process.
// </p>
// <br />
// <p>
//   As a licensed, bonded, and insured lead-safe contractor in both
//   Oregon and Washington, Portland Painting and Restoration meets all
//   OSHA safety standards and exceeds PDCA guidelines. Trusted by
//   general contractors but available directly to you, we offer a direct
//   path to quality workmanship—saving you time and money while
//   delivering exceptional results.
// </p>
