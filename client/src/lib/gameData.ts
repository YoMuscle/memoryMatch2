import { CardType } from "@/components/game/Card";

// Game symbols with their emojis
const gameSymbols = [
  { symbol: "cat", emoji: "🐱" },
  { symbol: "dog", emoji: "🐶" },
  { symbol: "fox", emoji: "🦊" },
  { symbol: "bear", emoji: "🐻" },
  { symbol: "panda", emoji: "🐼" },
  { symbol: "tiger", emoji: "🐯" },
  { symbol: "lion", emoji: "🦁" },
  { symbol: "elephant", emoji: "🐘" },
  { symbol: "monkey", emoji: "🐵" },
  { symbol: "rabbit", emoji: "🐰" },
  { symbol: "horse", emoji: "🐴" },
  { symbol: "cow", emoji: "🐮" },
  { symbol: "pig", emoji: "🐷" },
  { symbol: "frog", emoji: "🐸" },
  { symbol: "chicken", emoji: "🐔" },
  { symbol: "penguin", emoji: "🐧" },
  // Objects
  { symbol: "car", emoji: "🚗" },
  { symbol: "bike", emoji: "🚲" },
  { symbol: "house", emoji: "🏠" },
  { symbol: "tree", emoji: "🌳" },
  { symbol: "flower", emoji: "🌸" },
  { symbol: "sun", emoji: "☀️" },
  { symbol: "moon", emoji: "🌙" },
  { symbol: "star", emoji: "⭐" },
  { symbol: "heart", emoji: "❤️" },
  { symbol: "diamond", emoji: "💎" },
  { symbol: "crown", emoji: "👑" },
  { symbol: "key", emoji: "🔑" },
  { symbol: "gift", emoji: "🎁" },
  { symbol: "balloon", emoji: "🎈" },
  { symbol: "cake", emoji: "🎂" },
  { symbol: "pizza", emoji: "🍕" },
];

// Fisher-Yates shuffle algorithm
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Generate a unique ID
function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

// Generate cards for the game
export function generateCards(pairs: number): CardType[] {
  // Select random symbols for this game
  const selectedSymbols = shuffleArray(gameSymbols).slice(0, pairs);
  
  // Create pairs of cards
  const cards: CardType[] = [];
  
  selectedSymbols.forEach((symbolData) => {
    // Create two cards for each symbol (a pair)
    cards.push({
      id: generateId(),
      symbol: symbolData.symbol,
      emoji: symbolData.emoji,
      isFlipped: false,
      isMatched: false,
    });
    
    cards.push({
      id: generateId(),
      symbol: symbolData.symbol,
      emoji: symbolData.emoji,
      isFlipped: false,
      isMatched: false,
    });
  });
  
  // Shuffle the cards
  return shuffleArray(cards);
}
