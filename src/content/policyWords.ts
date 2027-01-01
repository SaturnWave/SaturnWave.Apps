import type { Language } from "./site";

/** What a policy's page says around the policy itself. */
export type PolicyWords = {
  /** Names the row of languages for people who have the page read to them. */
  languages: string;
  /** Names the list of headings beside the text. */
  onThisPage: string;
  /** Stands right before the date. */
  lastUpdated: string;
  contactHeading: string;
  /** Stands right before the e-mail address. */
  questions: string;
};

export const policyWords: Record<Language, PolicyWords> = {
  en: {
    languages: "Languages",
    onThisPage: "On this page",
    lastUpdated: "Last updated: ",
    contactHeading: "Contact",
    questions: "Questions about this policy: ",
  },
  id: {
    languages: "Bahasa",
    onThisPage: "Di halaman ini",
    lastUpdated: "Terakhir diperbarui: ",
    contactHeading: "Kontak",
    questions: "Pertanyaan tentang kebijakan ini: ",
  },
  de: {
    languages: "Sprachen",
    onThisPage: "Auf dieser Seite",
    lastUpdated: "Zuletzt aktualisiert: ",
    contactHeading: "Kontakt",
    questions: "Fragen zu dieser Erklärung: ",
  },
  es: {
    languages: "Idiomas",
    onThisPage: "En esta página",
    lastUpdated: "Última actualización: ",
    contactHeading: "Contacto",
    questions: "Preguntas sobre esta política: ",
  },
  fr: {
    languages: "Langues",
    onThisPage: "Sur cette page",
    lastUpdated: "Dernière mise à jour\u00a0: ",
    contactHeading: "Contact",
    questions: "Questions sur cette politique\u00a0: ",
  },
  it: {
    languages: "Lingue",
    onThisPage: "In questa pagina",
    lastUpdated: "Ultimo aggiornamento: ",
    contactHeading: "Contatti",
    questions: "Domande su questa informativa: ",
  },
  pl: {
    languages: "Języki",
    onThisPage: "Na tej stronie",
    lastUpdated: "Ostatnia aktualizacja: ",
    contactHeading: "Kontakt",
    questions: "Pytania dotyczące tej polityki: ",
  },
  "pt-BR": {
    languages: "Idiomas",
    onThisPage: "Nesta página",
    lastUpdated: "Última atualização: ",
    contactHeading: "Contato",
    questions: "Perguntas sobre esta política: ",
  },
  tr: {
    languages: "Diller",
    onThisPage: "Bu sayfada",
    lastUpdated: "Son güncelleme: ",
    contactHeading: "İletişim",
    questions: "Bu politikayla ilgili sorular için: ",
  },
  ru: {
    languages: "Языки",
    onThisPage: "На этой странице",
    lastUpdated: "Последнее обновление: ",
    contactHeading: "Контакты",
    questions: "Вопросы об этой политике: ",
  },
  ja: {
    languages: "言語",
    onThisPage: "このページの内容",
    lastUpdated: "最終更新日：",
    contactHeading: "お問い合わせ",
    questions: "このポリシーに関するお問い合わせ：",
  },
  ko: {
    languages: "언어",
    onThisPage: "이 페이지의 내용",
    lastUpdated: "최종 업데이트: ",
    contactHeading: "문의",
    questions: "이 방침에 관한 문의: ",
  },
  "zh-Hans": {
    languages: "语言",
    onThisPage: "本页内容",
    lastUpdated: "最后更新：",
    contactHeading: "联系我们",
    questions: "关于本政策的问题：",
  },
  "zh-Hant": {
    languages: "語言",
    onThisPage: "本頁內容",
    lastUpdated: "最後更新：",
    contactHeading: "聯絡我們",
    questions: "關於本政策的問題：",
  },
};
