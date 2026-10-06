import ContactForm from "@/components/ContactForm";
import LeadMagnetForm from "@/components/LeadMagnetForm";
import { client } from "@/lib/sanity/client";
import { leadMagnetBySlugQuery } from "@/lib/sanity/queries";

export const revalidate = 60;

const stages = [
  {
    title: "1. Школьный этап (ВсОШ)",
    text: "С 5 класса, сентябрь-октябрь. Письменная работа на площадке школы. Чтобы пройти дальше, нужно набрать проходной балл — его каждая школа и класс устанавливают по-своему.",
    href: "/blog/shkolnyy-etap-vsosh-po-angliyskomu",
  },
  {
    title: "2. Муниципальный этап (ВсОШ)",
    text: "С 7 класса, только для призёров и победителей школьного этапа. Формат ещё письменный, но задания сложнее, а конкуренция заметно выше.",
    href: "/blog/olimpiady-po-angliyskomu-vsosh-i-perechnevye",
  },
  {
    title: "3. Региональный этап (ВсОШ)",
    text: "Только 9-11 класс. Формат меняется на два полных тура: письменный (чтение, аудирование, лексика, письмо) и устный — монолог и диалог перед комиссией.",
    href: "/blog/olimpiady-po-angliyskomu-vsosh-i-perechnevye",
  },
  {
    title: "4. Заключительный этап (ВсОШ)",
    text: "Самый высокий уровень сложности — и единственный, чей диплом даёт льготу: БВИ на профильные направления или 100 баллов ЕГЭ по английскому, действует 4 года.",
    href: "/blog/olimpiady-po-angliyskomu-vsosh-i-perechnevye",
  },
  {
    title: "5. Отборочный этап перечневых олимпиад",
    text: "«Высшая проба», «Покори Воробьёвы горы!», «Ломоносов» и другие — дистанционно, тест на лексику и грамматику плюс творческое задание. Сроки у каждой олимпиады свои.",
    href: "/blog/olimpiady-po-angliyskomu-vsosh-i-perechnevye",
  },
  {
    title: "6. Заключительный этап перечневых олимпиад",
    text: "Очный тур в вузе-организаторе или на региональной площадке. Диплом даёт БВИ или 100 баллов — но только там, где вуз включил именно эту олимпиаду в свои правила приёма.",
    href: "/blog/olimpiady-po-angliyskomu-krome-top-3-perechnevykh",
  },
  {
    title: "7. Подтверждение льготы при поступлении",
    text: "Диплом не действует автоматически: нужно сверить правила приёма конкретного вуза, порог по ЕГЭ (обычно 75 баллов) и список направлений, на которые распространяется БВИ.",
    href: "/blog/olimpiady-po-angliyskomu-krome-top-3-perechnevykh",
  },
];

const benefits = [
  {
    title: "ВсОШ (Всероссийская олимпиада школьников)",
    text: "Самая весомая: призёры и победители заключительного этапа обычно получают зачисление на профильные направления без вступительных испытаний или 100 баллов ЕГЭ по профильному предмету — льгота действует 4 года.",
  },
  {
    title: "Перечневые олимпиады (ВШЭ, РАНХиГС, «Высшая проба», «Покори Воробьёвы горы!», «Ломоносов»)",
    text: "В зависимости от уровня олимпиады и занятого места тоже дают БВИ (без вступительных испытаний) или 100 баллов ЕГЭ — точные условия устанавливает каждый вуз отдельно.",
  },
];

export const metadata = {
  title: "Подготовка к олимпиадам",
  description:
    "Подготовка школьников к олимпиадам по английскому языку — от ВсОШ до перечневых (ВШЭ, РАНХиГС): льготы при поступлении, системно, с 26-летним опытом преподавания.",
  alternates: { canonical: "/olympiads" },
  openGraph: {
    title: "Подготовка к олимпиадам по английскому | Английский без потолка",
    description:
      "От ВсОШ до перечневых олимпиад: льготы при поступлении, системная подготовка, не за месяц до отбора.",
    url: "/olympiads",
    type: "website",
  },
};

