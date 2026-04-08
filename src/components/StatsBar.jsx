import { useState, useEffect } from 'react';
import { getWordCount, getCharCount } from '../utils/textProcessing';

export default function StatsBar({ text }) {
  const [isPlaying, setIsPlaying] = useState(false);

  // Stop synthesis when component unmounts
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  if (!text) return null;

  const words = getWordCount(text);
  const chars = getCharCount(text);
  
  // Avg reading speed is ~238 words per minute
  const readingTimeSecs = Math.ceil((words / 238) * 60);
  const readTimeFormatted = readingTimeSecs < 60 
    ? `${readingTimeSecs} sec read` 
    : `${Math.round(readingTimeSecs / 60)} min read`;

  // Sentiment baseline (very simple matching for positive/negative words)
  const positiveWords = ['good', 'great', 'awesome', 'excellent', 'happy', 'love', 'best', 'clean', 'perfect'];
  const negativeWords = ['bad', 'terrible', 'awful', 'worst', 'sad', 'hate', 'dirty', 'broken', 'error'];
  
  let score = 0;
  const lowerText = text.toLowerCase();
  
  positiveWords.forEach(w => { if(lowerText.includes(w)) score++; });
  negativeWords.forEach(w => { if(lowerText.includes(w)) score--; });

  let sentiment = 'Neutral 😐';
  if (score > 1) sentiment = 'Positive 😃';
  else if (score < 0) sentiment = 'Negative 🙁';

  const toggleSpeech = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      // Chunking text because extremely long texts can crash some browsers' TTS
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3 mt-3 animate-fade-in">
      <span className="stat-pill text-xs text-indigo-400 border-indigo-500/20 bg-indigo-500/10">
        📝 {words} Words
      </span>
      <span className="stat-pill text-xs text-cyan-400 border-cyan-500/20 bg-cyan-500/10">
        🔤 {chars} Chars
      </span>
      <span className="stat-pill text-xs text-purple-400 border-purple-500/20 bg-purple-500/10">
        ⏱️ {readTimeFormatted}
      </span>
      <span className="stat-pill text-xs text-emerald-400 border-emerald-500/20 bg-emerald-500/10">
        {sentiment}
      </span>
      <button 
        onClick={toggleSpeech}
        className={`stat-pill text-xs transition-colors cursor-pointer flex items-center gap-1.5 ${
          isPlaying 
            ? 'text-rose-400 border-rose-500/30 bg-rose-500/20 hover:bg-rose-500/30' 
            : 'text-amber-400 border-amber-500/20 bg-amber-500/10 hover:bg-amber-500/20'
        }`}
        title="Listen to text out loud"
      >
        <span>{isPlaying ? '⏹️ Stop' : '▶️ Listen'}</span>
      </button>
    </div>
  );
}
