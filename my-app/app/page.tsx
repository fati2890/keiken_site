import ExempleCard from "./card/page";
import Footer from "./Footer/page"; // adapte le chemin si besoin

type RawCard = {
  id: number;
  attributes?: {
    Name?: string;
    Role?: string;
    Description?: string;
    Order?: number;
  };
  // format "flat" possible (comme ton Footer)
  Name?: string;
  Role?: string;
  Description?: string;
  Order?: number;
};

type Card = {
  id: number;
  name: string;
  role: string;
  description: string;
  order?: number;
};

async function loader() {
  const path = "/api/home";
  const Base_URL = "http://localhost:1337";
  const url = new URL(path, Base_URL);
  const response = await fetch(url, { cache: "no-store" });
  const data = await response.json();
  return { ...data.data };
}

async function getFeatureCards(): Promise<Card[]> {
  try {
    const res = await fetch(
      "http://localhost:1337/api/feature-cards?sort=Order:asc",
      { cache: "no-store" }
    );

    if (!res.ok) return [];

    const json = await res.json();

    // On force items à être un tableau
    const items: any[] = Array.isArray(json.data) ? json.data : [];

    // Normalisation : gère attributes OU format flat
    const normalized: Card[] = items.map((it) => {
      const src: any = it.attributes ?? it;

      return {
        id: it.id ?? 0,
        name: src?.Name ?? src?.name ?? "",
        role: src?.Role ?? src?.role ?? "",
        description: src?.Description ?? src?.description ?? "",
        order: src?.Order ?? src?.order,
      };
    });

    return normalized;
  } catch (err) {
    console.error("Erreur getFeatureCards:", err);
    return [];
  }
}


export default async function Home() {
  const [data, cards] = await Promise.all([loader(), getFeatureCards()]);

  return (
    <div
      className="font-sans items-center grid justify-items-center min-h-screen p-8 pb-20 gap-1 sm:p-20 bg-blue-900"
      style={{ paddingTop: 0 }}
    >
      <main className="flex flex-col gap-[15px] items-center ">
        <h1 className="text-4xl md:text-4xl lg:text-7xl font-bold text-center text-white">
          {data.Title}
        </h1>
        <h2 className="text-center text-white">{data.Description}</h2>

        <div className="flex gap-6 flex-wrap justify-center max-w-6xl">
          {cards.length === 0 ? (
            <div className="text-white/80 text-sm">Aucune carte pour le moment.</div>
          ) : (
            cards.map((c) => (
              <ExempleCard
                key={c.id}
                name={c.name}
                role={c.role}
                description={c.description}
              />
            ))
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
