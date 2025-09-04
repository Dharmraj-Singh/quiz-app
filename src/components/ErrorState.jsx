// ErrorState displays a clear error with an optional retry action.
// Why: centralizes error UI and makes it accessible with role=alert.
export default function ErrorState({ message, onRetry }) {
  return (
    <div className="text-center py-8" role="alert" aria-live="assertive">
      <p className="text-red-600 mb-4">{message}</p>
      {onRetry && <button onClick={onRetry} className="px-4 py-2 bg-red-500 text-white rounded" aria-label="Retry loading">Retry</button>}
    </div>
  );
}
