import React from "react";
import {
  Hero,
  Features,
  About,
  Services,
  Testimonials,
  Pricing,
  Contact,
  Footer,
} from "@landing/ui/client";
import type { LandingPageContent, SectionName } from "@landing/ui/server";

interface PreviewProps {
  content: LandingPageContent;
  activeSection: SectionName;
}

export const Preview: React.FC<PreviewProps> = ({ content, activeSection }) => {
  // Scroll to active section when it changes
  React.useEffect(() => {
    const sectionId = `preview-${activeSection}`;
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [activeSection]);

  return (
    <div className="preview-content">
      <div id="preview-hero">
        <Hero content={content.hero} />
      </div>
      <div id="preview-features">
        <Features content={content.features} />
      </div>
      <div id="preview-about">
        <About content={content.about} />
      </div>
      <div id="preview-services">
        <Services content={content.services} />
      </div>
      <div id="preview-testimonials">
        <Testimonials content={content.testimonials} />
      </div>
      <div id="preview-pricing">
        <Pricing content={content.pricing} />
      </div>
      <div id="preview-contact">
        <Contact content={content.contact} />
      </div>
      <div id="preview-footer">
        <Footer content={content.footer} />
      </div>
    </div>
  );
};
