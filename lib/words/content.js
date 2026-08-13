// Контент платформы изучения слов (free/tripwire/full) — статические данные,
// не персональные данные, RU-хостинг для них не нужен (в отличие от users/purchases).
// Вложенные подмножества: free = unit1, tripwire = unit1+unit2, full = все юниты.
// Одобрено Натальей: Unit 1 (Emotions & Relationships) — 2026-08-13.
// См. D:\ClaudeShared\plans\словарная-платформа-тарифы.md

export const UNITS = [
  {
    id: "unit-1",
    title: "Emotions & Relationships",
    words: [
      {
        id: "overwhelmed",
        word: "overwhelmed",
        ipa: "ˌəʊvəˈwelmd",
        pos: "adj",
        example: "After the breakup, she felt completely overwhelmed by her emotions.",
        meaning: "испытывающий настолько сильную эмоцию, что не знаешь, как реагировать",
        checks: [
          { q: "Это лёгкое чувство?", a: false },
          { q: "Ощущается как «слишком много»?", a: true },
        ],
        form: "overwhelmed by/with sth",
        family: "overwhelm (v) — overwhelmed (adj) — overwhelming (adj)",
        collocations: ["feel overwhelmed", "overwhelmed by emotion", "overwhelmed with grief"],
      },
      {
        id: "resentment",
        word: "resentment",
        ipa: "rɪˈzentmənt",
        pos: "n",
        example: "He still harbours resentment towards his brother over the inheritance.",
        meaning: "горькое чувство злости из-за несправедливого обращения",
        checks: [
          { q: "Это позитивное чувство?", a: false },
          { q: "Возникает из ощущения несправедливости?", a: true },
        ],
        form: "resentment towards sb",
        family: "resent (v) — resentment (n) — resentful (adj)",
        collocations: ["harbour resentment", "feel resentment", "build up resentment"],
      },
      {
        id: "reconcile",
        word: "reconcile",
        ipa: "ˈrekənsaɪl",
        pos: "v",
        example: "After years apart, the sisters finally reconciled at their mother's funeral.",
        meaning: "снова наладить отношения после ссоры",
        checks: [
          { q: "До этого они были в хороших отношениях?", a: false },
          { q: "Теперь снова дружны?", a: true },
        ],
        form: "reconcile with sb",
        family: "reconcile — reconciling — reconciled / reconciliation (n)",
        collocations: ["reconcile with sb", "seek reconciliation", "attempt to reconcile"],
      },
      {
        id: "empathise",
        word: "empathise",
        ipa: "ˈempəθaɪz",
        pos: "v",
        example: "It's hard to empathise with someone if you've never experienced what they're going through.",
        meaning: "понимать и разделять чувства другого человека",
        checks: [
          { q: "Это просто жалость со стороны?", a: false },
          { q: "Это настоящее понимание чувств?", a: true },
        ],
        form: "empathise with sb",
        family: "empathise — empathy (n) — empathetic (adj)",
        collocations: ["empathise with sb", "show empathy", "lack empathy"],
      },
      {
        id: "estranged",
        word: "estranged",
        ipa: "ɪˈstreɪndʒd",
        pos: "adj",
        example: "She hasn't spoken to her estranged father in over a decade.",
        meaning: "переставший быть близким с кем-то, обычно из семьи, часто после конфликта",
        checks: [
          { q: "Сейчас они близки?", a: false },
          { q: "Раньше обычно были близки?", a: true },
        ],
        form: "estranged from sb",
        family: "estrange (v) — estranged (adj) — estrangement (n)",
        collocations: ["estranged from your family", "estranged husband/wife", "a period of estrangement"],
      },
      {
        id: "vulnerable",
        word: "vulnerable",
        ipa: "ˈvʌlnərəbl",
        pos: "adj",
        example: "Opening up about your fears makes you feel vulnerable, but it also builds trust.",
        meaning: "легко ранимый эмоционально или физически, незащищённый",
        checks: [
          { q: "Ощущается безопасно?", a: false },
          { q: "Есть риск быть задетым?", a: true },
        ],
        form: "vulnerable to sth / feel vulnerable",
        family: "vulnerable (adj) — vulnerability (n)",
        collocations: ["feel vulnerable", "emotionally vulnerable", "vulnerable to criticism"],
      },
      {
        id: "infatuated",
        word: "infatuated",
        ipa: "ɪnˈfætʃueɪtɪd",
        pos: "adj",
        example: "He became completely infatuated with her after their first date.",
        meaning: "испытывающий сильную, но обычно недолговечную страсть к кому-то",
        checks: [
          { q: "Это чувство обычно стабильное и долгое?", a: false },
          { q: "Оно интенсивное?", a: true },
        ],
        form: "infatuated with sb",
        family: "infatuate (v) — infatuated (adj) — infatuation (n)",
        collocations: ["infatuated with sb", "a brief infatuation", "become infatuated"],
      },
      {
        id: "composure",
        word: "composure",
        ipa: "kəmˈpəʊʒə",
        pos: "n",
        example: "Despite the chaos around her, she managed to keep her composure.",
        meaning: "спокойствие, контроль над своими эмоциями",
        checks: [
          { q: "Это про панику?", a: false },
          { q: "Про сохранение спокойствия под давлением?", a: true },
        ],
        form: "keep/lose your composure",
        family: "compose (v) — composure (n) — composed (adj)",
        collocations: ["keep your composure", "lose your composure", "regain composure"],
      },
      {
        id: "ambivalent",
        word: "ambivalent",
        ipa: "æmˈbɪvələnt",
        pos: "adj",
        example: "She felt ambivalent about the move — excited but also scared to leave home.",
        meaning: "испытывающий два противоположных чувства одновременно",
        checks: [
          { q: "Это одно ясное чувство?", a: false },
          { q: "Два противоречивых чувства сразу?", a: true },
        ],
        form: "ambivalent about sth",
        family: "ambivalent (adj) — ambivalence (n)",
        collocations: ["feel ambivalent", "ambivalent about sth", "a sense of ambivalence"],
      },
      {
        id: "nurture",
        word: "nurture",
        ipa: "ˈnɜːtʃə",
        pos: "v",
        example: "Good relationships need to be nurtured with time and attention, not left to chance.",
        meaning: "заботиться и помогать чему-то или кому-то расти и развиваться",
        checks: [
          { q: "Это происходит само собой?", a: false },
          { q: "Требует заботы и времени?", a: true },
        ],
        form: "nurture sth (a relationship/talent/child)",
        family: "nurture — nurturing — nurtured / nurturing (adj)",
        collocations: ["nurture a relationship", "nurture talent", "a nurturing environment"],
      },
    ],
  },
];

export function getFreeWords() {
  return UNITS[0].words;
}

export function getAllWords() {
  return UNITS.flatMap((u) => u.words.map((w) => ({ ...w, unitId: u.id, unitTitle: u.title })));
}

export function getUnits() {
  return UNITS.map((u) => ({ id: u.id, title: u.title, wordCount: u.words.length }));
}

export function getWordById(id) {
  return getAllWords().find((w) => w.id === id) || null;
}
