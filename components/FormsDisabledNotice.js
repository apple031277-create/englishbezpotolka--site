const SOCIAL_LINKS = [
  { label: "Telegram-канал", href: "https://t.me/englishbezpotolka" },
  { label: "ВКонтакте", href: "https://vk.ru/englishbezpotolka" },
  { label: "Макс", href: "https://max.ru/channel_englishbezpotolka" },
];

export default function FormsDisabledNotice({
  className = "",
  intro = "Запись на встречу, вопрос или покупка воркбука — пока через соцсети:",
}) {
  return (
    <div className={`contact-form forms-disabled-notice ${className}`.trim()}>
      <p>{intro}</p>
      <div className="social-grid">
        {SOCIAL_LINKS.map((link) => (
          <a className="social-pill" href={link.href} target="_blank" rel="noopener noreferrer" key={link.label}>
            <span>
              <span className="dot" />
              {link.label}
            </span>
            <span className="arrow">→</span>
          </a>
        ))}
      </div>
    </div>
  );
}
