"use client";

import { useState } from "react";
import Menu from "./components/menu/Menu";
import Board from "./components/board/Board";

export default function Home() {
  const [isMenuOpened, setMenuOpened] = useState(true);
  const [startGame, setStartGame] = useState(false);

  const handleStartGame = () => {
    setStartGame(true);
    setMenuOpened(false);
  };

  return (
    <main className="bg-gray-700 w-full h-screen">
      <Menu isMenuOpened={isMenuOpened} handleStartGame={handleStartGame} />
      {startGame && <Board />}
    </main>
  );
}
