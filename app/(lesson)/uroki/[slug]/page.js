import { notFound } from "next/navigation";
import { getLesson, getLessonSlugs } from "@/lib/lessons";
import LessonBoard from "@/components/lesson/LessonBoard";

export const dynamicParams = false;

export function generateStaticParams() {
  return getLessonSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) return {};

  return {
    title: lesson.title,
    robots: { index: false, follow: false },
  };
}

export default async function LessonPage({ params }) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  return (
    <section>
      <div className="wrap">
        <div className="lesson-header">
          <div className="eyebrow">{lesson.level}</div>
          <h1>{lesson.title}</h1>
          <p>
            <a href={lesson.source.url} target="_blank" rel="noopener noreferrer">
              {lesson.source.label}
            </a>
          </p>
        </div>
        <LessonBoard lesson={lesson} />
      </div>
    </section>
  );
}
