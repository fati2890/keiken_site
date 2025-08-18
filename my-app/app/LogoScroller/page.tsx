"use client";

const logos = [
  "/logos/microsoft_2.png",
  "/logos/adobe_2.png",
  "/logos/aws_2.png",
  "/logos/kong.png",
  "/logos/salesforce_2.png",
];

export default function LogoScroller() {
  return (
 <div className="bg-white py-6">
  <div className="relative overflow-hidden w-[500px] mx-auto">
    <div className="flex items-center gap-9 w-max animate-scroll-x">
      {[...logos, ...logos].map((src, i) => (
        <img
          key={i}
          src={src}
          alt=""
          className="h-12 w-auto object-contain"
        />
      ))}
    </div>
  </div>
</div>

  );
}
