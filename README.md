# Tic Tac Toe

An interactive Tic-Tac-Toe game built with HTML, CSS, and JavaScript. Play against another player, keep track of scores across rounds, and customize player names.

## Features

- **Two-player gameplay** - Play Tic-Tac-Toe locally with two players.
- **Custom player names** - Enter player names before starting a game.
- **Interactive game board** - Place X and O markers on a 3×3 grid.
- **Turn indicators** - Highlight the current player.
- **Win detection** - Automatically detect winning combinations.
- **Draw detection** - Detect when the board is full without a winner.
- **Score tracking** - Keep track of each player's wins across multiple rounds.
- **Alternating starters** - Alternate the starting player between completed rounds.
- **Round reset** - Start a new round while keeping the current scores.
- **Interactive UI** - Hover previews, winning and losing field highlights, animated buttons, and transitions.
- **Form validation** - Use HTML form validation when entering player names.

## Tech Stack

- HTML
- CSS
- JavaScript

## Implementation Highlights

- Factory functions and closures to organize the game logic into separate modules.
- Separates board management, player management, and game control.
- Event delegation for handling board interactions, round resets, and new game actions.
- Uses the DOM API to update the game board and player displays.
- Uses CSS custom properties for consistent colors, sizing, and shadows.
- CSS pseudo-elements for hover previews and game-state visual effects.
- CSS transitions and transforms for interactive animations.