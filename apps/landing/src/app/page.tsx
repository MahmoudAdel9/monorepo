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
import { defaultContent, type LandingPageContent } from "@landing/ui/server";

// In production, fetch from your API
async function getContent(): Promise<LandingPageContent> {
  // Try to fetch from the builder API (if running)
  try {
    const res = await fetch("http://localhost:3001/api/content", {
      next: { revalidate: 10 }, // Revalidate every 10 seconds
    });
    if (res.ok) {
      const contentType = res.headers.get("content-type");
      if (contentType?.includes("application/json")) {
        return await res.json();
      }
    }
  } catch {
    // API not available, use default content
  }
  return defaultContent;
}

export default async function Home() {
  const content = await getContent();

  return (
    <main>
      <Hero content={content.hero} />
      <Features content={content.features} />
      <About content={content.about} />
      <Services content={content.services} />
      <Testimonials content={content.testimonials} />
      <Pricing content={content.pricing} />
      <Contact content={content.contact} />
      <Footer content={content.footer} />
    </main>
  );
}
