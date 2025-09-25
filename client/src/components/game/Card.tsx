import { useMemoryGame } from "@/lib/stores/useMemoryGame";
import { cn } from "@/lib/utils";

export interface CardType {
  id: string;
  symbol: string;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

interface CardProps {
  card: CardType;
}

export function Card({ card }: CardProps) {
  const { flipCard, gameState } = useMemoryGame();

  const handleClick = () => {
    if (card.isFlipped || card.isMatched || gameState.isProcessing) {
      return;
    }
    flipCard(card.id);
  };

  const isVisible = card.isFlipped || card.isMatched;

  return (
    <div 
      className={cn(
        "card-container",
        "relative w-24 h-24 cursor-pointer select-none",
        !isVisible && !gameState.isProcessing && "hover:scale-105",
        gameState.isProcessing && "pointer-events-none"
      )}
      onClick={handleClick}
    >
      <div className={cn(
        "card-inner",
        "relative w-full h-full transition-transform duration-500 transform-gpu",
        isVisible && "card-flipped"
      )}>
        {/* Card Back */}
        <div className="card-face card-back absolute w-full h-full bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg border-2 border-white/30 flex items-center justify-center shadow-lg">
          <div className="text-white text-3xl font-bold opacity-30">?</div>
          <div className="absolute inset-2 border border-white/20 rounded-md"></div>
        </div>
        
        {/* Card Front */}
        <div className="card-face card-front absolute w-full h-full bg-white rounded-lg border-2 border-gray-200 flex flex-col items-center justify-center shadow-lg">
          <div className="text-3xl mb-1">{card.emoji}</div>
          <div className="text-xs text-gray-600 font-medium capitalize">
            {card.symbol}
          </div>
        </div>
      </div>
    </div>
  );
}
