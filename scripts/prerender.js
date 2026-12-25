// Runs after `vite build`. Writes a real HTML file for every page, so search
// engines and link previews can read it without running JavaScript.
//
// The site's address comes from SITE_URL (e.g. https://example.com), or from
// Vercel by itself. Without one, the sitemap and absolute links are skipped.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import process from "node:process";
import { createServer } from "vite";

const flag = process.argv.indexOf("--outDir");
const out = resolve(flag > 0 ? process.argv[flag + 1] : "dist");
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = (process.env.SITE_URL || (vercel ? `https://${vercel}` : "")).replace(/\/$/, "");

const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const server = await createServer({
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true, ws: false },
});

try {
  const { render } = await server.ssrLoadModule("/src/entry-server.jsx");
  const { getMeta, paths, person, hasSamples } =
    await server.ssrLoadModule("/src/lib/meta.js");
  const template = await readFile(join(out, "index.html"), "utf8");

  const page = (path, index) => {
    const { title, description } = getMeta(path);
    const head = [
      `<title>${escape(title)}</title>`,
      `<meta name="description" content="${escape(description)}" />`,
      `<meta property="og:title" content="${escape(title)}" />`,
      `<meta property="og:description" content="${escape(description)}" />`,
      `<meta property="og:image" content="${site}/og-image.png" />`,
      !index && `<meta name="robots" content="noindex" />`,
      site && index && `<link rel="canonical" href="${site}${path}" />`,
      site && index && `<meta property="og:url" content="${site}${path}" />`,
      path === "/" &&
        `<script type="application/ld+json">${JSON.stringify({
          ...person,
          ...(site && { url: `${site}/`, image: `${site}/og-image.png` }),
        }).replace(/</g, "\\u003c")}</script>`,
    ].filter(Boolean);
    return template
      .replace(/<!-- meta -->[\s\S]*<!-- \/meta -->/, () => head.join("\n    "))
      .replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`);
  };

  const write = async (file, content) => {
    await mkdir(dirname(join(out, file)), { recursive: true });
    await writeFile(join(out, file), content);
  };

  // Stock footage is not my work, so search engines stay out until it is gone.
  const index = !hasSamples;
  for (const path of paths) await write(join(path, "index.html"), page(path, index));
  await write("404.html", page("/404", false));

  await write(
    "robots.txt",
    `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ""}`
  );
  if (site) {
    const urls = paths.map((path) => `  <url><loc>${site}${path}</loc></url>`).join("\n");
    await write(
      "sitemap.xml",
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
    );
  }

  console.log(`Wrote ${paths.length + 1} pages for ${site || "no address (set SITE_URL)"}`);
  if (!index) console.log("Search engines are kept out until the sample footage is replaced.");
} finally {
  await server.close();
}
