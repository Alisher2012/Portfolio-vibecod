import React, { useEffect, useMemo, useState } from 'react';

const TypingText = ({ words, typingSpeed = 90, deletingSpeed = 55, pause = 1200 }) => {
  const safeWords = useMemo(() => (words?.length ? words : ['React']), [words]);
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = safeWords[wordIndex % safeWords.length];

    if (!isDeleting && text === currentWord) {
      const timeout = setTimeout(() => setIsDeleting(true), pause);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(
      () => {
        if (isDeleting && text === '') {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % safeWords.length);
          return;
        }
        setText((prev) =>
          isDeleting ? currentWord.slice(0, prev.length - 1) : currentWord.slice(0, prev.length + 1)
        );
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [deletingSpeed, isDeleting, pause, safeWords, text, typingSpeed, wordIndex]);

  return (
    <span className="text-primary">
      {text}
      <span className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-primary align-middle" />
    </span>
  );
};

export default TypingText;
