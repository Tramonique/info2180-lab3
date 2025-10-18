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

  const status = document.getElementById('status');
  const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  let gameActive = true;
  
  function checkWinner() {
    for (const [a,b,c] of wins) {
      if (state[a] && state[a] === state[b] && state[b] === state[c]) return state[a];
    }
    return null;
  }
  
  function handleClick(idx, el) {
    if (!gameActive || state[idx]) return;
    state[idx] = currentPlayer;
    el.textContent = currentPlayer;
    el.classList.add(currentPlayer);
  
    const winner = checkWinner();
    if (winner) {
      status.textContent = `Congratulations! ${winner} is the Winner!`;
      status.classList.add('you-won');
      gameActive = false;
      return;
    }
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  }


  const newGameBtn = document.querySelector('.btn') || document.querySelector('button');
  const initialStatusText = status.textContent;
  
  function reset() {
    state = Array(9).fill(null);
    currentPlayer = 'X';
    gameActive = true;
    status.textContent = initialStatusText;
    status.classList.remove('you-won');
    squares.forEach(el => {
      el.textContent = '';
      el.classList.remove('X','O','hover');
    });
  }
  if (newGameBtn) newGameBtn.addEventListener('click', reset);


  function handleClick(idx, el) {
    if (!gameActive || state[idx]) return;
  
    state[idx] = currentPlayer;
    el.textContent = currentPlayer;
    el.classList.add(currentPlayer);
  
    const winner = checkWinner();
    if (winner) {
      status.textContent = `Congratulations! ${winner} is the Winner!`;
      status.classList.add('you-won');
      gameActive = false;
      return;
    }
  
    if (state.every(Boolean)) {
      status.textContent = 'Draw! Click New Game to play again.';
      status.classList.remove('you-won');
      gameActive = false;
      return;
    }
  
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  }