export const createBoard = (size, board, border) => {
  for (let row = 0; row < size; row++) {
    board.push([border]);
    for (let col = 1; col < size - 1; col++) {
      board[row][col] = "  ";
    }
    board[row].push(border);
  }

  const boundaryRows = [0, size - 1];
  for (const row of boundaryRows) {
    board[row].fill(border, 1, size - 1);
  }
};
