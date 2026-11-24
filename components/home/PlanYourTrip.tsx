import { MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import { PlanTripForm } from "@/components/home/PlanTripForm";
import { Reveal } from "@/components/ui/Reveal";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

/** «Plan Your Bali Trip» (docs/editorial-style.md, раздел 5): заголовок с тенью, форма и булавка */
export function PlanYourTrip({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const { plan } = t;

  return (
    <section id="contact" aria-labelledby="plan-title" className="bg-sand py-20 text-ink lg:py-28">
      <div className="mx-auto grid max-w-page gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <Reveal className="lg:col-span-5">
          <MapPin size={48} weight="fill" aria-hidden="true" className="text-accent" />
          <h2 id="plan-title" className="mt-8 text-display-xl">
            {/* Тень рисует псевдоэлемент из data-shadow: в тексте страницы заголовок один раз, а не два */}
            <span
              data-shadow={plan.title}
              className="display relative isolate block before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:translate-x-[0.05em] before:translate-y-[0.09em] before:select-none before:text-ink/[0.12] before:content-[attr(data-shadow)]"
            >
              {plan.title}
            </span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/80">{plan.subtitle}</p>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg">
            <span className="kicker text-label">{t.footer.phone}</span>
            <a href={`tel:${site.phone.e164}`} className="link-underline inline-flex items-center gap-2 font-medium">
              <Phone size={18} aria-hidden="true" className="text-secondary" />
              {site.phone.display}
            </a>
          </p>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={0.08}>
          <PlanTripForm
            locale={locale}
            labels={{
              name: plan.name,
              namePlaceholder: plan.namePlaceholder,
              dates: plan.dates,
              dateFrom: plan.dateFrom,
              dateTo: plan.dateTo,
              tourType: plan.tourType,
              tourTypes: plan.tourTypes,
              submit: plan.submit,
              helper: plan.helper,
              replyTime: plan.replyTime,
              errorName: plan.errorName,
              errorDates: plan.errorDates,
              datesRange: plan.datesRange,
              dateFromOnly: plan.dateFromOnly,
              dateToOnly: plan.dateToOnly,
              sent: plan.sent,
              openWhatsapp: plan.openWhatsapp,
              newTab: t.a11y.newTab,
              message: plan.message,
            }}
          />
        </Reveal>
      </div>
    </section>
  );
}
