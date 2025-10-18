squares.forEach(sq => sq.classList.add('square'));

let state = Array(9).fill(null);
let currentPlayer = 'X';

function handleClick(idx, el) {
  if (state[idx]) return;
  state[idx] = currentPlayer;
  el.textContent = currentPlayer;
  el.classList.add(currentPlayer);
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}
squares.forEach((el, idx) => el.addEventListener('click', () => handleClick(idx, el)));

squares.forEach((el, idx) => {
    el.addEventListener('mouseover', () => {
      if (!state[idx]) el.classList.add('hover');
    });
    el.addEventListener('mouseout', () => {
      el.classList.remove('hover');
    });
  });