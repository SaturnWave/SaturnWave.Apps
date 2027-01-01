/** One heading of a policy with the paragraphs under it. */
export type PolicySection = { heading: string; paragraphs: readonly string[] };

export type PrivacyPolicy = {
  title: string;
  /** The day this text last changed, written out for readers (stores ask for a stable, dated page). */
  updated: string;
  intro: string;
  sections: readonly PolicySection[];
};
