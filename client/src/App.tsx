import { Suspense, useEffect, useState } from "react";
import "@fontsource/inter";
import { MemoryGame } from "./components/game/MemoryGame";
import "./styles/memory-game.css";

function App() {
  const [showGame, setShowGame] = useState(false);

  useEffect(() => {
    setShowGame(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center p-4">
      {showGame && (
        <Suspense fallback={
          <div className="text-white text-xl">Loading Memory Game...</div>
        }>
          <MemoryGame />
        </Suspense>
      )}
    </div>
  );
}

export default App;
