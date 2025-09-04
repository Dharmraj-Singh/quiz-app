
import localQuestions from "../data/questions.json";
import { decodeUrl3986, shuffle, uid } from "./utils";

/**
 * Fetches questions from OpenTDB. If it fails, returns local questions.
 * amount: number
 * difficulty: 'easy'|'medium'|'hard'|undefined
 */
export async function fetchQuestions({ amount = 10, difficulty } = {}) {
  const base = `https://opentdb.com/api.php?amount=${amount}&type=multiple&encode=url3986${difficulty ? `&difficulty=${difficulty}` : ""}`;
  try {
    const res = await fetch(base, { cache: "no-store" });
    if (!res.ok) throw new Error("Network response not ok");
    const json = await res.json();
    if (!json.results || json.results.length === 0) throw new Error("No questions returned");

    const normalized = json.results.map((q, idx) => {
      const question = decodeUrl3986(q.question);
      const correct = decodeUrl3986(q.correct_answer);
      const incorrect = q.incorrect_answers.map(a => decodeUrl3986(a));
      const options = shuffle([correct, ...incorrect]);
      return {
        id: uid(),
        question,
        options,
        correctAnswer: correct,
        difficulty: q.difficulty || "easy"
      };
    });
    return normalized.slice(0, amount);
  } catch (err) {
    console.warn("OpenTDB fetch failed, using local questions:", err);
    // ensure local data has options & correctAnswer (it does in our file)
    return localQuestions.slice(0, amount).map((q) => ({ ...q }));
  }
}
