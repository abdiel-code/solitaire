const boardSize = () => {
  const totalColumns = 7;

  return Array.from({ length: totalColumns }, (_, colIndex) =>
    Array.from({ length: colIndex + 1 }, (_, rowIndex) => ({
      row: rowIndex,
      col: colIndex,
    })),
  );
};

export default boardSize;
