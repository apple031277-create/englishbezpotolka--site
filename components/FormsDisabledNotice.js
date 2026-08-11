export default function FormsDisabledNotice({ className = "" }) {
  return (
    <div className={`contact-form forms-disabled-notice ${className}`.trim()}>
      <p>Приём заявок временно приостановлен. Загляните чуть позже — скоро вернём форму.</p>
    </div>
  );
}
