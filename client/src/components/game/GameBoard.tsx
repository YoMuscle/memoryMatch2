import { useMemoryGame } from "@/lib/stores/useMemoryGame";
import { Card as GameCard } from "./Card";

export function GameBoard() {
  const { gameState } = useMemoryGame();

  if (!gameState.cards.length) {
    return (
      <div className="text-white text-center">
        <p>Loading game...</p>
      </div>
    );
  }

  // Calculate grid layout based on number of cards
  const totalCards = gameState.cards.length;
  const cols = totalCards <= 8 ? 4 : totalCards <= 12 ? 4 : 6;

  return (
    <div 
      className="game-board mx-auto"
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: '1rem',
        maxWidth: `${cols * 120}px`,
      }}
    >
      {gameState.cards.map((card) => (
        <GameCard
          key={card.id}
          card={card}
        />
      ))}
    </div>
  );
}
