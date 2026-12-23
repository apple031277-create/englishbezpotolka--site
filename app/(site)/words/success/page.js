import FormsDisabledNotice from "@/components/FormsDisabledNotice";

export const metadata = {
  title: "Словарный гайд — оплата",
  robots: { index: false, follow: false },
};

export default function WordsSuccessPage() {
  return (
    <section>
      <div className="wrap">
        <div className="page-header">
          <div className="eyebrow">Словарный гайд</div>
          <h1>Спасибо за покупку</h1>
          <p className="lede">
            Оплата теперь проходит через ВКонтакте — после неё мы вручную присылаем PDF
            гайда в личные сообщения. Обычно это занимает не больше пары часов. Если файл
            не пришёл — напишите нам, проверим:
          </p>
        </div>
        <FormsDisabledNotice />
      </div>
    </section>
  );
}
