import Link from "next/link";
import { nameIn, policyAddress, policyFor, policyLanguages, type Game } from "@/content/games";
import { policyWords } from "@/content/policyWords";
import { languageNames, site, type Language } from "@/content/site";
import { GameFilm } from "./GameFilm";

/** One game's privacy policy in one language, or in English where that one is missing, with links to its other languages. */
export function PrivacyPolicyView({ game, language: asked }: { game: Game; language: Language }) {
  const { language, policy } = policyFor(game, asked);
  const published = policyLanguages(game);
  const words = policyWords[language];
  // Every policy opens with its own summary ("In short"), which is set larger than the rest.
  const [summary, ...sections] = policy.sections;
  return (
    <article lang={language}>
      <header className={`policy-header look-${game.look}`}>
        <div className="policy-title">
          <Link href={`/games/${game.slug}/`}>{nameIn(game, language)}</Link>
          <h1>{policy.title}</h1>
          <p>
            {words.lastUpdated}
            {policy.updated}
          </p>
          {published.length > 1 && (
            <nav aria-label={words.languages} className="language-switch">
              {published.map((other) =>
                other === language ? (
                  <span key={other} aria-current="page">
                    {languageNames[other]}
                  </span>
                ) : (
                  <Link key={other} href={policyAddress(game, other)} hrefLang={other} lang={other}>
                    {languageNames[other]}
                  </Link>
                ),
              )}
            </nav>
          )}
        </div>
        <div className="film">
          <GameFilm game={game} screens={3} />
        </div>
      </header>
      <div className="policy-body">
        <nav className="contents" aria-label={words.onThisPage}>
          {sections.map((section, index) => (
            <a key={section.heading} href={`#section-${index + 1}`}>
              {section.heading}
            </a>
          ))}
          <a href="#contact">{words.contactHeading}</a>
        </nav>
        <div className="policy-text">
          <section className="policy-summary">
            <h2>{summary.heading}</h2>
            {summary.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
          <p>{policy.intro}</p>
          {sections.map((section, index) => (
            <section key={section.heading} id={`section-${index + 1}`}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          <section id="contact">
            <h2>{words.contactHeading}</h2>
            <p>
              {words.questions}
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
