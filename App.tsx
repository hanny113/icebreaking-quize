import React, { useState, useCallback, useMemo } from 'react';
import { emotionData } from './constants/emotionData';
import { EmotionCardData } from './types';
import EmotionCard from './components/EmotionCard';
import { SparklesIcon } from './components/icons/SparklesIcon';

// Switched to an MP3 audio file for maximum browser compatibility.
// This URL is from a reliable CDN (CodePen assets) to prevent loading issues.
const FLIP_SOUND_URL = 'https://assets.codepen.io/605876/flip.mp3';

const App: React.FC = () => {
  const [flippedState, setFlippedState] = useState<{ index: number; qIndex: number } | null>(null);

  // Pre-load the audio element for better performance and reliability.
  // useMemo ensures the Audio object is created only once.
  const flipSound = useMemo(() => {
    // This check prevents errors during server-side rendering.
    if (typeof Audio === 'undefined') return null;
    const audio = new Audio(FLIP_SOUND_URL);
    audio.volume = 0.3; // A non-intrusive volume level
    return audio;
  }, []);


  const handleCardClick = useCallback((index: number) => {
    // Play the pre-loaded sound effect.
    if (flipSound) {
      // Rewind to the start in case the sound is already playing from a rapid click.
      flipSound.currentTime = 0;
      flipSound.play().catch(error => {
        // Log a warning if the browser prevents playback, which can happen
        // due to strict autoplay policies, but don't crash the app.
        console.warn("Sound playback was prevented by the browser:", error);
      });
    }

    setFlippedState(prevState => {
      // If the same card is clicked
      if (prevState && prevState.index === index) {
        const nextQIndex = prevState.qIndex + 1;
        // If all questions are shown, flip back
        if (nextQIndex >= emotionData[index].questions.length) {
          return null;
        }
        // Show the next question
        return { ...prevState, qIndex: nextQIndex };
      } else {
        // If a new card is clicked, flip it and show the first question
        return { index: index, qIndex: 0 };
      }
    });
  }, [flipSound]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-pink-50 to-yellow-50 text-gray-800">
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <header className="text-center mb-8 sm:mb-12">
          <div className="flex items-center justify-center gap-3">
             <SparklesIcon className="w-8 h-8 text-yellow-500" />
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 tracking-tight">
              감정 카드 아이스브레이킹
            </h1>
             <SparklesIcon className="w-8 h-8 text-pink-500" />
          </div>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            마음에 드는 감정 카드를 선택하고, 나타나는 질문에 답하며 서로를 알아가 보세요!
          </p>
        </header>

        <main className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
          {emotionData.map((card: EmotionCardData, index: number) => (
            <EmotionCard
              key={card.emotion}
              data={card}
              isFlipped={flippedState?.index === index}
              onClick={() => handleCardClick(index)}
              qIndex={flippedState?.index === index ? flippedState.qIndex : 0}
            />
          ))}
        </main>
        
        <footer className="text-center mt-12 text-gray-500 text-sm">
            <p>© 2025 뽀송보건실 All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;