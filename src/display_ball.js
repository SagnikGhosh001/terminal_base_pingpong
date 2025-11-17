export const clearBall = (ball, board) => {
  board[ball.x].fill("  ", ball.y, ball.y + 1);
};

export const displayBall = (board, ball, ballEmoji) => {
  board[ball.x].fill(ballEmoji, ball.y, ball.y + 1);
};
