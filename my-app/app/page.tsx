// app/page.tsx
import { HeroSection } from "./HeroSection/page";
import type { HeroSectionProps } from "./Type/types";

export default function Home() {
  const rawTheme: string = "turquoise"; // (ou depuis Decap: home.hero?.theme)

  // on contraint à l’union de littéraux
  const theme: HeroSectionProps["theme"] =
    rawTheme === "orange" ? "orange" : "turquoise";

  const hero: HeroSectionProps = {
    theme,
    heading: "Bienvenue sur Keiken",
    cta: { text: "Découvrir", href: "/about", isExternal: false },
    image: { url: "/hero2.jpg", alternativeText: "Hero background" },
    logo: { image: { url: "/logos/keiken2.png", alternativeText: "Keiken logo" } },
    author: "",
    publishedAt: "",
    darken: true,
  };

  return <HeroSection {...hero} />;
}
