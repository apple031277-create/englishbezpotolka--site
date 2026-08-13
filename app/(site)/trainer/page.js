import TrainerGate from "@/components/TrainerGate";

export const metadata = {
  title: "Тренажёр",
  robots: { index: false, follow: false }, // приватная, доступ по токену — не для поиска
};

export default async function TrainerPage({ searchParams }) {
  const { token } = await searchParams;

  return (
    <section>
      <div className="wrap">
        <TrainerGate token={typeof token === "string" ? token : null} />
      </div>
    </section>
  );
}
