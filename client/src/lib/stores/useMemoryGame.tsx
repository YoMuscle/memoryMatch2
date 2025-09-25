import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { CardType } from "@/components/game/Card";
import { generateCards } from "@/lib/gameData";
import { useAudio } from "./useAudio";

type GameStatus = 'playing' | 'won';

interface GameState {
  difficulty: number | null;
  cards: CardType[];
  flippedCards: string[];
  moves: number;
  gameStatus: GameStatus;
  isProcessing: boolean;
}

interface MemoryGameState {
  gameState: GameState;
  
  // Actions
  setDifficulty: (level: number | null) => void;
  flipCard: (cardId: string) => void;
  resetGame: () => void;
}

export const useMemoryGame = create<MemoryGameState>()(
  subscribeWithSelector((set, get) => ({
    gameState: {
      difficulty: null,
      cards: [],
      flippedCards: [],
      moves: 0,
      gameStatus: 'playing',
      isProcessing: false,
    },

    setDifficulty: (level: number | null) => {
      if (level === null) {
        set({
          gameState: {
            difficulty: null,
            cards: [],
            flippedCards: [],
            moves: 0,
            gameStatus: 'playing',
            isProcessing: false,
          }
        });
      } else {
        const newCards = generateCards(level);
        set({
          gameState: {
            difficulty: level,
            cards: newCards,
            flippedCards: [],
            moves: 0,
            gameStatus: 'playing',
            isProcessing: false,
          }
        });
      }
    },

    flipCard: (cardId: string) => {
      const { gameState } = get();
      if (gameState.isProcessing) return;

      const card = gameState.cards.find(c => c.id === cardId);
      if (!card || card.isFlipped || card.isMatched) return;

      // If this is the first card or no cards are flipped
      if (gameState.flippedCards.length === 0) {
        set({
          gameState: {
            ...gameState,
            cards: gameState.cards.map(c => 
              c.id === cardId ? { ...c, isFlipped: true } : c
            ),
            flippedCards: [cardId]
          }
        });
        return;
      }

      // If this is the second card
      if (gameState.flippedCards.length === 1) {
        const firstCardId = gameState.flippedCards[0];
        const firstCard = gameState.cards.find(c => c.id === firstCardId);
        
        // Flip the second card
        const updatedCards = gameState.cards.map(c => 
          c.id === cardId ? { ...c, isFlipped: true } : c
        );

        set({
          gameState: {
            ...gameState,
            cards: updatedCards,
            flippedCards: [firstCardId, cardId],
            moves: gameState.moves + 1,
            isProcessing: true
          }
        });

        // Check for match after a short delay
        setTimeout(() => {
          const { gameState: currentState } = get();
          const newFirstCard = currentState.cards.find(c => c.id === firstCardId);
          const newSecondCard = currentState.cards.find(c => c.id === cardId);

          if (newFirstCard && newSecondCard && newFirstCard.symbol === newSecondCard.symbol) {
            // Match found!
            const { playSuccess } = useAudio.getState();
            playSuccess();

            const matchedCards = currentState.cards.map(c => 
              c.id === firstCardId || c.id === cardId 
                ? { ...c, isMatched: true, isFlipped: false } 
                : c
            );

            // Check if all cards are matched
            const allMatched = matchedCards.every(c => c.isMatched);

            set({
              gameState: {
                ...currentState,
                cards: matchedCards,
                flippedCards: [],
                isProcessing: false,
                gameStatus: allMatched ? 'won' : 'playing'
              }
            });
          } else {
            // No match, flip cards back
            const { playHit } = useAudio.getState();
            playHit();

            set({
              gameState: {
                ...currentState,
                cards: currentState.cards.map(c => 
                  c.id === firstCardId || c.id === cardId 
                    ? { ...c, isFlipped: false } 
                    : c
                ),
                flippedCards: [],
                isProcessing: false
              }
            });
          }
        }, 1000);
      }
    },

    resetGame: () => {
      const { gameState } = get();
      if (gameState.difficulty) {
        const newCards = generateCards(gameState.difficulty);
        set({
          gameState: {
            ...gameState,
            cards: newCards,
            flippedCards: [],
            moves: 0,
            gameStatus: 'playing',
            isProcessing: false,
          }
        });
      }
    }
  }))
);
