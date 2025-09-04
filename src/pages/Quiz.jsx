import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ErrorState from "../components/ErrorState";
import Loader from "../components/Loader";
import ProgressBar from "../components/ProgressBar";
import QuestionCard from "../components/QuestionCard";
import Timer from "../components/Timer";
import { useQuiz } from "../contexts/QuizContext";

export default function Quiz() {
  const { state, loadQuestions, selectAnswer, markTimeout, next, prev, submit } = useQuiz();
  const navigate = useNavigate();

  useEffect(() => {
    // Load default questions on first mount if the quiz hasn't started yet.
    // Why: allows direct navigation to /quiz (or refresh) to still work.
    if (state.status === "idle") {
      loadQuestions({ amount: 10, difficulty: state.difficulty });
    }
  }, []);

  useEffect(() => {
    if (state.status === "finished") {
      navigate("/results");
    }
  }, [state.status]);

  if (state.status === "loading") return <Loader text="Loading questions..." />;
  if (state.status === "error") return <ErrorState message={state.error || "Failed to load"} onRetry={() => loadQuestions({ amount: 10, difficulty: state.difficulty })} />;
  if (state.status !== "inProgress") return null;
  if (!state.questions.length) return <ErrorState message="No questions found." onRetry={() => loadQuestions({ amount: 10, difficulty: state.difficulty })} />;

  const q = state.questions[state.currentIndex];
  const userAnswer = state.answers[q.id] || null;
  const locked = !!userAnswer; // lock UI after answer or timeout

  function handleSelect(opt) {
    if (locked) return;
    selectAnswer(q.id, opt);
  }

  function onTimeout() {
    if (!state.answers[q.id]) {
      markTimeout(q.id);
      // small delay then advance
      setTimeout(() => {
        if (state.currentIndex < state.questions.length - 1) next();
        else submit();
      }, 600);
    }
  }

  function onNext() {
    // must have answered or timed out to go next
    if (!state.answers[q.id]) return;
    if (state.currentIndex < state.questions.length - 1) next();
    else submit();
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <ProgressBar current={state.currentIndex} total={state.questions.length} />
      <div className="flex gap-6">
        <div className="flex-1">
          <QuestionCard
            question={q}
            userAnswer={userAnswer}
            onSelect={handleSelect}
            locked={locked}
          />
          <div className="mt-4 flex items-center justify-between">
            <div>
              <button onClick={() => prev()} disabled={state.currentIndex === 0} className="px-3 py-2 border rounded mr-2">Previous</button>
              <button onClick={onNext} className="px-3 py-2 bg-blue-600 text-white rounded" disabled={!userAnswer}> {state.currentIndex === state.questions.length - 1 ? "Finish" : "Next"} </button>
            </div>
            <div className="text-right">
              <Timer seconds={30} onTimeout={onTimeout} resetKey={q.id} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
