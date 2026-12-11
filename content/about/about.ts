import type { NavigationItem } from "@/content/content";
import { homeContent } from "@/content/content";

export type AboutHeroContent = {
  eyebrow: string;
  heading: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  scrollLabel: string;
};

export type AboutStoryContent = {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
  statement: string;
};

export type AboutPageContent = {
  meta: {
    title: string;
    description: string;
  };
  brand: typeof homeContent.brand;
  navigation: NavigationItem[];
  ctaLabel: string;
  hero: AboutHeroContent;
  story: AboutStoryContent;
  team: typeof homeContent.team;
  finalCta: typeof homeContent.finalCta;
  footer: typeof homeContent.footer;
};

export const aboutPageContent: AboutPageContent = {
  meta: {
    title: "About Us | Vision Interiors",
    description:
      "Vision Interiors is a Noida architecture and interior design company with 17+ years of experience in residential, hotel and banquet, and commercial projects.",
  },
  brand: homeContent.brand,
  navigation: homeContent.navigation,
  ctaLabel: homeContent.ctaLabel,
  hero: {
    eyebrow: "The Studio",
    heading: "Transforming Spaces Into Beautiful, Functional Environments",
    description:
      "Vision Interiors is an architecture and interior design company in Noida, creating spaces that reflect the unique style and needs of every client.",
    imageUrl: "/projects/villa-exterior/00-villa-exterior.jpg",
    imageAlt: "Villa exterior designed by Vision Interiors.",
    scrollLabel: "Discover Our Story",
  },
  story: {
    eyebrow: "Who We Are",
    heading: "Meticulous Attention To Detail, Unwavering Creativity",
    paragraphs: [
      "We are driven by a vision of meticulous attention to detail and an unwavering commitment to creativity. With 17+ years of experience, our expertise spans hotels and banquets, residential and commercial projects, ensuring each space we design reflects the unique essence and aspirations of our clients.",
      "Our goal is to transform spaces into beautiful, functional environments that reflect the unique style and needs of our clients. We are committed to delivering innovative design solutions that inspire and enhance quality, with a focus on sustainability and cutting-edge trends.",
      "As a turnkey interior design and architecture studio, our team of architects, interior designers, project engineers, and skilled workers excels in time management, material management, and people management. Having worked with commercial and government bodies, we provide exceptional service and craftsmanship.",
    ],
    imageUrl: "/projects/living-rooms-collection-one/00-living-rooms-collection-one.jpg",
    imageAlt: "Living room interior designed by Vision Interiors.",
    imageCaption: "17+ years, 500+ finished projects.",
    statement:
      "Whether transforming a cosy home or a bustling commercial space, we strive to create environments that inspire and delight.",
  },
  team: homeContent.team,
  finalCta: homeContent.finalCta,
  footer: homeContent.footer,
};
