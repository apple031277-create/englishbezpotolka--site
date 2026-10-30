const letter = (i) => String.fromCharCode(65 + i);
const isPlainObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

// Берёт из сохранённой строки только то, что относится к блокам урока и имеет ожидаемую форму.
export function parseStoredState(raw, lesson) {
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return {};
  }
  if (!isPlainObject(parsed)) return {};

  const state = {};
  for (const block of lesson.blocks) {
    const saved = block.id ? parsed[block.id] : undefined;
    if (isPlainObject(saved) && isPlainObject(saved.answers)) {
      state[block.id] = {
        answers: saved.answers,
        checked: saved.checked === true,
        revealed: saved.revealed === true,
      };
    }
  }
  return state;
}

// Текстовая копия ответов ученицы для сохранения урока насовсем.
export function buildAnswersText(lesson, blockState, date = new Date()) {
  const lines = [lesson.title, `Saved: ${date.toISOString().slice(0, 10)}`, ""];

  for (const block of lesson.blocks) {
    const answers = blockState[block.id]?.answers ?? {};

    if (block.type === "quiz") {
      lines.push(`## ${block.title}`);
      block.questions.forEach((q, i) => {
        const picked = answers[i];
        const option = q.options[picked];
        lines.push(`${i + 1}. ${q.prompt}`);
        lines.push(`   ${option === undefined ? "—" : `${letter(picked)}. ${option}`}`);
      });
      lines.push("");
    } else if (block.type === "gapfill") {
      lines.push(`## ${block.title}`);
      block.items.forEach((item, i) => {
        const value = String(answers[i] ?? "").trim();
        const filled = item.text.replace("{}", value ? `[${value}]` : "[ ___ ]");
        const head = item.lead ? `${item.lead}\n   Key word: ${item.keyword}\n   ` : "";
        lines.push(`${i + 1}. ${head}${filled}`);
      });
      lines.push("");
    } else if (block.type === "matching") {
      lines.push(`## ${block.title}`);
      block.pairs.forEach((pair, t) => {
        const definition = block.pairs[answers[t]]?.definition ?? "—";
        lines.push(`${letter(t)}. ${pair.term} → ${definition}`);
      });
      lines.push("");
    }
  }

  return lines.join("\n");
}
