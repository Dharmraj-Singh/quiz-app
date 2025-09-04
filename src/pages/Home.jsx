import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuiz } from "../contexts/QuizContext";
import { getHighScores } from "../lib/storage";

export default function Home() {
  const navigate = useNavigate();
  const { loadQuestions, setDifficulty } = useQuiz();
  const [difficulty, setLocalDifficulty] = useState("easy");
  const [loading, setLoading] = useState(false);
  const highs = useMemo(() => getHighScores().slice(-5).reverse(), []);

  async function startQuiz() {
    setLoading(true);
    setDifficulty(difficulty);
    await loadQuestions({ amount: 10, difficulty });
    setLoading(false);
    navigate("/quiz");
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl p-6 shadow">
        <h1 className="text-2xl font-semibold mb-2">Take the Quiz</h1>
        <p className="text-sm text-gray-600 mb-4">5–10 questions, one at a time. Timer per question: 30s.</p>

        <div className="mb-4">
          <label className="block text-sm mb-2">Select difficulty</label>
          <select value={difficulty} onChange={(e)=> setLocalDifficulty(e.target.value)} className="p-2 border rounded">
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        <div className="flex items-center space-x-3">
          <button onClick={startQuiz} disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded" aria-busy={loading} aria-disabled={loading}>{loading ? "Loading..." : "Start Quiz"}</button>
          <button onClick={() => { loadQuestions({ amount: 5, difficulty: 'easy' }); navigate("/quiz"); }} className="px-4 py-2 border rounded">Quick Start</button>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-2xl p-6 shadow">
        <h2 className="text-lg font-semibold mb-3">Recent High Scores</h2>
        {highs.length === 0 ? (
          <div className="text-sm text-gray-500">No high scores yet. Complete a quiz to record your score.</div>
        ) : (
          <ul className="text-sm space-y-2">
            {highs.map((h, i) => (
              <li key={i} className="flex justify-between border-b last:border-b-0 pb-2">
                <span>{new Date(h.when).toLocaleString()}</span>
                <span className="font-medium">{h.score}/{h.total} • {h.difficulty}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
