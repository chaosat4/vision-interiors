import type { FeaturedWorksContent } from "@/lib/projects";

export type NavigationItem = {
  label: string;
  href: string;
};

export type HeroStat = {
  score: string;
  label: string;
  detail: string;
  href: string;
};

export type ProcessStep = {
  slug: string;
  label: string;
  title: string;
  summary: string;
  detail: string;
  metric: string;
  imageUrl: string;
};

export type ProcessContent = {
  eyebrow: string;
  heading: string;
  description: string;
  imageUrl: string;
  steps: ProcessStep[];
};

export type AboutShowcaseImage = {
  slug: string;
  imageUrl: string;
  alt: string;
};

export type AboutContent = {
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  images: AboutShowcaseImage[];
};

export type TeamMember = {
  slug: string;
  role: string;
  name: string;
  imageUrl: string;
  imageAlt: string;
  /** Optional longer introduction, shown where the team section displays bios (About page). */
  bio?: string;
};

export type TeamContent = {
  eyebrow: string;
  heading: string;
  description: string;
  members: TeamMember[];
};

export type TestimonialItem = {
  slug: string;
  clientName: string;
  projectName: string;
  role: string;
  quotePrimary: string;
  quoteSecondary: string;
  projectImageUrl: string;
  projectImageAlt: string;
};

export type TestimonialsContent = {
  heading: string;
  items: TestimonialItem[];
};

export type CtaContent = {
  eyebrow: string;
  heading: string;
  description: string;
  label: string;
  href: string;
};

export type FooterLink = {
  label: string;
  href: string;
};

export type FooterContent = {
  imageUrl: string;
  imageAlt: string;
  navigationHeading: string;
  navigationLinks: FooterLink[];
  infoHeading: string;
  infoLines: string[];
  legalLinks: FooterLink[];
  socialLinks: FooterLink[];
  copyright: string;
  statusText: string;
};

export type HomeBaseContent = {
  brand: {
    topLine: string;
    bottomLine: string;
  };
  navigation: NavigationItem[];
  ctaLabel: string;
  hero: {
    headlines: string[];
    subheading: string;
    description: string;
    videoUrl: string;
    posterUrl: string;
  };
  process: ProcessContent;
  about: AboutContent;
  team: TeamContent;
  testimonials: TestimonialsContent;
  finalCta: CtaContent;
  footer: FooterContent;
  stat: HeroStat;
};

export type HomeContent = HomeBaseContent & {
  featuredWorks: FeaturedWorksContent;
};

