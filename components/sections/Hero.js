import Image from "next/image";
import heroImage from "@/public/images/hero-natalia.jpg";

const doors = [
  {
    label: "Взрослым",
    links: [
      { href: "/level-up", text: "Хотите повысить уровень английского — вам сюда" },
      { href: "/exams", text: "Хотите сдать международный экзамен — вам сюда" },
    ],
  },
  {
    label: "Школьникам и родителям",
    links: [
      { href: "/ege", text: "Готовитесь к ЕГЭ — вам сюда" },
      { href: "/olympiads", text: "Готовитесь к олимпиаде — вам сюда" },
    ],
  },
];

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-wave" />
      <div className="hero-wave two" />
      <div className="wrap">
        <div className="hero-inner">
          <div>
            <div className="eyebrow">Наталья Боброва · 26 лет преподаю английский</div>
            <h1>Английский без потолка</h1>
            <div className="hero-doors">
              {doors.map((door) => (
                <div className="door-card" key={door.label}>
                  <div className="door-label">{door.label}</div>
                  <div className="door-links">
                    {door.links.map((link) => (
                      <a href={link.href} key={link.href}>
                        {link.text}
                        <span className="arrow">→</span>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="avatar-circle">
            <Image src={heroImage} alt="" fill sizes="200px" priority />
          </div>
        </div>
      </div>
    </header>
  );
}
