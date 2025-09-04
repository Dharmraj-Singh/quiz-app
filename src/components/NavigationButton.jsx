// src/components/NavigationButtons.jsx
import React from "react";

/**
 * NavigationButtons Component
 * Provides navigation (Next, Previous, Submit) in the quiz
 *
 * Props:
 * - onNext (function): Go to next question
 * - onPrev (function): Go to previous question
 * - onSubmit (function): Finish quiz
 * - isLast (boolean): Whether this is the last question
 * - disableNext (boolean): Whether the next button is disabled
 */
export default function NavigationButtons({
  onNext,
  onPrev,
  onSubmit,
  isLast,
  disableNext,
}) {
  return (
    <div className="flex justify-between items-center mt-6 max-w-2xl mx-auto">
      {/* Previous button */}
      <button
        onClick={onPrev}
        className="px-5 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium transition-all"
      >
        Previous
      </button>

      {/* Next / Submit button */}
      {!isLast ? (
        <button
          onClick={onNext}
          disabled={disableNext}
          className={`px-6 py-2 rounded-xl font-medium transition-all
            ${
              disableNext
                ? "bg-gray-400 cursor-not-allowed text-white"
                : "bg-blue-600 hover:bg-blue-700 text-white shadow-md"
            }`}
        >
          Next
        </button>
      ) : (
        <button
          onClick={onSubmit}
          className="px-6 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white font-medium shadow-md transition-all"
        >
          Submit
        </button>
      )}
    </div>
  );
}
