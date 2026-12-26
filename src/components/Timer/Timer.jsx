import { useEffect, useState } from 'react';
import TimerDisplay from './TimerDisplay';
import TimerControls from './TimerControls';

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [isRunning]);

  function back() {
    setSeconds(s => Math.max(0, s - 5));
  }
  function forward() {
    setSeconds(s => s + 5);
  }
  function reset() {
    setSeconds(0);
    setIsRunning(false);
  }

  return (
    <section>
      <h2>Таймер</h2>
      <TimerDisplay seconds={seconds} />
      <TimerControls
        isRunning={isRunning}
        onToggle={() => setIsRunning(r => !r)}
        onBack={back}
        onForward={forward}
        onReset={reset}
      />
    </section>
  );
}