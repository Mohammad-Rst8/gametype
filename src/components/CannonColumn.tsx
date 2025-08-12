import React, { useCallback, useEffect, useState } from "react";

type CannonColumnProps = {
  onShoot: (letter: string) => void;
  keyMap?: Record<string, string>;
};

const LETTERS: readonly string[] = [
  "ا","ب","پ","ت","ث","ج","چ","ح","خ",
  "د","ذ","ر","ز","ژ","س","ش","ص","ض",
  "ط","ظ","ع","غ","ف","ق","ک","گ","ل",
  "م","ن","و","ه","ی"
];

export const CannonColumn: React.FC<CannonColumnProps> = ({ onShoot, keyMap }) => {
    const [activeLetter, setActiveLetter] = useState<string | null>(null);
    const triggerShoot = (letter: string) => {
      
      onShoot(letter);
      setActiveLetter(letter);
   
    setTimeout(() => setActiveLetter(null), 150);
  };
 const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if(`Key${e.key.toLocaleUpperCase()}` === e.code){
        alert("کیبوردتون رو فارسی کنید")     
      }
      const key = e.key;
      const mappedLetter = keyMap?.[key] || key;

      if (LETTERS.includes(mappedLetter)) {
        triggerShoot(mappedLetter);
      }
    },
    [keyMap]
  );


  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
  
      <div className="flex bg-amber-50 px-3 pb-1 rounded-b-full pt-2 items-center justify-center gap-3">
        {[...LETTERS].reverse().map((letter) => (
            <button
            key={letter}
            onClick={() => triggerShoot(letter)}
            className={`relative w-10 h-10 z-20 flex items-center justify-center rounded-full border-4 shadow-lg transition-transform 
              ${activeLetter === letter ? "scale-90 bg-gray-600 border-gray-500" : "bg-gray-800 border-gray-600 hover:scale-105"}`}
          >
         
            <span
              aria-hidden
              className="absolute top-8 z-0 w-2 h-4 rounded-b-sm bg-gray-600"
            />
          
            <span className="text-white text-xl font-semibold ">{letter}</span>
          </button>
        ))}
      </div>

  );
};

export default CannonColumn;
