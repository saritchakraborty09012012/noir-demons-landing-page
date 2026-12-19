const SITE = "https://noir-demons.vercel.app";

export const HOME_TITLE = "NDE: NoirDemons — 3D Web Experiences, SaaS & Source Code Development";
export const HOME_DESCRIPTION =
  "NDE: NoirDemons (formerly Novexa) builds cinematic 3D websites, SaaS products and custom software. Run it as a service from ±₹2,000/mo or own the source code from ₹10,000. Products include Solve NCERT, Novexa, BlitzData, EconoMind AI and the Legendary Arc Reactor.";

const upsertMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

/** Keep title, description, social cards and canonical in sync with the open view. */
export const setPageMeta = (title: string, description: string, path = "/") => {
  document.title = title;
  const url = `${SITE}${path === "/" ? "/" : path}`;
  upsertMeta("name", "description", description);
  upsertMeta("property", "og:title", title);
  upsertMeta("property", "og:description", description);
  upsertMeta("property", "og:url", url);
  upsertMeta("name", "twitter:title", title);
  upsertMeta("name", "twitter:description", description);
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = url;
};

export const resetPageMeta = () => setPageMeta(HOME_TITLE, HOME_DESCRIPTION, "/");
