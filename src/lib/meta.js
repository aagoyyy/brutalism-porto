import { about, contact } from "../data/profile";
import { highlights, work } from "../data/work";

const { name } = about;

// Title and description of every page, for search results and link previews.
export function getMeta(path) {
  const item = work.find(({ slug }) => path === `/work/${slug}`);
  if (item) {
    return {
      title: `${item.title} videos | ${name}`,
      description: `${item.text} ${item.title} videos edited by ${name}, video editor in Indonesia.`,
    };
  }
  if (path === "/") {
    return {
      title: `${name} | Video editor in Indonesia`,
      description: `Portfolio of ${name}, a video editor in Indonesia working on talking heads, motion graphics, organic social content and longform. Open to freelance projects and jobs.`,
    };
  }
  return { title: `Page not found | ${name}`, description: "This page doesn’t exist." };
}

export const paths = ["/", ...work.map(({ slug }) => `/work/${slug}`)];

// True while any stock clip or photo is still on the site.
export const hasSamples =
  about.photoIsSample ||
  [...highlights, ...work.flatMap(({ videos }) => videos)].some(({ url }) =>
    url.startsWith("/sample/")
  );

// Tells search engines who the site is about.
export const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name,
  alternateName: "Agoyy",
  jobTitle: "Video editor",
  address: { "@type": "PostalAddress", addressCountry: "ID" },
  knowsAbout: [...work.map(({ title }) => title), ...about.tools],
  sameAs: [`https://www.instagram.com/${contact.instagram}/`, contact.linkedin],
};
