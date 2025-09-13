import React, { useState, useEffect } from 'react';

const motivationalTexts = [
  "Code like nobody's watching! 💻",
  "Bugs are just features in disguise! 🐛",
  "Keep calm and git commit! 📝",
  "There are only 10 types of people...",
  "May the source be with you! ⭐",
  "In code we trust! 🙏",
  "404: Motivation not found... wait, here it is! 🎯",
  "Compiling... Success! Now fix that one warning 😅",
  "Powered by coffee and determination! ☕",
  "Remember: It's not a bug, it's an undocumented feature! 📚",
  "Think twice, code once! 🤔",
  "Debugging is like being a detective in a crime movie where you're also the murderer! 🕵️",
  "Code is poetry written for machines! 🎭",
  "Every expert was once a beginner! 🌱",
  "The best error message is the one that never shows up! ✨",
  "Clean code always looks like it was written by someone who cares! 💎",
  "Programming is thinking, not typing! 🧠",
  "Make it work, make it right, make it fast! 🚀",
  "Code review: Because even Shakespeare had an editor! 📖",
  "Refactoring is like doing a puzzle with pieces that change shape! 🧩"
];

export const MotivationalText: React.FC = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      
      setTimeout(() => {
        setCurrentTextIndex((prev) => (prev + 1) % motivationalTexts.length);
        setIsVisible(true);
      }, 250);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-8 flex items-center justify-center">
      <p 
        className={`splash-text text-center transition-all duration-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}
      >
        {motivationalTexts[currentTextIndex]}
      </p>
    </div>
  );
};