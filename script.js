const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

const NO_RESULT = Object.freeze({
  winner: null,
  isDraw: false,
  winningCombination: null,
});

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

function playerManager(playerOne, playerTwo) {
  const players = [
    { name: playerOne?.trim() || "Player One", marker: "X" },
    { name: playerTwo?.trim() || "Player Two", marker: "O" },
  ];

  let currentIndex = 0;

  const getPlayerNames = () => players.map(player => player.name);
  const getCurrentPlayer = () => ({ ...players[currentIndex] });
  const switchPlayer = () => { currentIndex = 1 - currentIndex; };
  const setStarter = (roundCount) => { currentIndex = roundCount % 2; };

  return { getPlayerNames, getCurrentPlayer, switchPlayer, setStarter };
}

function gameController(playerOneName, playerTwoName) {
  const board = createBoard();
  const players = playerManager(playerOneName, playerTwoName);

  let isGameActive = true;
  let lastPlayer = null;
  let roundResult = NO_RESULT;
  let finishedRounds = 0;
  const winCount = { X: 0, O: 0 };

  const getGameState = () => ({
    board: board.getBoardState(),
    playerNames: players.getPlayerNames(),
    currentPlayer: players.getCurrentPlayer(),
    isGameActive,
    lastPlayer: lastPlayer && { ...lastPlayer },
    ...roundResult,
    winCount: { ...winCount },
  });

  const resetRound = () => {
    board.clearBoard();
    players.setStarter(finishedRounds);
    isGameActive = true;
    lastPlayer = null;
    roundResult = NO_RESULT;

    return getGameState();
  };

  const playMove = (position) => {
    if (!isGameActive) return getGameState();

    const player = players.getCurrentPlayer();
    const validMove = board.placeMarker(position, player.marker);
    if (!validMove) return getGameState();

    lastPlayer = player;
    roundResult = checkGameOver(board.getBoardState());

    if (roundResult.winner) {
      winCount[player.marker]++;
    }

    if (roundResult.winner || roundResult.isDraw) {
      finishedRounds++;
      isGameActive = false;
    } else {
      players.switchPlayer();
    }

    return getGameState();
  } 
  
  return { getGameState, playMove, resetRound };
}

function checkGameOver(board) {
  const winningCombination =
    WINNING_COMBINATIONS.find(([a, b, c]) => 
      board[a] !== null && board[a] === board[b] && board[b] === board[c]
    );

  const winner = winningCombination ? board[winningCombination[0]] : null;
  const isDraw = !winner && board.every(value => value !== null);

  return { winner, isDraw, winningCombination };
}

function displayController() {
  const domElements = {
    page: document.querySelector(".page-container"),
    boardButtons: document.querySelectorAll(".board-container button"),
    resetGameBtn: document.querySelector(".reset-game"),
    dialog: document.getElementById("dialog"),
    form: document.getElementById("players-form"),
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
  let game = null;

  domElements.form.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(domElements.form);

    game = gameController(
      formData.get("player-one"),
      formData.get("player-two"),
    );

    domElements.dialog.close();
    
    display(game.getGameState());
  });

  domElements.dialog.addEventListener("close", () => {
    domElements.form.reset();
  });

  domElements.page.addEventListener("click", (e) => {
      if (e.target.closest(".new-game")) {
      domElements.dialog.showModal();
      return;
    }

    if (e.target.closest(".reset-game")) {
      if (game) display(game.resetRound());
      return;
    }

    const boardButton = e.target.closest(".board-container button");
    if (!boardButton || !game) return;
    
    display(game.playMove(Number(boardButton.value)));
  });
})();

