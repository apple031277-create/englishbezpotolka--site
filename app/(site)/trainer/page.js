import FormsDisabledNotice from "@/components/FormsDisabledNotice";

export const metadata = {
  title: "Тренажёр",
  robots: { index: false, follow: false }, // служебная страница — не для поиска
};

export default function TrainerPage() {
  return (
    <section>
      <div className="wrap">
        <div className="page-header">
          <div className="eyebrow">Тренажёр</div>
          <h1>Тренажёр переезжает</h1>
          <p className="lede">
            Старые ссылки с доступом сейчас не работают — сайт переехал на новую платформу.
            Если вы покупали доступ к тренажёру, напишите нам — вышлем рабочую ссылку в течение дня:
          </p>
        </div>
        <FormsDisabledNotice />
      </div>
    </section>
  );
}
