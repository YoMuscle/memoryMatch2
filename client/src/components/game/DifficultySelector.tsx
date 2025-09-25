import { useMemoryGame } from "@/lib/stores/useMemoryGame";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function DifficultySelector() {
  const { setDifficulty } = useMemoryGame();

  const difficulties = [
    { level: 3, label: "Easy", description: "3 pairs - Perfect for beginners" },
    { level: 4, label: "Medium", description: "4 pairs - A gentle challenge" },
    { level: 5, label: "Normal", description: "5 pairs - Getting interesting" },
    { level: 6, label: "Hard", description: "6 pairs - Test your memory" },
    { level: 7, label: "Expert", description: "7 pairs - For memory masters" },
    { level: 8, label: "Master", description: "8 pairs - Ultimate challenge" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {difficulties.map((difficulty) => (
        <Card 
          key={difficulty.level}
          className="bg-white/10 border-white/20 hover:bg-white/20 transition-all duration-200 cursor-pointer transform hover:scale-105"
          onClick={() => setDifficulty(difficulty.level)}
        >
          <CardHeader className="text-center">
            <CardTitle className="text-white text-xl">{difficulty.label}</CardTitle>
            <CardDescription className="text-gray-300">
              {difficulty.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button 
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
              onClick={(e) => {
                e.stopPropagation();
                setDifficulty(difficulty.level);
              }}
            >
              Play with {difficulty.level} pairs
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
