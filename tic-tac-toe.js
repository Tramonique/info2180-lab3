// INFO2180 Lab 3 — Tic‑Tac‑Toe behavior
// You must NOT edit index.html or tic-tac-toe.css. Place this file beside them.

(function () {
    'use strict';
  
    document.addEventListener('DOMContentLoaded', () => {
      const board = document.getElementById('board');
      const squares = Array.from(board.querySelectorAll('div'));
      const status = document.getElementById('status');
      const newGameBtn = document.querySelector('.btn') || document.querySelector('button');
  
      // Exercise 1 — layout the board by adding the "square" class to each cell
      squares.forEach(sq => sq.classList.add('square'));
  
      // Game state
      let state = Array(9).fill(null); // null | 'X' | 'O'
      let currentPlayer = 'X';
      let gameActive = true;
      const initialStatusText = status.textContent; // restore on reset
  
      // Utility: winning lines (indexing into 0..8)
      const wins = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
      ];
  
      function checkWinner() {
        for (const [a, b, c] of wins) {
          const va = state[a], vb = state[b], vc = state[c];
          if (va && va === vb && vb === vc) {
            return va; // 'X' or 'O'
          }
        }
        return null;
      }
  
      function declareWinner(player) {
        status.textContent = `Congratulations! ${player} is the Winner!`;
        status.classList.add('you-won');
        gameActive = false;
      }
  
      function handleClick(idx, el) {
        if (!gameActive) return;            // Ignore clicks after game ends
        if (state[idx]) return;             // Exercise 6 — disallow changing filled squares
  
        // Exercise 2 — mark X or O and style
        state[idx] = currentPlayer;
        el.textContent = currentPlayer;
        el.classList.add(currentPlayer);
  
        // Exercise 4 — check for winner and update status
        const winner = checkWinner();
        if (winner) {
          declareWinner(winner);
          return;
        }
  
        // Check draw
        if (state.every(Boolean)) {
          status.textContent = 'Draw! Click New Game to play again.';
          status.classList.remove('you-won');
          gameActive = false;
          return;
        }
  
        // Switch player
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
      }
  
      // Exercise 3 — hover effect
      squares.forEach((el, idx) => {
        el.addEventListener('mouseover', () => {
          // add hover only if empty and game still active for nicer UX
          if (gameActive && !state[idx]) el.classList.add('hover');
        });
        el.addEventListener('mouseout', () => {
          el.classList.remove('hover');
        });
        el.addEventListener('click', () => handleClick(idx, el));
      });
  
      // Exercise 5 — reset game on New Game button
      function reset() {
        state = Array(9).fill(null);
        currentPlayer = 'X';
        gameActive = true;
        status.textContent = initialStatusText;
        status.classList.remove('you-won');
        squares.forEach(el => {
          el.textContent = '';
          el.classList.remove('X');
          el.classList.remove('O');
          el.classList.remove('hover');
        });
      }
  
      if (newGameBtn) {
        newGameBtn.addEventListener('click', reset);
      }
    });
  })();
  