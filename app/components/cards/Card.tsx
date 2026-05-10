import { useRef, useLayoutEffect, useState } from "react";

type CardProps = {
  col: number;
  row: number;
};

const Card = ({ col, row }: CardProps) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [cardHeight, setCardHeight] = useState(0);
  const overlapFactor = 1.4 - col / 10;

  useLayoutEffect(() => {
    if (!cardRef.current) return;
    setCardHeight(cardRef.current.getBoundingClientRect().height);
  }, []);

  return (
    <div
      ref={cardRef}
      className="flex w-full h-50 border-2 border-white justify-center bg-black text-white"
      style={{
        marginTop: row === 0 ? 0 : `-${cardHeight / overlapFactor}px`,
      }}
    >
      <p>Card Slot</p>
    </div>
  );
};

export default Card;
