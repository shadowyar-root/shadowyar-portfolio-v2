import { useEffect, useState } from 'react';

const WORDS = ['SHADOWYAR', 'WEB DEVELOPER'];
const DELETE_DELAY = 100;
const TYPE_DELAY = 150;
const PAUSE_DELAY = 1800;
const SWITCH_DELAY = 500;

export function useTypingTitle(): { text: string } {
  const [text, setText] = useState(WORDS[0]);

  useEffect(() => {
    let wordIndex = 0;
    let characterIndex = WORDS[0].length;
    let isDeleting = true;
    let timer: number;

    const run = () => {
      const currentWord = WORDS[wordIndex];

      if (isDeleting) {
        characterIndex -= 1;
        setText(currentWord.slice(0, characterIndex));
        if (characterIndex === 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % WORDS.length;
          timer = window.setTimeout(run, SWITCH_DELAY);
          return;
        }
        timer = window.setTimeout(run, DELETE_DELAY);
        return;
      }

      characterIndex += 1;
      setText(currentWord.slice(0, characterIndex));
      if (characterIndex === currentWord.length) {
        isDeleting = true;
        timer = window.setTimeout(run, PAUSE_DELAY);
        return;
      }
      timer = window.setTimeout(run, TYPE_DELAY);
    };

    timer = window.setTimeout(run, PAUSE_DELAY);
    return () => window.clearTimeout(timer);
  }, []);

  return { text };
}
