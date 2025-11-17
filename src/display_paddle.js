export const clearPaddle = (size, board) => {
  board[size - 2].fill("  ", 1, board.length - 1);
};

export const displayPaddle = (size, board, paddel, paddelEmoji) => {
  board[size - 2].fill(paddelEmoji, paddel.leftY, paddel.rightY);
};
