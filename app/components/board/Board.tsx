import boardSize from "@/app/utility/boardSize";
import Card from "../cards/Card";
import { useRef, useState } from "react";

const Board = () => {
  const board = boardSize();
  const boardRefer = useRef<HTMLDivElement | null>(null);

  console.log(board);

  return (
    <div className="flex justify-between w-full h-full p-4">
      {board.map((column, colIndex) => (
        <div key={colIndex} className="flex flex-col w-[13%]">
          {column.map((card, rowIndex) => (
            <Card
              key={`${colIndex}-${rowIndex}`}
              row={rowIndex}
              col={colIndex}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default Board;
