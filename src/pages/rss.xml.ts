import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

export async function GET(context: { site: URL | undefined }) {
  const allPosts = await getCollection("blog");
  const posts = allPosts.filter((post) => !post.data.draft).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  return rss({
    title: "Supperspace",
    description: "Updates and notes from the Supperspace build process.",
    site: context.site ?? "https://supperspace.com",
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      link: `/blog/${post.slug}/`,
      pubDate: post.data.date
    }))
  });
}
