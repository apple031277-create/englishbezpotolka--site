import grandTour from "./grand-tour-k7q2m.json";

const all = [grandTour];

const bySlug = Object.fromEntries(all.map((lesson) => [lesson.slug, lesson]));

export function getLesson(slug) {
  return bySlug[slug] || null;
}

export function getLessonSlugs() {
  return all.map((lesson) => lesson.slug);
}
