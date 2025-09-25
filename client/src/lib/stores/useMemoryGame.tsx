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
  startTime: number | null;
  endTime: number | null;
  gameTime: number;
}

interface MemoryGameState {
  gameState: GameState;
  bestScores: { [difficulty: number]: { time: number; moves: number } };
  
  // Actions
  setDifficulty: (level: number | null) => void;
  flipCard: (cardId: string) => void;
  resetGame: () => void;
  getBestScore: (difficulty: number) => { time: number; moves: number } | null;
  updateTimer: () => void;
}

// Load best scores from localStorage
const loadBestScores = (): { [difficulty: number]: { time: number; moves: number } } => {
  try {
    const saved = localStorage.getItem('memoryGameBestScores');
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
};

// Save best scores to localStorage
const saveBestScores = (scores: { [difficulty: number]: { time: number; moves: number } }) => {
  try {
    localStorage.setItem('memoryGameBestScores', JSON.stringify(scores));
  } catch (e) {
    console.warn('Failed to save best scores:', e);
  }
};

export const useMemoryGame = create<MemoryGameState>()(
  subscribeWithSelector((set, get) => ({
    gameState: {
      difficulty: null,
      cards: [],
      flippedCards: [],
      moves: 0,
      gameStatus: 'playing',
      isProcessing: false,
      startTime: null,
      endTime: null,
      gameTime: 0,
    },
    bestScores: loadBestScores(),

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
            startTime: null,
            endTime: null,
            gameTime: 0,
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
            startTime: null,
            endTime: null,
            gameTime: 0,
          }
        });
      }
    },

    flipCard: (cardId: string) => {
      const { gameState } = get();
      if (gameState.isProcessing) return;

      const card = gameState.cards.find(c => c.id === cardId);
      if (!card || card.isFlipped || card.isMatched) return;

      // Start timer on first card flip
      const now = Date.now();
      const startTime = gameState.startTime || now;

      // If this is the first card or no cards are flipped
      if (gameState.flippedCards.length === 0) {
        set({
          gameState: {
            ...gameState,
            cards: gameState.cards.map(c => 
              c.id === cardId ? { ...c, isFlipped: true } : c
            ),
            flippedCards: [cardId],
            startTime: startTime,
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
            isProcessing: true,
            startTime: startTime,
          }
        });

        // Check for match after a short delay
        setTimeout(() => {
          const { gameState: currentState, bestScores } = get();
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
            const endTime = allMatched ? Date.now() : null;
            const gameTime = allMatched && currentState.startTime ? 
              endTime! - currentState.startTime : currentState.gameTime;

            let newBestScores = bestScores;
            
            // Update best score if game is won
            if (allMatched && currentState.difficulty) {
              const currentBest = bestScores[currentState.difficulty];
              const isNewBest = !currentBest || 
                gameTime < currentBest.time || 
                (gameTime === currentBest.time && currentState.moves < currentBest.moves);
              
              if (isNewBest) {
                newBestScores = {
                  ...bestScores,
                  [currentState.difficulty]: { time: gameTime, moves: currentState.moves }
                };
                saveBestScores(newBestScores);
              }
            }

            set({
              gameState: {
                ...currentState,
                cards: matchedCards,
                flippedCards: [],
                isProcessing: false,
                gameStatus: allMatched ? 'won' : 'playing',
                endTime,
                gameTime,
              },
              bestScores: newBestScores,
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
            startTime: null,
            endTime: null,
            gameTime: 0,
          }
        });
      }
    },

    getBestScore: (difficulty: number) => {
      const { bestScores } = get();
      return bestScores[difficulty] || null;
    },

    updateTimer: () => {
      const { gameState } = get();
      if (gameState.startTime && !gameState.endTime && gameState.gameStatus === 'playing') {
        const now = Date.now();
        const currentTime = now - gameState.startTime;
        set({
          gameState: {
            ...gameState,
            gameTime: currentTime,
          }
        });
      }
    },
  }))
);
