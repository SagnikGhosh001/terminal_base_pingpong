import { BORDER } from "./data.js";

const direction = { a: [-1, 0], d: [1, 0] };

const isTouchLeft = (ball, paddel) =>
  ball.x - ball.velX === paddel.x &&
  (ball.y + ball.velY === paddel.leftY + 1 ||
    ball.y + ball.velY === paddel.leftY ||
    ball.y + ball.velY === paddel.leftY);

const isTouchRight = (ball, paddel) =>
  ball.x + ball.velX === paddel.x &&
  (ball.y + ball.velY === paddel.rightY - 1 ||
    ball.y + ball.velY === paddel.rightY ||
    ball.y + ball.velY === paddel.rightY);

const isTouchMiddle = (ball, paddel) =>
  ball.x + ball.velX === paddel.x &&
  ball.y + ball.velY > paddel.leftY - 1 &&
  ball.y + ball.velY < paddel.rightY - 1;

const isTouchBorder = (board, ball) =>
  board[ball.x + ball.velX][ball.y + ball.velY] === BORDER;

const moveBall = (ball, paddel, board) => {
  if (ball.x + ball.velX === 0) {
    ball.velX = -ball.velX;
  }

  if (isTouchMiddle(ball, paddel)) {
    ball.velX = -ball.velX;
    ball.velY = 0;
  }

  if (isTouchLeft(ball, paddel)) {
    ball.velX = -1;
    ball.velY = -1;
  }

  if (!isTouchLeft(ball, paddel) && isTouchRight(ball, paddel)) {
    ball.velX = -1;
    ball.velY = 1;
  }

  if (isTouchBorder(board, ball)) {
    ball.velY = -ball.velY;
  }

  ball.x += ball.velX;
  ball.y += ball.velY;
};

export const movePaddle = (input, paddel, ball, board) => {
  if (ball.x + ball.velX === board.length - 1) {
    prompt("You lost");
    Deno.exit(1);
  }
  console.clear();
  let changeDirecetion = direction[input]
    ? direction[input]
    : paddel.previousMove;
  if (
    paddel.leftY + changeDirecetion[0] === 0 ||
    paddel.rightY + changeDirecetion[0] === board[0].length
  ) {
    changeDirecetion = [0, 0];
  }

  paddel.previousMove = changeDirecetion;
  paddel.leftY += changeDirecetion[0];
  paddel.rightY = paddel.leftY + paddel.width;

  moveBall(ball, paddel, board);
};
