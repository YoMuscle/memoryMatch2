import { useMemoryGame } from "@/lib/stores/useMemoryGame";
import { useAudio } from "@/lib/stores/useAudio";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, RotateCcw, Home, Clock } from "lucide-react";
import { useEffect } from "react";

// Format time from milliseconds to MM:SS
const formatTime = (ms: number): string => {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export function WinScreen() {
  const { gameState, resetGame, setDifficulty, getBestScore } = useMemoryGame();
  const { playSuccess } = useAudio();

  useEffect(() => {
    // Play success sound when component mounts
    playSuccess();
  }, [playSuccess]);

  const handleNewGame = () => {
    resetGame();
  };

  const handleBackToMenu = () => {
    setDifficulty(null);
    resetGame();
  };

  const getDifficultyLabel = (level: number) => {
    const labels: { [key: number]: string } = {
      3: "Easy",
      4: "Medium", 
      5: "Normal",
      6: "Hard",
      7: "Expert",
      8: "Master"
    };
    return labels[level] || "Unknown";
  };

  const bestScore = getBestScore(gameState.difficulty!);
  const isNewBest = bestScore && gameState.gameTime === bestScore.time && gameState.moves === bestScore.moves;

  return (
    <div className="text-center space-y-6">
      <div className="text-6xl animate-bounce">🎉</div>
      
      <Card className="bg-white/10 border-white/20 max-w-md mx-auto">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Trophy className="w-16 h-16 text-yellow-400" />
          </div>
          <CardTitle className="text-white text-3xl mb-2">
            Congratulations!
          </CardTitle>
          <p className="text-gray-300">
            You've successfully matched all pairs!
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-white/10 rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-white">
              <span>Difficulty:</span>
              <span className="font-bold">
                {getDifficultyLabel(gameState.difficulty!)} ({gameState.difficulty} pairs)
              </span>
            </div>
            <div className="flex justify-between text-white">
              <span>Completion Time:</span>
              <span className="font-bold text-lg text-green-400 flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {formatTime(gameState.gameTime)}
                {isNewBest && <span className="text-yellow-400 text-sm">🏆 New Best!</span>}
              </span>
            </div>
            <div className="flex justify-between text-white">
              <span>Total Moves:</span>
              <span className="font-bold text-lg text-yellow-400">
                {gameState.moves}
              </span>
            </div>
          </div>
          
          <div className="flex gap-3">
            <Button 
              onClick={handleNewGame}
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Play Again
            </Button>
            <Button 
              onClick={handleBackToMenu}
              variant="outline"
              className="flex-1 bg-white/10 text-white border-white/20 hover:bg-white/20"
            >
              <Home className="w-4 h-4 mr-2" />
              Menu
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
