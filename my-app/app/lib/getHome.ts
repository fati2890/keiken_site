import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

export type HomeData = {
  title: string;
  date: string;
  cats: { name: string; description: string }[];
  contentHtml: string;
};

export async function getHome(): Promise<HomeData> {
  const filePath = path.join(process.cwd(), "content", "home.md");
  const raw = await fs.readFile(filePath, "utf-8");
  const { data, content } = matter(raw);

  const processed = await remark().use(html).process(content);
  const contentHtml = processed.toString();

  return {
    title: data.title as string,
    date: data.date as string,
    cats: (data.cats as { name: string; description: string }[]) || [],
    contentHtml,
  };
}