export const homeContent: HomeBaseContent = {
  brand: {
    topLine: "VISION",
    bottomLine: "INTERIORS",
  },
  navigation: [
    { label: "About Us", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Gallery", href: "/gallery" },
  ],
  ctaLabel: "Contact Us",
  hero: {
    headlines: [
      "Designing Spaces That Shape Life",
      "Where Spaces Become Statements",
      "Building Environments That Inspire",
      "Spaces That Define Experience",
      "Beyond Interiors. Beyond Boundaries.",
      "Where Life and Work Find Balance",
      "Built for Living. Designed for Growth.",
      "Architecture That Feels Personal",
      "Crafted Interiors, Lasting Impact",
      "Design for Living and Work",
    ],
    subheading: "Architecture + Interior Design Studio",
    description:
      "A turnkey design firm for homes, hotels and banquets, and commercial spaces, with 17+ years of experience.",
    videoUrl: "/hero-bg.mp4",
    posterUrl: "/projects/rooftop-restaurant/00-rooftop-restaurant.jpg",
  },
  process: {
    eyebrow: "Our Process",
    heading: "A Clear Path From Vision to Final Space",
    description:
      "As a turnkey architecture and interior design studio, we keep design, material sourcing, and site execution in one team, so what you approve is what gets built.",
    imageUrl: "/projects/banquet-hall-one/00-banquet-hall-one.jpg",
    steps: [
      {
        slug: "meet-and-agree",
        label: "01",
        title: "Meet & Agree",
        summary: "We start by listening to your needs, taste, and budget.",
        detail:
          "We meet to understand the space, how it will be used, and what you want it to feel like, then agree the scope and timeline before design begins.",
        metric: "Brief + Scope",
        imageUrl: "/projects/living-rooms-collection-two/00-living-rooms-collection-two.jpg",
      },
      {
        slug: "idea-and-concept",
        label: "02",
        title: "Idea & Concept",
        summary: "A clear concept for palette, materials, and layout.",
        detail:
          "Our designers translate the brief into a concept with mood, materials, and early layouts, so you can react to real ideas rather than abstractions.",
        metric: "Concept Direction",
        imageUrl: "/projects/bedrooms-collection-one/00-bedrooms-collection-one.jpg",
      },
      {
        slug: "design-and-create",
        label: "03",
        title: "Design & Create",
        summary: "Detailed 2D drawings and realistic 3D visuals.",
        detail:
          "We develop working drawings, 3D visualisations, and material selections in detail, so every finish, fixture, and joinery piece is decided before work starts.",
        metric: "2D + 3D Design",
        imageUrl: "/projects/isometric-floor-plans/00-isometric-floor-plans.jpg",
      },
      {
        slug: "build-and-install",
        label: "04",
        title: "Build & Install",
        summary: "Our engineers and craftspeople deliver on site.",
        detail:
          "Architects, project engineers, and skilled workers manage time, materials, and people on site, protecting the design intent through to handover.",
        metric: "Turnkey Execution",
        imageUrl: "/projects/restaurant-one/00-restaurant-one.jpg",
      },
    ],
  },
  about: {
    eyebrow: "About Vision Interiors",
    heading:
      "Meticulous Attention To Detail And An Unwavering Commitment To Creativity",
    description:
      "With 17+ years of experience across hotels and banquets, residential, and commercial projects, we design spaces that reflect the unique essence and aspirations of our clients. Whether transforming a cosy home or a bustling commercial space, we create environments that inspire and delight.",
    ctaLabel: "Learn More About Us",
    ctaHref: "/about",
    images: [
      {
        slug: "about-left",
        imageUrl: "/projects/villa-exterior/00-villa-exterior.jpg",
        alt: "Villa exterior designed by Vision Interiors.",
      },
      {
        slug: "about-center",
        imageUrl: "/projects/rooftop-restaurant/00-rooftop-restaurant.jpg",
        alt: "Rooftop restaurant interior designed by Vision Interiors.",
      },
      {
        slug: "about-right",
        imageUrl: "/projects/living-rooms-collection-one/00-living-rooms-collection-one.jpg",
        alt: "Living room designed by Vision Interiors.",
      },
    ],
  },
  team: {
    eyebrow: "Meet The Team",
    heading: "Meet The Team Behind The Vision",
    description:
      "Architects, interior designers, project engineers, and visualisers working as one turnkey team, from first sketch to final handover.",
    members: [
      {
        slug: "varsha-s-kumar",
        role: "CEO & Founder",
        name: "Varsha S. Kumar",
        imageUrl: "/team/varsha-s-kumar.jpg",
        imageAlt: "Portrait of CEO and founder Varsha S. Kumar.",
      },
      {
        slug: "bipul-k-singh",
        role: "Chief Architect",
        name: "Bipul K. Singh",
        imageUrl: "/team/bipul-k-singh.jpg",
        imageAlt: "Portrait of chief architect Bipul K. Singh.",
      },
      {
        slug: "ratnesh-rai",
        role: "3D Visualizer",
        name: "Ratnesh Rai",
        imageUrl: "/team/ratnesh-rai.jpg",
        imageAlt: "Portrait of 3D visualizer Ratnesh Rai.",
      },
      {
        slug: "sakshi-tiwari",
        role: "2D Designer",
        name: "Sakshi Tiwari",
        imageUrl: "/team/sakshi-tiwari.jpg",
        imageAlt: "Portrait of 2D designer Sakshi Tiwari.",
      },
      {
        slug: "anurag",
        role: "3D Visualizer",
        name: "Anurag",
        imageUrl: "/team/anurag.jpg",
        imageAlt: "Portrait of 3D visualizer Anurag.",
      },
      {
        slug: "somraj",
        role: "Designer",
        name: "Somraj",
        imageUrl: "/team/somraj.jpg",
        imageAlt: "Portrait of designer Somraj.",
      },
      {
        slug: "devendra-choudhary",
        role: "Site Supervisor",
        name: "Devendra Choudhary",
        imageUrl: "/team/devendra-choudhary.jpg",
        imageAlt: "Portrait of site supervisor Devendra Choudhary.",
      },
    ],
  },
  testimonials: {
    heading: "Hear from our clients",
    items: [
      {
        slug: "ruby-tripathi",
        clientName: "Ruby Tripathi",
        projectName: "Google Review",
        role: "Client",
        quotePrimary:
          "Choosing Vision Interior was the best decision I made for my home renovation. They stayed within my budget, delivered on time, and the results were phenomenal.",
        quoteSecondary:
          "The team was approachable, and they took care of every little detail. I would highly recommend them to anyone looking for top- notch interior design services.",
        projectImageUrl: "/projects/living-rooms-collection-one/00-living-rooms-collection-one.jpg",
        projectImageAlt: "Living room interior by Vision Interiors.",
      },
      {
        slug: "arshad",
        clientName: "Arshad",
        projectName: "Google Review",
        role: "Client",
        quotePrimary:
          "I am beyond impressed with Vision Interiors! They turned our ideas into a beautifully designed reality.",
        quoteSecondary:
          "Their expertise in hotel and resort interiors, combined with their exceptional landscaping work, sets them apart from others. Fantastic service, creative team, and timely delivery—what more could you ask for?",
        projectImageUrl: "/projects/rooftop-restaurant/00-rooftop-restaurant.jpg",
        projectImageAlt: "Rooftop restaurant interior by Vision Interiors.",
      },
      {
        slug: "harsh-srivastava",
        clientName: "Harsh Srivastava",
        projectName: "Google Review",
        role: "Client",
        quotePrimary:
          "Working with Vision Interiors was an absolute pleasure! Their team is incredibly talented and transformed our resort into a masterpiece.",
        quoteSecondary:
          "The landscaping ideas were innovative, and the interiors radiate elegance. Highly recommend their services for creative and quality designs!",
        projectImageUrl: "/projects/resort-two/00-resort-two.jpg",
        projectImageAlt: "Resort designed by Vision Interiors.",
      },
      {
        slug: "lalit-vijay-singh",
        clientName: "Lalit Vijay Singh",
        projectName: "Google Review",
        role: "Client",
        quotePrimary:
          "Vision Interiors is simply amazing! Their team took the time to understand our requirements and delivered designs that were both innovative and practical.",
        quoteSecondary:
          "The home interiors and outdoor spaces have received endless compliments. Highly recommended for anyone looking for top-notch interior and landscaping solutions in Noida & NCR!",
        projectImageUrl: "/projects/living-rooms-collection-two/00-living-rooms-collection-two.jpg",
        projectImageAlt: "Home interior by Vision Interiors.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Begin Your Project",
    heading: "Let's Make Something Remarkable Together",
    description:
      "Share your vision and we'll map the spatial direction, material language, and execution pathway into one cohesive design journey.",
    label: "Let's Start Today",
    href: "/contact",
  },
  footer: {
    imageUrl: "/projects/banquet-hall-two/00-banquet-hall-two.jpg",
    imageAlt: "Banquet hall interior designed by Vision Interiors.",
    navigationHeading: "Navigation",
    navigationLinks: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Projects", href: "/projects" },
      { label: "Gallery", href: "/gallery" },
      { label: "Contact Us", href: "/contact" },
    ],
    infoHeading: "Info",
    infoLines: [
      "C-104, Block A, Sector 43, Noida, Uttar Pradesh 201303",
      "info@visioninteriors.org.in",
      "+91 87799 11603",
      "Monday to Saturday, 10:00am - 6:00pm",
    ],
    legalLinks: [],
    socialLinks: [
      { label: "Instagram", href: "https://www.instagram.com/visioninteriors_studio/" },
      { label: "Facebook", href: "https://www.facebook.com/people/Vision-Interiors/100084931483324/" },
      { label: "Google Reviews", href: "https://share.google/vwGV4SNyOfB63Rk69" },
    ],
    copyright: "© 2026 Vision Interiors",
    statusText: "Noida, India",
  },
  stat: {
    score: "4.6",
    label: "Excellent",
    detail: "Based on 19 Google reviews",
    href: "https://share.google/vwGV4SNyOfB63Rk69",
  },
};
