// Results page renders final score and a per-question summary.
// Why: gives feedback and supports replay via Restart while keeping state in context.
import React from "react";
import { useNavigate } from "react-router-dom";
import { useQuiz } from "../contexts/QuizContext";

export default function Results() {
  const { state, restart } = useQuiz();
  const navigate = useNavigate();

  if (state.status !== "finished") {
    return <div className="text-center py-8">No results yet. Start the quiz first.</div>;
  }

  const total = state.questions.length;
  const correct = state.score;
  const pct = Math.round((correct / total) * 100);

  function onRestart() {
    restart(state.difficulty);
    navigate("/");
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow text-center">
        <h2 className="text-2xl font-semibold">You scored {correct} / {total}</h2>
        <p className="text-sm text-gray-600">({pct}%)</p>
        <div className="mt-4">
          <button onClick={onRestart} className="px-4 py-2 bg-blue-600 text-white rounded">Restart Quiz</button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow">
        <h3 className="font-semibold mb-4">Summary</h3>
        <div className="space-y-4">
          {state.questions.map((q, i) => {
            const ans = state.answers[q.id];
            const user = ans ? ans.selected : null;
            const correctFlag = ans ? ans.correct : false;
            return (
              <div key={q.id} className="p-3 rounded border">
                <div className="flex justify-between">
                  <div className="font-medium">Q{i+1}. {q.question}</div>
                  <div className="text-sm text-gray-500">{q.difficulty}</div>
                </div>
                <div className="mt-2 text-sm">
                  <div>Your answer: <span className={`${correctFlag ? "text-green-600" : "text-red-600"} font-medium`}>{user ?? "— (no answer)"}</span></div>
                  <div>Correct answer: <span className="font-medium">{q.correctAnswer}</span></div>
                  {ans && ans.timedOut && <div className="text-xs text-gray-500">Timed out</div>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
