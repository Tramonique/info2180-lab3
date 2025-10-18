(function () {
    'use strict';
  
    document.addEventListener('DOMContentLoaded', () => {
      const board = document.getElementById('board');
      const squares = Array.from(board.querySelectorAll('div'));
      const status = document.getElementById('status');
      const newGameBtn = document.querySelector('.btn') || document.querySelector('button');
  
      // Exercise 1 — board styling
      squares.forEach(sq => sq.classList.add('square'));
  
      // Game state
      let state = Array(9).fill(null);
      let currentPlayer = 'X';
      let gameActive = true;
      const initialStatusText = status.textContent;
  
      // Winning lines
      const wins = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
      ];
  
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
  
        if (state.every(Boolean)) {
          status.textContent = 'Draw! Click New Game to play again.';
          status.classList.remove('you-won');
          gameActive = false;
          return;
        }
  
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
      }
  
      // Exercise 3 — hover effect
      squares.forEach((el, idx) => {
        el.addEventListener('mouseover', () => {
          if (gameActive && !state[idx]) el.classList.add('hover');
        });
        el.addEventListener('mouseout', () => el.classList.remove('hover'));
        el.addEventListener('click', () => handleClick(idx, el));
      });
  
      // Exercise 5 — New Game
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
    });
  })();
  