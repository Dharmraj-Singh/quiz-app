// ProgressBar shows overall progress for the quiz.
// Why: provides orientation and supports keyboard/screen readers via ARIA.
export default function ProgressBar({ current, total }) {
  const pct = Math.round(((current + 1) / total) * 100);
  return (
    <div className="mb-4" aria-label="Quiz progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
      <div className="flex justify-between text-sm text-gray-600 mb-1"> 
        <div>Question {current + 1} of {total}</div>
        <div>{pct}%</div>
      </div>
      <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
        <div style={{ width: `${pct}%` }} className="h-2 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
      </div>
    </div>
  );
}
