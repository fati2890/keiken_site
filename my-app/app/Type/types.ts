// type.tsx

export interface LinkProps {
  id?: number;                // optionnel (Decap n'ajoute pas forcément d'id)
  text: string;
  href: string;
  isExternal?: boolean;       // optionnel (par défaut false)
}

export interface ImageProps {
  id?: number;                // optionnel
  documentId?: string;        // optionnel (utile surtout avec Strapi)
  url: string;                // ex: "/images/hero.jpg" (depuis /public)
  alternativeText?: string;   // optionnel
}

export interface LogoProps {
  logoText?: string;          // optionnel
  image: ImageProps;
}

type ComponentType = "blocks.hero-section" | "blocks.info-block";

interface Base<
  T extends ComponentType,
  D extends object = Record<string, unknown>
> {
  id?: number;                // optionnel pour Decap
  __component?: T;
  documentId?: string;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
  data?: D;
}

export type Block = HeroSectionProps | InfoBlockProps;

export interface HeroSectionProps extends Base<"blocks.hero-section"> {
  theme: "turquoise" | "orange";
  heading: string;
  image: ImageProps;
  cta?: LinkProps;
  logo?: LogoProps;
  author?: string;
  darken?: boolean;           // overlay sombre sur l'image
  publishedAt?: string;       // si tu veux l'afficher
}

export interface InfoBlockProps extends Base<"blocks.info-block"> {
  theme: "turquoise" | "orange";
  reversed?: boolean;
  headline: string;
  content: string;   // markdown ou texte
  image?: ImageProps; // ⬅️ optionnel maintenant
  cta?: LinkProps;
}

