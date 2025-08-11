// components/ExempleCard.tsx
'use client';
import { Card, Box, Flex, Text } from "@radix-ui/themes";
import Image from "next/image";
import { FaceIcon, ImageIcon, SunIcon } from "@radix-ui/react-icons"


interface ExempleCardProps {
  name: string;
  role: string;
  description: string;
  iconUrl?: string;      // <- depuis Strapi (media)
  ctaLabel?: string;
  ctaUrl?: string;
  newTab?: boolean;
}

export default function ExempleCard({
  name,
  role,
  description,
  iconUrl,
  ctaLabel = "Learn more",
  ctaUrl = "https://vercel.com/new",
  newTab = true,
}: ExempleCardProps) {
  return (
    <Box
      maxWidth="1100px"
      className="rounded-lg border border-solid border-black/[.08]
       dark:border-white/[.145] transition-colors flex flex-col items-center
       justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent
       font-medium text-sm sm:text-base h-60 w-[350px] px-6 py-6"
    >
      <div className="mb-4 flex items-center justify-center">
        {iconUrl ? (
          <Image
            src={iconUrl}
            alt={`${name} icon`}
            width={24}
            height={24}
            aria-hidden
          />
        ) : (
          <SunIcon className="w-6 h-6" />
        )}
      </div>

      <Box className="text-center">
        <Text as="div" size="7" weight="bold">{name}</Text>
        <Text as="div" size="1">{role}</Text>
      </Box>

      <Box className="text-center">
        <Text size="1" className="text-xs opacity-70">{description}</Text>
      </Box>

      <a
        className="mt-3 rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-5 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-10 px-3 sm:px-5 sm:w-auto"
        href={ctaUrl}
        target={newTab ? "_blank" : "_self"}
        rel={newTab ? "noopener noreferrer" : undefined}
      >
        <FaceIcon className="w-5 h-5" />
        {ctaLabel}
      </a>
    </Box>
  );
}