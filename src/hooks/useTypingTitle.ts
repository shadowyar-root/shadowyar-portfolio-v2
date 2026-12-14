import { useEffect, useState } from 'react';

const TITLE = 'SHADOWYAR';

export function useTypingTitle(): { text: string } {
  const [text, setText] = useState(TITLE);

  useEffect(() => {
    setText(TITLE);
  }, []);

  return { text };
}

