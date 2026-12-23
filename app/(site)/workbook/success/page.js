import FormsDisabledNotice from "@/components/FormsDisabledNotice";

export const metadata = {
  title: "Воркбук — оплата",
  robots: { index: false, follow: false },
};

export default function WorkbookSuccessPage() {
  return (
    <section>
      <div className="wrap">
        <div className="page-header">
          <div className="eyebrow">Воркбук</div>
          <h1>Спасибо за покупку</h1>
          <p className="lede">
            Оплата теперь проходит через ВКонтакте — после неё мы вручную присылаем ссылку
            на воркбук в личные сообщения. Обычно это занимает не больше пары часов.
            Если ссылка не пришла — напишите нам, проверим:
          </p>
        </div>
        <FormsDisabledNotice />
      </div>
    </section>
  );
}
