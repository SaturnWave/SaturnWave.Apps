import Link from "next/link";
import { policyFor, policyLanguages, type Game } from "@/content/games";
import { languageNames, site, type Language } from "@/content/site";

const contactWords: Record<Language, { heading: string; write: string; pending: string }> = {
  en: { heading: "Contact", write: "Questions about this policy:", pending: "A contact address will be added here before the game is released." },
  tr: { heading: "İletişim", write: "Bu politikayla ilgili sorular için:", pending: "İletişim adresi oyun yayına çıkmadan önce buraya eklenecek." },
};

const updatedWord: Record<Language, string> = { en: "Last updated", tr: "Son güncelleme" };

/** One game's privacy policy in one language, or in English where that one is missing, with links to its other languages. */
export function PrivacyPolicyView({ game, language: asked }: { game: Game; language: Language }) {
  const { language, policy } = policyFor(game, asked);
  const published = policyLanguages(game);
  const contact = contactWords[language];
  return (
    <article className="policy" lang={language}>
      {published.length > 1 && (
        <nav aria-label="Languages" className="language-switch">
          {published.map((other) =>
            other === language ? (
              <span key={other} aria-current="page">
                {languageNames[other]}
              </span>
            ) : (
              <Link key={other} href={`/games/${game.slug}/privacy/${other}/`} hrefLang={other}>
                {languageNames[other]}
              </Link>
            ),
          )}
        </nav>
      )}
      <h1>
        {policy.title} · {game.name[language]}
      </h1>
      <p className="updated">
        {updatedWord[language]}: {policy.updated}
      </p>
      <p className="lead">{policy.intro}</p>
      {policy.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
      <section>
        <h2>{contact.heading}</h2>
        {site.contactEmail ? (
          <p>
            {contact.write} <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          </p>
        ) : (
          <p>{contact.pending}</p>
        )}
      </section>
    </article>
  );
}
