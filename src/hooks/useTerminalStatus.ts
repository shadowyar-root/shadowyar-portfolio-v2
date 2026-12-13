import { useEffect, useState } from 'react';

const TERMINAL_MESSAGES = [
  'ShadowYar — student, developer, Linux enthusiast',
  'HTML · CSS · Python · Linux · English',
  'system status: ONLINE',
];

export function useTerminalStatus(): string {
  const [message, setMessage] = useState(TERMINAL_MESSAGES[0]);

  useEffect(() => {
    let messageIndex = 0;
    const interval = window.setInterval(() => {
      messageIndex = (messageIndex + 1) % TERMINAL_MESSAGES.length;
      setMessage(TERMINAL_MESSAGES[messageIndex]);
    }, 2200);
    return () => window.clearInterval(interval);
  }, []);

  return message;
}
