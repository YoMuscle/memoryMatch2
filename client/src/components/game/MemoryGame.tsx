import { useMemoryGame } from "@/lib/stores/useMemoryGame";
import { DifficultySelector } from "./DifficultySelector";
import { GameBoard } from "./GameBoard";
import { WinScreen } from "./WinScreen";
import { Timer } from "./Timer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RotateCcw, Home } from "lucide-react";

export function MemoryGame() {
  const { gameState, resetGame, setDifficulty } = useMemoryGame();

  const handleNewGame = () => {
    resetGame();
  };

  const handleBackToMenu = () => {
    setDifficulty(null);
    resetGame();
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Memory Match Game</h1>
        <p className="text-gray-300">Test your memory by matching pairs of cards!</p>
      </div>

      {gameState.difficulty === null && (
        <DifficultySelector />
      )}

      {gameState.difficulty !== null && gameState.gameStatus !== 'won' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div className="flex gap-4">
              <Button
                onClick={handleNewGame}
                variant="outline"
                className="bg-white/10 text-white border-white/20 hover:bg-white/20"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                New Game
              </Button>
              <Button
                onClick={handleBackToMenu}
                variant="outline"
                className="bg-white/10 text-white border-white/20 hover:bg-white/20"
              >
                <Home className="w-4 h-4 mr-2" />
                Menu
              </Button>
            </div>
            <Card className="bg-white/10 border-white/20 px-4 py-2">
              <div className="text-white">
                <span className="text-sm">Moves: </span>
                <span className="font-bold text-lg">{gameState.moves}</span>
              </div>
            </Card>
          </div>
          <Timer />
          <GameBoard />
        </div>
      )}

      {gameState.gameStatus === 'won' && (
        <WinScreen />
      )}
    </div>
  );
}
