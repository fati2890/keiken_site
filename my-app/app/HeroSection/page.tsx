// app/components/HeroSection.tsx
import Image from "next/image";
import Link from "next/link";
import type { HeroSectionProps } from "../Type/types";

export function HeroSection({
  theme,
  heading,
  cta,
  image,
  logo,
  author,
  publishedAt,
  darken = false,
}: Readonly<HeroSectionProps>) {
  
  const publishedText = publishedAt
    ? new Date(publishedAt).toLocaleDateString("fr-FR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <section className="hero">
      {/* Background */}
      <div className="hero__background">
        <Image
          src={ "/hero2.jpg"}
          alt={image?.alternativeText || "No alternative text provided"}
          className="hero__background-image"
          width={1920}
          height={1080}
          priority
        />
        {darken && <div className="hero__background__overlay" />}
      </div>

      {/* Heading */}
      <div className={`hero__heading hero__heading--${theme}`}>
        <h1>{heading}</h1>
        {author && <p className="hero__author">{author}</p>}
        {publishedText && <p className="hero__published-at">{publishedText}</p>}
      </div>

      {/* CTA */}
      {cta && cta.text && cta.href && (
        <button className={`btn btn--medium btn--${theme}`}>
          <Link href={cta.href} target={cta.isExternal ? "_blank" : "_self"}>
            {cta.text}
          </Link>
        </button>
      )}

      {/* Logo optionnel */}
      {logo?.image?.url && (
        <Image
          src={logo.image.url}
          alt={logo.image.alternativeText || "No alternative text provided"}
          className={`hero__logo hero__logo--${theme}`}
          width={120}
          height={120}
        />
      )}
    </section>
  );
}
