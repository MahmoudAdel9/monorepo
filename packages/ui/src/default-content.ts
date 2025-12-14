import type { LandingPageContent } from "./types";

export const defaultContent: LandingPageContent = {
  hero: {
    title: "Build Something Amazing Today",
    description:
      "Transform your ideas into reality with our cutting-edge solutions. We help businesses grow and succeed in the digital world.",
    backgroundImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80",
    ctaText: "Get Started",
    ctaLink: "#contact",
  },
  features: {
    title: "Why Choose Us",
    subtitle: "We provide everything you need to build and scale your business",
    features: [
      {
        id: "f1",
        icon: "🚀",
        title: "Lightning Fast",
        description:
          "Our optimized solutions ensure your applications load instantly and perform flawlessly.",
      },
      {
        id: "f2",
        icon: "🔒",
        title: "Secure by Default",
        description:
          "Enterprise-grade security built into every layer of our platform.",
      },
      {
        id: "f3",
        icon: "📱",
        title: "Responsive Design",
        description:
          "Beautiful experiences across all devices, from mobile to desktop.",
      },
      {
        id: "f4",
        icon: "🔧",
        title: "Easy Integration",
        description:
          "Seamlessly connect with your existing tools and workflows.",
      },
    ],
  },
  about: {
    title: "About Our Company",
    description:
      "We are a team of passionate developers and designers dedicated to creating exceptional digital experiences. With over a decade of experience, we've helped hundreds of businesses achieve their goals through innovative technology solutions.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
    stats: [
      { id: "s1", value: "500+", label: "Projects Completed" },
      { id: "s2", value: "150+", label: "Happy Clients" },
      { id: "s3", value: "10+", label: "Years Experience" },
    ],
  },
  services: {
    title: "Our Services",
    subtitle: "Comprehensive solutions tailored to your needs",
    services: [
      {
        id: "sv1",
        icon: "💻",
        title: "Web Development",
        description:
          "Custom websites and web applications built with modern technologies.",
      },
      {
        id: "sv2",
        icon: "📱",
        title: "Mobile Apps",
        description:
          "Native and cross-platform mobile applications for iOS and Android.",
      },
      {
        id: "sv3",
        icon: "☁️",
        title: "Cloud Solutions",
        description:
          "Scalable cloud infrastructure and deployment solutions.",
      },
      {
        id: "sv4",
        icon: "🎨",
        title: "UI/UX Design",
        description:
          "Beautiful, intuitive interfaces that users love.",
      },
    ],
  },
  testimonials: {
    title: "What Our Clients Say",
    testimonials: [
      {
        id: "t1",
        quote:
          "Working with this team was an absolute pleasure. They delivered beyond our expectations and on time.",
        author: "Sarah Johnson",
        role: "CEO, TechStart",
        avatar: "https://i.pravatar.cc/150?img=1",
      },
      {
        id: "t2",
        quote:
          "The attention to detail and quality of work is outstanding. Highly recommended for any project.",
        author: "Michael Chen",
        role: "CTO, InnovateCo",
        avatar: "https://i.pravatar.cc/150?img=2",
      },
      {
        id: "t3",
        quote:
          "They transformed our vision into a beautiful, functional product. Couldn't be happier!",
        author: "Emily Davis",
        role: "Founder, DesignHub",
        avatar: "https://i.pravatar.cc/150?img=3",
      },
    ],
  },
  pricing: {
    title: "Simple, Transparent Pricing",
    subtitle: "Choose the plan that works best for you",
    plans: [
      {
        id: "p1",
        name: "Starter",
        price: "$29",
        period: "/month",
        features: [
          "Up to 5 projects",
          "Basic analytics",
          "24/7 support",
          "1GB storage",
        ],
      },
      {
        id: "p2",
        name: "Professional",
        price: "$79",
        period: "/month",
        features: [
          "Unlimited projects",
          "Advanced analytics",
          "Priority support",
          "10GB storage",
          "Custom integrations",
        ],
        highlighted: true,
      },
      {
        id: "p3",
        name: "Enterprise",
        price: "$199",
        period: "/month",
        features: [
          "Everything in Pro",
          "Dedicated manager",
          "SLA guarantee",
          "Unlimited storage",
          "Custom development",
        ],
      },
    ],
  },
  contact: {
    title: "Get In Touch",
    subtitle: "Have a project in mind? Let's talk about it.",
    email: "hello@company.com",
    phone: "+1 (555) 123-4567",
    address: "123 Business Ave, Suite 100, San Francisco, CA 94107",
  },
  footer: {
    companyName: "Company",
    description:
      "Building exceptional digital experiences since 2014. We help businesses grow through innovative technology solutions.",
    links: [
      { id: "l1", label: "Home", url: "#" },
      { id: "l2", label: "Features", url: "#features" },
      { id: "l3", label: "Pricing", url: "#pricing" },
      { id: "l4", label: "Contact", url: "#contact" },
    ],
    socialLinks: [
      { id: "sl1", platform: "twitter", url: "#" },
      { id: "sl2", platform: "linkedin", url: "#" },
      { id: "sl3", platform: "github", url: "#" },
    ],
  },
};
