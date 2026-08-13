"use client";

import { useEffect, useState } from "react";
import TrainerApp from "./trainer/TrainerApp";

export default function TrainerGate({ token }) {
  const [state, setState] = useState(token ? "checking" : "no-token");
  const [product, setProduct] = useState(null);

  useEffect(() => {
    if (!token) return;

    let cancelled = false;
    async function check() {
      try {
        const res = await fetch(`/api/words/validate-token?token=${encodeURIComponent(token)}`);
        if (cancelled) return;
        if (!res.ok) {
          setState("denied");
          return;
        }
        const data = await res.json();
        setProduct(data.product);
        setState("granted");
      } catch {
        if (!cancelled) setState("denied");
      }
    }
    check();
    return () => {
      cancelled = true;
    };
  }, [token]);

  if (state === "checking") {
    return (
      <div className="page-header">
        <div className="eyebrow">Тренажёр</div>
        <h1>Проверяем доступ…</h1>
      </div>
    );
  }

  if (state === "no-token") {
    return (
      <div className="page-header">
        <div className="eyebrow">Тренажёр</div>
        <h1>Нужна ссылка с доступом</h1>
        <p className="lede">
          Откройте тренажёр по ссылке из письма после покупки. Если у вас пока нет доступа —
          начните с бесплатных 10 слов или гайда на 20 слов.
        </p>
        <a className="btn btn-primary" href="/words">
          К странице «Слова»
        </a>
      </div>
    );
  }

  if (state === "denied") {
    return (
      <div className="page-header">
        <div className="eyebrow">Тренажёр</div>
        <h1>Ссылка недействительна</h1>
        <p className="lede">
          Такой ссылки нет в системе или доступ по ней отключён. Если вы уверены, что покупали
          доступ — напишите на{" "}
          <a href="mailto:natalia.bobrova03@yandex.ru">natalia.bobrova03@yandex.ru</a>, пришлём
          ссылку заново.
        </p>
        <a className="btn btn-primary" href="/words">
          К странице «Слова»
        </a>
      </div>
    );
  }

  return <TrainerApp token={token} product={product} />;
}
