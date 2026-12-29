import { getContent, type Locale } from "@/lib/content";
import { buildStructuredData } from "@/lib/structured-data";
import { About } from "./about";
import { Approach } from "./approach";
import { Contact } from "./contact";
import { Hero } from "./hero";
import { Manifesto } from "./manifesto";
import { Portfolio } from "./portfolio";
import { Services } from "./services";

/**
 * The landing page composition, shared by `/` (fa) and `/en` (en).
 * Background rhythm: Ivory → Forest → Ivory → Beige → Ivory → Beige → Forest → Carbon.
 */
export function HomeContent({ locale }: { locale: Locale }) {
  const c = getContent(locale);
  const jsonLd = JSON.stringify(buildStructuredData(locale)).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <Hero locale={locale} hero={c.hero} />
      <Manifesto manifesto={c.manifesto} />
      <Services services={c.services} />
      <Portfolio work={c.work} />
      <Approach approach={c.approach} />
      <About locale={locale} about={c.about} />
      <Contact contact={c.contact} />
    </>
  );
}
