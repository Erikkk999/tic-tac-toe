function createBoard() {
  const board = Array(9).fill(null);

  const placeMarker = (position, marker) => {
    if (!Number.isInteger(position) || position < 0 || position > 8) {
        return false;
    }

    if (board[position] !== null) return false;
    board[position] = marker;

    return true;
  };

  const getBoardState = () => [...board];
  const clearBoard = () => board.fill(null); 

  return { getBoardState, placeMarker, clearBoard };
}

function playerManager() {
  const playerOne = "Player One";
  const playerTwo = "Player Two";

  const players = [
    { name: playerOne, marker: "X" },
    { name: playerTwo, marker: "O" },
  ];

  let currentPlayer = players[0];

  const getCurrentPlayer = () => currentPlayer;

  const switchPlayer = () => {
    currentPlayer = currentPlayer === players[0]
      ? players[1]
      : players[0];
  };

  const resetPlayer = () => { currentPlayer = players[0]; };

  return { getCurrentPlayer, switchPlayer, resetPlayer };
}

function gameController() {
  const board = createBoard();
  const players = playerManager();

  let gameStatus = "NEW_GAME";
  let moveStatus = null;

  const isGameActive = () =>
    ["NEW_GAME", "IN_PROGRESS"].includes(gameStatus);

  let moveCount = 0;

  const resetRound = () => {
    board.clearBoard();
    players.resetPlayer();
    gameStatus = "NEW_GAME";
    moveStatus = null;
    moveCount = 0;
    
    return getGameState();
  };

  const getGameState = () => {
    return {
      board: board.getBoardState(),
      currentPlayer: players.getCurrentPlayer(),
      gameStatus,
      moveStatus,
      moveCount,
    };
  };

  const playMove = (position) => {
    if (!isGameActive()) {
      return getGameState();
    }

    moveStatus =
      board.placeMarker(position, players.getCurrentPlayer().marker);

    if (!moveStatus) {
      return getGameState();
    }

    const boardState = board.getBoardState();
    const gameResult = checkGameOver(boardState);

    moveCount++;

    if (gameResult.winner) {
      gameStatus = "GAME_WON";
    } else if (gameResult.isDraw) {
      gameStatus = "GAME_DRAW";
    } else {
      gameStatus = "IN_PROGRESS";
      players.switchPlayer();
    }

    return { ...getGameState(), ...gameResult };
  } 
  
  return { getGameState, playMove, resetRound };
}

function checkGameOver(board) {
  const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];

  const winningCombination =
    winningCombinations.find((combination) => {
      const [ firstIndex, secondIndex, thirdIndex ] = combination;
      const marker = board[firstIndex];

      return marker !== null
        && board[firstIndex] === board[secondIndex]
        && board[secondIndex] === board[thirdIndex];
    });

  const winner = winningCombination
    ? board[winningCombination[0]]
    : null;

  const isDraw = !winner && board.every(value => value !== null);

  return { winner, isDraw };
}

function displayController() {
  const domElements = {
    page: document.querySelector(".page-container"),
    boardButtons: document.querySelectorAll(".board-container button"),
    resetGameBtn: document.querySelector(".reset-game"),
  };

  const displayBoard = (state) => {
    const { board } = state;

    domElements.boardButtons.forEach((button, index) => {
      const marker = board[index];
      button.textContent = marker ?? "";
    });
  };

  const display = (state) => {
    if (!state) return;

    displayBoard(state);
  }

  return { domElements, display };
}

const initialState = (() => {
  const { domElements, display } = displayController();

  const game = gameController();

  domElements.page.addEventListener("click", (e) => {
    if (e.target.closest(".reset-game")) {
      if (game) display(game.resetRound());
      return;
    }

    const boardButton = e.target.closest(".board-container button");
    if (!boardButton || !game) return;
    
    display(game.playMove(Number(boardButton.value)));
  });
})();