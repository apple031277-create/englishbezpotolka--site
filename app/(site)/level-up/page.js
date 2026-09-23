import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Повышение уровня",
  description:
    "Как выйти с B2 на C1-C2: метод работы с лексикой, реальными ошибками и нюансами речи. Английский без потолка.",
  alternates: { canonical: "/level-up" },
  openGraph: {
    title: "Повышение уровня B2 → C1-C2 | Английский без потолка",
    description: "Как выйти с B2 на C1-C2 — метод, а не ещё один список слов.",
    url: "/level-up",
    type: "website",
  },
};

const items = [
  {
    title: "Коллокации, а не слова поодиночке",
    text: "«Accountable for» запоминается сразу целиком — не «accountable», а потом отдельно нужный предлог. Так слово остаётся в памяти надолго и сразу встраивается в речь правильно.",
  },
  {
    title: "Ваши реальные ошибки",
    text: "Разбираем то, что конкретно мешает именно вам — не абстрактные примеры из учебника. Каждое занятие отталкивается от вашей же речи или письма.",
  },
  {
    title: "Нюансы для C1–C2",
    text: "Hedging-фразы, оговорки, интонация — то, что отличает «правильно» от «убедительно». На этом уровне грамматика уже не главная проблема — главная проблема точность.",
  },
];

const results = [
  {
    title: "A2 → поступление в аспирантуру",
    text: "8 месяцев подготовки к вступительному экзамену — сдала, бюджет.",
  },
  {
    title: "B1 → C1",
    text: "Два года занятий, сейчас продолжает — есть куда расти дальше.",
  },
  {
    title: "B2 → C1",
    text: "Начали два года назад, сейчас на C1.",
  },
  {
    title: "B1 → C1",
    text: "Начали три года назад, сейчас на C1.",
  },
];

const faq = [
  {
    q: "С какого уровня можно начать?",
    a: "Работаю с уровня B2 и выше — с теми, кто уже говорит и понимает, но чувствует, что упёрся в потолок. Если не уверены в своём уровне — пройдите тест «Какой вы ученик английского» на странице /bot, там же личные рекомендации.",
  },
  {
    q: "Сколько времени нужно, чтобы перейти с B2 на C1?",
    a: "Зависит от того, сколько времени вы готовы уделять и какой у вас исходный уровень внутри B2 — точный срок никто честно не назовёт заранее. Что могу сказать точно: прогресс на этом уровне почти всегда про точность и нюансы, а не про объём новых знаний, поэтому системная работа даёт результат быстрее, чем кажется.",
  },
];

export default function LevelUpPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section>
      <div className="wrap">
        <div className="page-header">
          <div className="eyebrow">Метод</div>
          <h1>Не ещё один список слов</h1>
          <p className="lede">
            Люди с хорошим уровнем, которым не хватало последнего шага — вот для
            кого этот подход. Застрять на B2 легко: язык уже «рабочий», понимаешь
            всё, объясняешь мысль — а звучишь чуть плоско. Разница между B2 и C1
            почти всегда не в объёме знаний, а в точности.
          </p>
        </div>
        <div className="method-grid">
          {items.map((item) => (
            <div className="method-item" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>

        <div className="eyebrow" style={{ marginTop: 40 }}>Результаты учеников</div>
        <div className="method-grid" style={{ marginBottom: 40 }}>
          {results.map((item, i) => (
            <div className="method-item" key={i}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>

        <div className="faq-list">
          {faq.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>

        <div className="article-body" style={{ marginTop: 40, marginBottom: 32 }}>
          <p>
            Занятия — индивидуальные, онлайн, по 60 минут. Периодичность
            подбираем вместе, исходя из вашей цели и темпа. Стоимость — в
            личных сообщениях.
          </p>
        </div>
        <ContactForm
          source="level-up"
          messagePlaceholder="Например: сколько сейчас говорите/пишете по-английски и что хотите изменить"
          submitLabel="Обсудить занятия"
        />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
