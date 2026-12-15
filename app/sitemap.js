import { projects } from "@/lib/content";
import { nav, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  return [
    ...nav.map(({ href }) => href),
    ...projects.map(({ slug }) => `/projects/${slug}/`),
  ].map((path) => ({ url: site.url + path }));
}
