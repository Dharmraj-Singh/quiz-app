// Loader communicates background work to users and assistive tech.
// Why: better perceived latency and accessibility via aria-live and role=status.
export default function Loader({ text = "Loading..." }) {
  return (
    <div className="flex items-center justify-center py-12" role="status" aria-live="polite" aria-busy="true">
      <div className="text-gray-500">{text}</div>
    </div>
  );
}
