/*
 * ShadowYar Portfolio — Main JavaScript
 *
 * This file contains the site's small interactive features:
 * 1. Mobile navigation
 * 2. Animated homepage title
 * 3. Rotating terminal-style status messages
 * 4. Skill-bar reveal animations
 *
 * The terminal panel is decorative. This script does not run shell commands.
 */

'use strict';

// Short helper for selecting the first element that matches a CSS selector.
const $ = (selector) => document.querySelector(selector);

/* -------------------------------------------------------------------------- */
/* Mobile navigation                                                          */
/* -------------------------------------------------------------------------- */

const menuButton = $('.menu');
const navigation = $('.nav');

if (menuButton && navigation) {
  // Keep the button's accessibility state in sync with the visible menu.
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  // Close the menu after a visitor chooses a navigation link.
  navigation.querySelectorAll('a[href]').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });

  // Escape closes an open mobile menu for keyboard users.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });
}

/* -------------------------------------------------------------------------- */
/* Homepage typing animation                                                  */
/* -------------------------------------------------------------------------- */

const typingElement = $('.typing');

if (typingElement) {
  // Keep this list to the two identity labels used by the homepage design.
  const words = ['SHADOWYAR', "Junior Web Developer"];
  const deleteDelay = 100; // Delay between deleting characters, in milliseconds.
  const typeDelay = 200; // Delay between typing characters, in milliseconds.
  const pauseDelay = 1800; // Pause after a complete label is displayed.
  const switchDelay = 500; // Pause before typing the next label.

  let wordIndex = 0;
  let characterIndex = words[0].length;
  let isDeleting = true;

  // Update the visible title one character at a time.
  function runTypingAnimation() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      characterIndex -= 1;
      typingElement.textContent = currentWord.slice(0, characterIndex);

      if (characterIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        window.setTimeout(runTypingAnimation, switchDelay);
        return;
      }

      window.setTimeout(runTypingAnimation, deleteDelay);
      return;
    }

    const nextWord = words[wordIndex];
    characterIndex += 1;
    typingElement.textContent = nextWord.slice(0, characterIndex);

    if (characterIndex === nextWord.length) {
      isDeleting = true;
      window.setTimeout(runTypingAnimation, pauseDelay);
      return;
    }

    window.setTimeout(runTypingAnimation, typeDelay);
  }

  // Render the initial label immediately, then begin the animation.
  typingElement.textContent = words[0];
  window.setTimeout(runTypingAnimation, pauseDelay);
}

/* -------------------------------------------------------------------------- */
/* Decorative terminal status messages                                       */
/* -------------------------------------------------------------------------- */

const terminalOutput = $('.term-output');

if (terminalOutput) {
  // These messages are visual text only; no terminal command is executed.
  const terminalMessages = [
    'ShadowYar — Student, Junior Developer, Linux enthusiast',
    'HTML · CSS · JavaScript . MySQL . Python · Linux',
    'system status: ONLINE',
  ];
  let messageIndex = 0;

  // Cycle through the status messages while the homepage is open.
  window.setInterval(() => {
    terminalOutput.textContent = terminalMessages[messageIndex];
    messageIndex = (messageIndex + 1) % terminalMessages.length;
  }, 2200);
}

/* -------------------------------------------------------------------------- */
/* Skill-bar reveal animation                                                 */
/* -------------------------------------------------------------------------- */

const progressBars = document.querySelectorAll('.meter i, .langbar i');

if (progressBars.length) {
  // Save each bar's target width before setting its animated starting width.
  progressBars.forEach((bar) => {
    const inlineWidth = bar.style.width;
    if (inlineWidth) {
      bar.dataset.width = inlineWidth;
    }
    bar.style.width = '0';
  });

  // Use IntersectionObserver so bars animate when they enter the viewport.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target;
            bar.style.width = bar.dataset.width || '65%';
            currentObserver.unobserve(bar); // Animate each bar only once.
          }
        });
      },
      { threshold: 0.2 }
    );

    progressBars.forEach((bar) => observer.observe(bar));
  } else {
    // Fallback for browsers that do not support IntersectionObserver.
    progressBars.forEach((bar) => {
      bar.style.width = bar.dataset.width || '65%';
    });
  }
}
