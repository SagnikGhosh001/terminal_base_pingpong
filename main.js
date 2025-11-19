import { createBoard } from "./src/create_board.js";
import {
  ball,
  BALL_EMOJI,
  BOARD,
  BORDER,
  paddel,
  PADDLE_EMOJI,
} from "./src/data.js";
import { clearBall, displayBall } from "./src/display_ball.js";
import { displayBoard } from "./src/display_board.js";
import { clearPaddle, displayPaddle } from "./src/display_paddle.js";
import { movePaddle } from "./src/move_paddle.js";
import { initialBall } from "./src/set_ball.js";
import { initialPaddle } from "./src/set_paddle.js";

const takingInput = () => {
  return prompt("Input");
};

const changePaddle = (size) => {
  const input = takingInput();
  clearPaddle(size, BOARD);
  clearBall(ball, BOARD);
  movePaddle(input, paddel, ball, BOARD);
  displayPaddle(size, BOARD, paddel, PADDLE_EMOJI);
  displayBall(BOARD, ball, BALL_EMOJI);
  displayBoard(BOARD);
  changePaddle(size);
};

const main = (args) => {
  const size = +args[0] || 30;
  createBoard(size, BOARD, BORDER);
  initialPaddle(size, paddel);
  displayPaddle(size, BOARD, paddel, PADDLE_EMOJI);
  initialBall(ball, size);
  displayBall(BOARD, ball, BALL_EMOJI);
  displayBoard(BOARD);
  changePaddle(size);
};

main(Deno.args);
