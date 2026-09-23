import ContactForm from "@/components/ContactForm";
import ExamsTabs from "@/components/sections/ExamsTabs";
import LeadMagnetForm from "@/components/LeadMagnetForm";
import { client } from "@/lib/sanity/client";
import { leadMagnetBySlugQuery } from "@/lib/sanity/queries";

export const revalidate = 60;

export const metadata = {
  title: "Экзамены",
  description:
    "Подготовка к IELTS, TOEFL и Cambridge English (FCE, CAE, CPE) — от B2 до C2, с преподавателем с 26-летним стажем.",
  alternates: { canonical: "/exams" },
  openGraph: {
    title: "Подготовка к международным экзаменам | Английский без потолка",
    description:
      "Подготовка к IELTS, TOEFL и Cambridge English (FCE, CAE, CPE) — от B2 до C2.",
    url: "/exams",
    type: "website",
  },
};

const results = [
  {
    title: "IELTS 7.5",
    text: "Пришла с уровня B2, готовились 7 месяцев.",
  },
  {
    title: "TOEFL 119",
    text: "Пришла с B1: год до B2, потом ещё год на подготовку к экзамену.",
  },
];

const faq = [
  {
    q: "К каким экзаменам вы готовите?",
    a: "IELTS, TOEFL и Cambridge English — FCE, CAE, CPE. Подробности по каждому — во вкладках выше. Отдельно готовлю к ЕГЭ и к олимпиадам по английскому языку.",
  },
];

export default async function ExamsPage() {
  const leadMagnet = await client.fetch(leadMagnetBySlugQuery, { slug: "putanitsa-10-par" });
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
          <div className="eyebrow">Экзамены</div>
          <h1>Международные языковые экзамены</h1>
          <p className="lede">
            Пять экзаменов, один принцип: не натаскивание на формат, а реальный
            рост уровня, который потом виден и на самом экзамене, и в жизни.
          </p>
        </div>
        <ExamsTabs />

        <div className="eyebrow" style={{ marginTop: 40 }}>Результаты учеников</div>
        <div className="method-grid" style={{ marginBottom: 40 }}>
          {results.map((item) => (
            <div className="method-item" key={item.title}>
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

        {leadMagnet && (
          <LeadMagnetForm
            leadMagnetSlug={leadMagnet.slug}
            title={leadMagnet.title}
            description={leadMagnet.description}
          />
        )}

        <div className="article-body" style={{ marginTop: 32, marginBottom: 32 }}>
          <p>
            Занятия — индивидуальные, онлайн, по 60 минут, под формат
            конкретного экзамена. Стоимость — в личных сообщениях.
          </p>
        </div>
        <ContactForm
          source="exams"
          messagePlaceholder="Например: какой экзамен и когда сдаёте"
          submitLabel="Обсудить подготовку"
        />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
