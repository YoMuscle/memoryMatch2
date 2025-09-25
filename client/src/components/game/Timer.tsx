import { useEffect } from "react";
import { useMemoryGame } from "@/lib/stores/useMemoryGame";
import { Card } from "@/components/ui/card";
import { Clock, Trophy } from "lucide-react";

// Format time from milliseconds to MM:SS
const formatTime = (ms: number): string => {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export function Timer() {
  const { gameState, updateTimer, getBestScore } = useMemoryGame();

  // Update timer every second during gameplay
  useEffect(() => {
    if (gameState.gameStatus === 'playing' && gameState.startTime && !gameState.endTime) {
      const interval = setInterval(() => {
        updateTimer();
      }, 100); // Update every 100ms for smooth timer

      return () => clearInterval(interval);
    }
  }, [gameState.gameStatus, gameState.startTime, gameState.endTime, updateTimer]);

  if (!gameState.difficulty) return null;

  const bestScore = getBestScore(gameState.difficulty);
  const currentTime = gameState.gameTime;

  return (
    <div className="flex gap-4 justify-center mb-4">
      {/* Current Timer */}
      <Card className="bg-white/10 border-white/20 px-4 py-2">
        <div className="flex items-center gap-2 text-white">
          <Clock className="w-4 h-4" />
          <div className="text-center">
            <div className="text-xs opacity-75">Time</div>
            <div className="font-bold text-lg">
              {formatTime(currentTime)}
            </div>
          </div>
        </div>
      </Card>

      {/* Best Score */}
      {bestScore && (
        <Card className="bg-white/10 border-white/20 px-4 py-2">
          <div className="flex items-center gap-2 text-white">
            <Trophy className="w-4 h-4 text-yellow-400" />
            <div className="text-center">
              <div className="text-xs opacity-75">Best</div>
              <div className="font-bold text-lg">
                {formatTime(bestScore.time)}
              </div>
              <div className="text-xs opacity-75">
                {bestScore.moves} moves
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}