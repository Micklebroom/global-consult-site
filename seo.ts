import type { Metadata } from "next";
import { baseUrl, dictionaries, isLang, languages, type SiteLang } from "@/lib/site-content";

export function ensureLang(lang: string): SiteLang | null {
  return isLang(lang) ? lang : null;
}

export function buildMetadata(lang: SiteLang, path: string, title: string, description?: string): Metadata {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const canonical = `${baseUrl}/${lang}${cleanPath === "/" ? "" : cleanPath}`;

  return {
    title,
    description: description || dictionaries[lang].tagline,
    alternates: {
      canonical,
      languages: Object.fromEntries(
        languages.map((code) => [code, `${baseUrl}/${code}${cleanPath === "/" ? "" : cleanPath}`]),
      ),
    },
    openGraph: {
      title,
      description: description || dictionaries[lang].tagline,
      url: canonical,
      siteName: dictionaries[lang].siteName,
      locale: lang,
      type: "website",
    },
  };
}
