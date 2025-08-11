import Image from "next/image";



type FooterLink = {
  id: number;
  Label: string;
  URL: string;
  newTab: boolean;
  Icon: {
    url: string;
  }[];
};


async function getFooterLinks(): Promise<FooterLink[]> {
  const res = await fetch("http://localhost:1337/api/footer-links?populate=Icon", {
    cache: "no-store",
  });
  const json = await res.json();
  return json.data as FooterLink[];
}


export default async function Footer() {
  const links = await getFooterLinks();

  return (
    <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
      {links.map((item) => {
        const { Label, URL, newTab, Icon } = item;
        const iconUrl = Icon?.[0]?.url;

        return (
          <a
            key={item.id}
            className="flex items-center gap-2 hover:underline hover:underline-offset-4"
            href={URL}
            target={newTab ? "_blank" : "_self"}
            rel={newTab ? "noopener noreferrer" : undefined}
          >
            {iconUrl && (
              <Image
                aria-hidden
                src={`http://localhost:1337${iconUrl}`}
                alt={`${Label} icon`}
                width={16}
                height={16}
              />
            )}
            {Label}
          </a>
        );
      })}
    </footer>
  );
}
