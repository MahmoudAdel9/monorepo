import { ComponentType } from "react";

// =============================================================================
// ADAPTER TYPES - Allow Next.js optimizations to be injected
// =============================================================================

/**
 * Image adapter props - compatible with both <img> and next/image
 */
export interface ImageAdapterProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
  style?: React.CSSProperties;
  priority?: boolean;
}

/**
 * Default image component (standard <img>)
 * Next.js app will override this with next/image
 */
export type ImageComponent = ComponentType<ImageAdapterProps>;

/**
 * Adapter context for framework-specific components
 */
export interface AdapterConfig {
  Image: ImageComponent;
  fontClassName?: string;
}

// =============================================================================
// SECTION CONTENT TYPES
// =============================================================================

export interface HeroContent {
  title: string;
  description: string;
  backgroundImage: string;
  ctaText?: string;
  ctaLink?: string;
}

export interface FeaturesContent {
  title: string;
  subtitle: string;
  features: Array<{
    id: string;
    icon: string;
    title: string;
    description: string;
  }>;
}

export interface AboutContent {
  title: string;
  description: string;
  image: string;
  stats: Array<{
    id: string;
    value: string;
    label: string;
  }>;
}

export interface ServicesContent {
  title: string;
  subtitle: string;
  services: Array<{
    id: string;
    title: string;
    description: string;
    icon: string;
  }>;
}

export interface TestimonialsContent {
  title: string;
  testimonials: Array<{
    id: string;
    quote: string;
    author: string;
    role: string;
    avatar: string;
  }>;
}

export interface PricingContent {
  title: string;
  subtitle: string;
  plans: Array<{
    id: string;
    name: string;
    price: string;
    period: string;
    features: string[];
    highlighted?: boolean;
  }>;
}

export interface ContactContent {
  title: string;
  subtitle: string;
  email: string;
  phone: string;
  address: string;
}

export interface FooterContent {
  companyName: string;
  description: string;
  links: Array<{
    id: string;
    label: string;
    url: string;
  }>;
  socialLinks: Array<{
    id: string;
    platform: string;
    url: string;
  }>;
}

// =============================================================================
// FULL PAGE CONTENT
// =============================================================================

export interface LandingPageContent {
  hero: HeroContent;
  features: FeaturesContent;
  about: AboutContent;
  services: ServicesContent;
  testimonials: TestimonialsContent;
  pricing: PricingContent;
  contact: ContactContent;
  footer: FooterContent;
}

export type SectionName = keyof LandingPageContent;
