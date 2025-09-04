export default function OptionButton({ label, selected, disabled, onClick, isCorrect, showResult }) {
  // showResult: when true, reveal correct/incorrect colors
  let base = "w-full text-left px-4 py-3 rounded-lg border transition";
  let classes = base + " bg-white border-gray-200";

  if (!showResult && selected) {
    classes += " ring-2 ring-offset-1 ring-blue-300";
  }

  if (showResult) {
    if (isCorrect) {
      classes += " bg-green-50 border-green-400";
    } else if (selected && !isCorrect) {
      classes += " bg-red-50 border-red-400";
    } else {
      classes += " opacity-80";
    }
  }

  return (
    <button onClick={onClick} disabled={disabled} className={classes}>
      {label}
    </button>
  );
}
