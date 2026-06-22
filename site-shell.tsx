import type { ReactNode } from "react";
import Link from "next/link";
import { dictionaries, languages, type SiteLang } from "@/lib/site-content";

type ShellProps = {
  lang: SiteLang;
  path: string;
  children: ReactNode;
};

export function SiteShell({ lang, path, children }: ShellProps) {
  const t = dictionaries[lang];

  const navItems = [
    ["", t.nav.home],
    ["/services", t.nav.services],
    ["/company-registration", "Регистрация"],
    ["/pricing", "Цени"],
    ["/residence-permits", "Пребиваване"],
    ["/international-business", "Международен бизнес"],
    ["/documents", "Документи"],
    ["/risk-monitor", "Risk Monitor"],
    ["/contacts", t.nav.contacts],
  ] as const;

  return (
    <div className="min-h-screen bg-[#efefef] text-[#2f3141]">
      <aside className="fixed left-0 top-0 hidden h-screen w-[300px] flex-col border-r border-white/10 bg-[#17192b] text-white lg:flex">
        <div className="p-9">
          <Link href={`/${lang}`} className="block w-[170px] bg-[#ef3f31] p-8 text-center">
            <span className="block text-5xl font-bold tracking-tight">GC</span>
            <span className="mt-1 block text-sm tracking-[0.45em]">GLOBAL</span>
          </Link>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto px-9 pb-8 text-[42px] leading-[1.08]">
          {navItems.map(([href, label]) => (
            <Link
              key={href}
              href={`/${lang}${href}`}
              className={`block border-b border-white/15 py-2 transition hover:text-[#ef3f31] ${path === href || (href !== "" && path.startsWith(href)) ? "text-white" : "text-white/80"}`}
            >
              {label}
            </Link>
          ))}

          <details className="group border-b border-white/15 py-2 text-2xl" open={path.startsWith("/services") || path === "/company-registration"}>
            <summary className="cursor-pointer list-none text-white/90">Services +</summary>
            <div className="mt-3 space-y-2 text-lg text-white/70">
              <Link href={`/${lang}/services/company-registration`} className="block hover:text-white">
                Company registration
              </Link>
              <Link href={`/${lang}/services/accounting-services`} className="block hover:text-white">
                Accounting services
              </Link>
              <Link href={`/${lang}/services/tax-consulting`} className="block hover:text-white">
                Tax consulting
              </Link>
              <Link href={`/${lang}/services/international-business`} className="block hover:text-white">
                International business
              </Link>
              <Link href={`/${lang}/services/virtual-office`} className="block hover:text-white">
                Virtual office
              </Link>
            </div>
          </details>
        </nav>

        <div className="border-t border-white/10 bg-[#030518] px-6 py-4">
          <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/60">Language</p>
          <div className="flex gap-2">
            {languages.map((code) => (
              <Link
                key={code}
                href={`/${code}${path}`}
                className={`rounded px-2 py-1 text-sm uppercase ${code === lang ? "bg-[#ef3f31] text-white" : "bg-white/10 text-white/85"}`}
              >
                {code}
              </Link>
            ))}
          </div>
        </div>
      </aside>

      <div className="lg:ml-[300px]">
        <header className="border-b border-black/5 bg-white/85 px-5 py-4 backdrop-blur lg:hidden">
          <Link href={`/${lang}`} className="font-semibold text-[#ef3f31]">
            Global Consulting
          </Link>
        </header>

        <main className="grid gap-8 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}

export function RightRail({ lang, path }: { lang: SiteLang; path: string }) {
  const t = dictionaries[lang];

  return (
    <aside className="space-y-4 lg:sticky lg:top-4 lg:h-fit">
      <div className="rounded-sm border border-black/10 bg-[#2f3141] p-6 text-white">
        <p className="text-xs uppercase tracking-[0.25em] text-white/70">Global Consulting</p>
        <h3 className="mt-2 text-2xl leading-tight">Speak with an expert</h3>
        <p className="mt-2 text-sm text-white/80">+359 32 960 638 · +359 899 454 998 · globalconsulteu@gmail.com</p>
        <div className="mt-4 grid gap-2 text-sm">
          <a className="bg-[#ef3f31] px-4 py-2 font-semibold text-white" href={`/${lang}/contacts`}>
            {t.consultation}
          </a>
          <a className="border border-white/20 px-4 py-2" href="https://wa.me/359899454998">
            WhatsApp
          </a>
          <a className="border border-white/20 px-4 py-2" href="https://t.me/globalconsulting">
            Telegram
          </a>
        </div>
        <p className="mt-4 text-xs text-white/60">Path: {path || "/"}</p>
      </div>

      <LeadForm lang={lang} path={path} compact />
    </aside>
  );
}

export function LeadForm({
  lang,
  path,
  compact = false,
}: {
  lang: SiteLang;
  path: string;
  compact?: boolean;
}) {
  const t = dictionaries[lang].contactForm;

  return (
    <form action="/api/leads" method="post" className="space-y-3 border border-black/10 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-semibold text-[#2f3141]">{t.title}</h3>
      <input type="hidden" name="language" value={lang} />
      <input type="hidden" name="sourcePage" value={path} />

      <input name="fullName" required placeholder={t.name} className="w-full border border-black/15 px-3 py-2 text-sm" />
      <input name="email" type="email" required placeholder={t.email} className="w-full border border-black/15 px-3 py-2 text-sm" />
      <input name="phone" placeholder={t.phone} className="w-full border border-black/15 px-3 py-2 text-sm" />
      <input name="serviceInterest" required placeholder={t.service} className="w-full border border-black/15 px-3 py-2 text-sm" />
      {!compact ? <input name="budgetRange" placeholder={t.budget} className="w-full border border-black/15 px-3 py-2 text-sm" /> : null}
      <textarea name="message" rows={compact ? 3 : 5} required placeholder={t.message} className="w-full border border-black/15 px-3 py-2 text-sm" />

      <label className="flex items-start gap-2 text-xs text-slate-600">
        <input type="checkbox" name="acceptedPolicy" required className="mt-0.5" />
        {t.consent}
      </label>

      <button className="w-full bg-[#ef3f31] px-4 py-2 font-semibold text-white" type="submit">
        {t.send}
      </button>
    </form>
  );
}
