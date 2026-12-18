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

const teamBios: Record<string, string> = {
  "varsha-s-kumar":
    "With 20 years of experience as an interior designer and founder, she has established herself as a visionary in the field of interior design. Her journey began with a passion for creating spaces that are both beautiful and functional, and over the years, she has refined her expertise across a diverse range of projects. As a founder, she has led her team with a commitment to innovation and excellence, always staying ahead of industry trends and incorporating the latest technologies into her designs.",
  "bipul-k-singh":
    "With 27 years of experience in architecture, he has refined his skills across a diverse range of projects, from residential and commercial buildings to complex institutional designs. His approach is marked by a commitment to sustainability, thoughtful design solutions, and a deep understanding of clients' needs and aspirations.",
  "ratnesh-rai":
    "With 8 years of experience as a 3D visualizer, he has developed strong expertise in bringing architectural and interior designs to life through detailed and realistic visualizations. His journey in the field began with a passion for creating immersive and accurate 3D representations that help clients and stakeholders visualize concepts with clarity and precision.",
  "sakshi-tiwari":
    "With 5 years of experience as a 2D designer, she has cultivated a strong foundation in creating compelling visual content that effectively communicates ideas and engages audiences. Her journey in design began with a passion for graphic arts, and over the years, she has honed her skills in various aspects of 2D design, including branding, illustration, and layout design.",
  anurag:
    "As a 3D visualizer, he turns plans and mood boards into lifelike renders that let clients walk through a space before a single wall goes up. With a keen eye for lighting, materials, and composition, he works closely with the design team to refine every detail, so clients can make confident decisions early in the project.",
  somraj:
    "As a designer, he brings fresh ideas and careful attention to detail to every project. From space planning and material selection to working drawings, he helps translate each client's vision into practical, well-resolved designs, working hand in hand with the architects and visualizers to keep every concept true to its intent.",
  "devendra-choudhary":
    "As our site supervisor, he is the bridge between the drawing board and the finished space. He coordinates contractors, craftsmen, and material deliveries on site, keeps a close watch on quality and timelines, and makes sure every detail is executed exactly as designed, so what our clients approve is what gets built.",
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
  team: {
    ...homeContent.team,
    heading: "Our Core Team",
    members: homeContent.team.members.map((member) => ({
      ...member,
      bio: teamBios[member.slug],
    })),
  },
  finalCta: homeContent.finalCta,
  footer: homeContent.footer,
};