const faq = [
  {
    q: "Занятия онлайн или очно?",
    a: "Онлайн, индивидуально, по 60 минут.",
  },
  {
    q: "Как записаться?",
    a: "Напишите мне в личные сообщения — обсудим уровень ребёнка, срок до отбора и с какого этапа стоит начать именно вам.",
  },
];

export default async function OlympiadsPage() {
  const leadMagnet = await client.fetch(leadMagnetBySlugQuery, { slug: "apgreid-30-slov" });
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
          <div className="eyebrow">Олимпиады</div>
          <h1>Подготовка к олимпиадам по английскому</h1>
          <p className="lede">
            Готовлю к олимпиадам по английскому языку — от ВсОШ до перечневых
            (ВШЭ, РАНХиГС и других). Продаю не «английский», а льготы при
            поступлении, которые даёт диплом.
          </p>
        </div>

        <div className="eyebrow">Льготы при поступлении</div>
        <div className="method-grid" style={{ marginBottom: 48 }}>
          {benefits.map((item) => (
            <div className="method-item" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>

        <div className="article-body" style={{ marginBottom: 48 }}>
          <p>
            Олимпиадные задания устроены не так, как школьная программа: тексты
            сложнее и абстрактнее, лексика на уровне C1-C2 даже там, где формально
            ожидается B2, а на Writing и Speaking жюри оценивает не «правильно», а
            «убедительно и точно». Готовиться к этому за месяц до отбора почти
            невозможно, нужен системный запас: лексика, академический стиль,
            умение работать со сложным текстом.
          </p>
          <p>
            Именно поэтому такую подготовку сложно выстроить в одиночку по школьным
            учебникам: разрыв между школьной программой и олимпиадным уровнем слишком
            большой, а тренироваться наугад значит терять время до отбора. Я веду
            подготовку последовательно, по одним и тем же этапам, независимо от того,
            какую олимпиаду мы выбираем.
          </p>
        </div>

        <div className="eyebrow">Как устроена сама олимпиада: 7 этапов</div>
        <div className="section-links-grid" style={{ marginBottom: 48 }}>
          {stages.map((stage) => (
            <a className="section-link-card" href={stage.href} key={stage.title}>
              <h3>{stage.title}</h3>
              <p>{stage.text}</p>
              <span className="arrow">Читать статью →</span>
            </a>
          ))}
        </div>

        <div className="article-body" style={{ marginBottom: 48 }}>
          <p>
            Если у ребёнка ещё нет олимпиадного опыта, но есть хороший уровень языка,
            разумно начать со школьного и муниципального этапов ВсОШ — это самый
            мягкий вход в формат. Если уровень уже сильный, можно сразу пробовать
            отборочные этапы перечневых олимпиад или региональный этап ВсОШ. Я
            подбираю программу подготовки под то, с какого именно этапа реально
            начинать именно вашему ребёнку.
          </p>
        </div>

        <div className="testimonial" style={{ marginBottom: 48 }}>
          <div className="eyebrow">Результат</div>
          <blockquote>
            «Когда ко мне пришла эта ученица, ей было 12 лет. Мы шли постепенно:
            лексика, академический стиль, сложные тексты. В 10 классе решили
            попробовать олимпиады, полгода целенаправленной подготовки».
          </blockquote>
          <cite>из практики «Английский без потолка»</cite>
          <div className="result-pills">
            <span className="result-pill">Победитель олимпиады ВШЭ</span>
            <span className="result-pill">Призёр олимпиады РАНХиГС</span>
          </div>
        </div>

        <div className="faq-list" style={{ marginBottom: 32 }}>
          {faq.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>

        <p className="lede" style={{ marginBottom: 32 }}>
          Если готовы к системной подготовке, а не к разовым занятиям за месяц до
          отбора, оставьте заявку: обсудим уровень ребёнка, срок до отбора и с какого
          этапа стоит начать именно вам.
        </p>

        <ContactForm
          source="olympiads"
          messagePlaceholder="Например: класс ребёнка, какая олимпиада интересует и сколько времени до отбора"
          submitLabel="Обсудить подготовку"
        />

        {leadMagnet && (
          <div style={{ marginTop: 48 }}>
            <LeadMagnetForm
              leadMagnetSlug={leadMagnet.slug}
              title={leadMagnet.title}
              description={leadMagnet.description}
            />
          </div>
        )}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
