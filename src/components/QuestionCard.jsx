// src/components/QuestionCard.jsx
// Presentational component for a single multiple-choice question.
// Why: isolates rendering and selection UI, keeps the page component thin.
import React from "react";

// Aligned with usage in pages/Quiz.jsx
// Props:
// - question: { id, question, options, correctAnswer, difficulty }
// - userAnswer: { selected, correct, timedOut } | null
// - onSelect: (option: string) => void
// - locked: boolean (disable selection after answer/timeout)
export default function QuestionCard({ question, userAnswer, onSelect, locked }) {
  const selectedValue = userAnswer ? userAnswer.selected : null;

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <div className="text-lg font-medium mb-4" dangerouslySetInnerHTML={{ __html: question.question }} />

      <div className="grid gap-3">
        {question.options.map((opt, idx) => {
          const isSelected = selectedValue === opt;
          const base = "w-full text-left px-4 py-3 rounded-xl border transition-all duration-200";
          const classes = isSelected
            ? `${base} bg-blue-600 text-white border-blue-600`
            : `${base} bg-gray-50 hover:bg-gray-100 border-gray-300`;
          return (
            <button
              key={idx}
              onClick={() => onSelect(opt)}
              disabled={locked}
              className={classes}
              dangerouslySetInnerHTML={{ __html: opt }}
            />
          );
        })}
      </div>
    </div>
  );
}
