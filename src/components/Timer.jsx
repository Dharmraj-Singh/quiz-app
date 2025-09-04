// Timer counts down per question and triggers onTimeout when it reaches zero.
// Why: encourages timely answers and enables an auto-advance flow when combined with submit/next.
import React, { useEffect, useState } from "react";

export default function Timer({ seconds = 30, onTimeout, resetKey }) {
  const [time, setTime] = useState(seconds);

  useEffect(() => {
    setTime(seconds);
  }, [seconds, resetKey]);

  useEffect(() => {
    if (time <= 0) {
      onTimeout && onTimeout();
      return;
    }
    const t = setTimeout(() => setTime(time - 1), 1000);
    return () => clearTimeout(t);
  }, [time, onTimeout]);

  return (
    <div className="text-sm text-gray-700" aria-live="polite" aria-atomic="true">
      Time left: <span className="font-medium" aria-label={`Time left ${time} seconds`}>{String(time).padStart(2, "0")}s</span>
    </div>
  );
}
