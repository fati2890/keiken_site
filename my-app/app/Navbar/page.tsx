import { Flex,Button } from "@radix-ui/themes";
import Link from "next/link";

type NavbarLink = {
  id: number;
  label: string;
  url: string;
  newTab: boolean;
  isButton: boolean;
  order: number;
};

async function getNavbarLinks(): Promise<NavbarLink[]> {
  const res = await fetch("http://localhost:1337/api/navbar-links?sort=order:asc", {
    cache: "no-store",
  });
  const json = await res.json();
  return json.data as NavbarLink[];
}

export default async function Navbar() {
  const links = await getNavbarLinks();

  return (
    <nav className="w-full bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-4">
        {/* Logo */}
        <div className="antialiased text-3xl font-extrabold text-blue-600">
          keiken
        </div>

        <ul className="flex gap-6 items-center">
          {links.map((link) => (
            <li key={link.id}>
              {link.isButton ? (
                <Flex gap="3" align="center">
                  <Button
                    size="4"
                    color="indigo"
                    variant="outline"
                    className="px-24 py-12 text-3xl font-extrabold min-w-[300px] h-24 flex items-center justify-center"
                    asChild
                  >
                    <Link
                      href={link.url}
                      target={link.newTab ? "_blank" : "_self"}
                      rel={link.newTab ? "noopener noreferrer" : undefined}
                    >
                      {link.label}
                    </Link>
                  </Button>
                </Flex>
              ) : (
                <Link
                  href={link.url}
                  target={link.newTab ? "_blank" : "_self"}
                  rel={link.newTab ? "noopener noreferrer" : undefined}
                  className="text-black hover:text-blue-600 transition-colors"
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}