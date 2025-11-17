export const displayBoard = (board) => {
  for (let i = 0; i < board.length; i++) {
    console.log(board[i].join(""));
  }
};
