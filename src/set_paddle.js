export const initialPaddle = (size, paddel) => {
  paddel.x = size - 2;
  paddel.leftY = Math.floor(size / 2) - 1;
  paddel.rightY = paddel.leftY + paddel.width;
};
