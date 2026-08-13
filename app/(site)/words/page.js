import WordsTrainer from "@/components/WordsTrainer";
import TripwirePurchase from "@/components/TripwirePurchase";

export const metadata = {
  title: "Слова",
  description:
    "Тренажёр слов «Английский без потолка»: 10 слов бесплатно, 20 слов в PDF-гайде, 100 слов в полном тренажёре с сохранением прогресса.",
  alternates: { canonical: "/words" },
  openGraph: {
    title: "Тренажёр слов | Английский без потолка",
    description:
      "10 слов бесплатно, 20 слов в PDF-гайде, 100 слов в полном тренажёре с сохранением прогресса.",
    url: "/words",
    type: "website",
  },
};

export default function WordsPage() {
  return (
    <>
      <section>
        <div className="wrap">
          <div className="page-header">
            <div className="eyebrow">Слова</div>
            <h1>10 слов бесплатно — прямо сейчас</h1>
            <p className="lede">
              Каждое слово — с коллокацией и примером из живой речи, а не в отрыве от
              контекста. Без регистрации, без карты.
            </p>
          </div>
          <WordsTrainer />
        </div>
      </section>

      <section id="tripwire">
        <div className="wrap wb-layout">
          <div>
            <div className="eyebrow">Ещё 20 слов</div>
            <h2>Словарный гайд (PDF)</h2>
            <p className="lede">
              Тема «Emotions &amp; Relationships» целиком плюс новая тема «Money &amp; Finance»
              — 20 слов с коллокациями, примерами и упражнениями для самопроверки.
            </p>
          </div>
          <div>
            <div className="wb-card" style={{ marginBottom: 20 }}>
              <span className="wb-badge">20 слов · PDF</span>
              <div>Коллокации, примеры, упражнения с ответами</div>
              <div className="wb-price">490 ₽</div>
              <div className="wb-price-note">Оплата картой или через СБП, PDF — сразу после оплаты</div>
            </div>
            <TripwirePurchase />
            <p className="leadmagnet-note" style={{ textAlign: "center", marginTop: 8 }}>
              Оплачивая, вы соглашаетесь с{" "}
              <a href="/oferta">публичной офертой</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
