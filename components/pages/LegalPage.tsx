import { Fragment } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { privacyPolicy, type PolicyInline } from "@/data/privacy-policy";
import { getDictionary } from "@/lib/dictionaries";
import { localizedPath, type Locale } from "@/lib/i18n";
import type { LegalDoc } from "@/lib/legal";
import { site } from "@/lib/site";

const linkClass = "link-underline font-medium text-secondary";

/** Текст абзаца или пункта: внешние ссылки открываются в новой вкладке, почта — обычной ссылкой */
function Inline({ parts, newTab }: { parts: PolicyInline[]; newTab: string }) {
  return parts.map((part, index) => {
    if (typeof part === "string") return <Fragment key={index}>{part}</Fragment>;
    const external = part.href.startsWith("http");
    return (
      <a
        key={index}
        href={part.href}
        className={linkClass}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {part.text}
        {external ? <span className="sr-only"> ({newTab})</span> : null}
      </a>
    );
  });
}

/** Юридический документ. Политика конфиденциальности написана (data/privacy-policy.ts), остальные пока заглушки */
export function LegalPage({ locale, doc }: { locale: Locale; doc: LegalDoc }) {
  const t = getDictionary(locale);
  const title = t.legal.documents[doc];
  const policy = doc === "privacy" ? privacyPolicy[locale] : null;

  return (
    <PageShell locale={locale} headerVariant="solid">
      <section aria-labelledby="legal-title" className="bg-paper pb-24 pt-32 lg:pb-32 lg:pt-40">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Breadcrumbs
            tone="light"
            label={t.a11y.breadcrumbs}
            items={[{ label: t.nav.home, href: localizedPath(locale, "/") }, { label: title }]}
          />
          <h1 id="legal-title" className="display mt-8 text-display-lg">
            {title}
          </h1>

          {policy ? (
            <>
              <p className="mt-6 text-lg leading-relaxed text-label">{policy.updated}</p>
              {policy.sections.map((section) => (
                <Fragment key={section.title}>
                  <h2 className="display mt-14 text-display-md">{section.title}</h2>
                  {section.blocks.map((block, index) =>
                    "paragraph" in block ? (
                      <p key={index} className="mt-4 text-lg leading-relaxed">
                        <Inline parts={block.paragraph} newTab={t.a11y.newTab} />
                      </p>
                    ) : (
                      <ul key={index} className="mt-4 list-disc space-y-2 pl-6 text-lg leading-relaxed marker:text-accent-ink">
                        {block.list.map((item, itemIndex) => (
                          <li key={itemIndex}>
                            <Inline parts={item} newTab={t.a11y.newTab} />
                          </li>
                        ))}
                      </ul>
                    ),
                  )}
                </Fragment>
              ))}
            </>
          ) : (
            <>
              <p className="mt-6 text-lg leading-relaxed text-label">{t.legal.pending}</p>
              <p className="mt-4 text-lg leading-relaxed">
                {t.legal.contact}{" "}
                <a href={`mailto:${site.email}`} className={linkClass}>
                  {site.email}
                </a>
              </p>
            </>
          )}
        </div>
      </section>
    </PageShell>
  );
}
