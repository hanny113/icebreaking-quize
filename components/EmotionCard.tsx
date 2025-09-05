
import React from 'react';
import { EmotionCardData } from '../types';

interface EmotionCardProps {
  data: EmotionCardData;
  isFlipped: boolean;
  onClick: () => void;
  qIndex: number;
}

const EmotionCard: React.FC<EmotionCardProps> = ({ data, isFlipped, onClick, qIndex }) => {
  const currentQuestion = data.questions[qIndex] || data.questions[0];
  const totalQuestions = data.questions.length;

  return (
    <div
      className="w-full aspect-square cursor-pointer group perspective-1000"
      onClick={onClick}
      aria-label={`${data.emotion} 카드, ${isFlipped ? `질문 ${qIndex + 1} 표시됨` : '클릭하여 질문 보기'}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick()}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 ease-in-out transform-style-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Card Front */}
        <div className="absolute w-full h-full backface-hidden rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
          <img
            src={data.image_url}
            alt={data.emotion}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-40 transition-all duration-300"></div>
          <div className="absolute bottom-0 left-0 p-4">
            <h3 className="text-white text-xl font-bold tracking-wide drop-shadow-md">
              {data.emotion}
            </h3>
          </div>
        </div>

        {/* Card Back */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-gradient-to-br from-indigo-400 to-pink-400 rounded-xl overflow-hidden shadow-xl flex flex-col items-center justify-center p-4 text-center">
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white text-xs font-bold bg-black/20 px-2 py-1 rounded-full">
            {qIndex + 1} / {totalQuestions}
          </div>
          
          <p className="text-base sm:text-lg font-semibold text-white drop-shadow-md">
            {currentQuestion}
          </p>

          <div className="absolute bottom-3 sm:bottom-4 text-white text-xs opacity-70 px-2">
            카드를 클릭하여 다음 질문 보기
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmotionCard;
