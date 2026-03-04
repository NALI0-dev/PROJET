const app = document.getElementById("app");

let highScore = 0;
let gameInterval;
let snake;
let food;
let direction;
let nextDirection;
let score;
let gameSpeed;

const GRID_SIZE = 20;
const CELL_SIZE = 20;

function snakeMenu() {
  app.innerHTML = `
    <h2>Snake</h2>
    <div class="snake-info">
      <p>🏆 Meilleur score : <strong>${highScore}</strong></p>
      <p class="instructions">Utilise les flèches du clavier pour diriger le serpent</p>
    </div>
    <div class="menu-buttons">
      <button onclick="startSnake()">Commencer</button>
      <a href="index.html" class="button-link" style="background: #94a3b8;">Retour au Menu</a>
    </div>
  `;
}

function startSnake() {
  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 }
  ];
  direction = { x: 1, y: 0 };
  nextDirection = { x: 1, y: 0 };
  score = 0;
  gameSpeed = 150;
  
  spawnFood();
  render();
  
  // Gestion des touches
  document.removeEventListener("keydown", handleKeyPress);
  document.addEventListener("keydown", handleKeyPress);
  
  // Démarrer la boucle de jeu
  if (gameInterval) clearInterval(gameInterval);
  gameInterval = setInterval(gameLoop, gameSpeed);
}

function handleKeyPress(e) {
  const key = e.key;
  
  // Empêcher le défilement de la page avec les flèches
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(key)) {
    e.preventDefault();
  }
  
  // Changer la direction (mais pas à l'opposé)
  if (key === "ArrowUp" && direction.y === 0) {
    nextDirection = { x: 0, y: -1 };
  } else if (key === "ArrowDown" && direction.y === 0) {
    nextDirection = { x: 0, y: 1 };
  } else if (key === "ArrowLeft" && direction.x === 0) {
    nextDirection = { x: -1, y: 0 };
  } else if (key === "ArrowRight" && direction.x === 0) {
    nextDirection = { x: 1, y: 0 };
  }
}

function gameLoop() {
  direction = nextDirection;
  
  // Calculer la nouvelle position de la tête
  const head = { 
    x: snake[0].x + direction.x, 
    y: snake[0].y + direction.y 
  };
  
  // Vérifier les collisions avec les murs
  if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
    gameOver();
    return;
  }
  
  // Vérifier les collisions avec le corps
  if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
    gameOver();
    return;
  }
  
  // Ajouter la nouvelle tête
  snake.unshift(head);
  
  // Vérifier si le serpent mange la nourriture
  if (head.x === food.x && head.y === food.y) {
    score++;
    if (score > highScore) {
      highScore = score;
    }
    spawnFood();
    
    // Accélérer le jeu
    if (score % 5 === 0 && gameSpeed > 50) {
      gameSpeed -= 10;
      clearInterval(gameInterval);
      gameInterval = setInterval(gameLoop, gameSpeed);
    }
  } else {
    // Retirer la queue si pas de nourriture mangée
    snake.pop();
  }
  
  render();
}

function spawnFood() {
  do {
    food = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE)
    };
  } while (snake.some(segment => segment.x === food.x && segment.y === food.y));
}

function render() {
  let grid = "";
  
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      let cellClass = "snake-cell";
      
      // Vérifier si c'est la tête du serpent
      if (snake[0].x === x && snake[0].y === y) {
        cellClass += " snake-head";
      }
      // Vérifier si c'est le corps du serpent
      else if (snake.some(segment => segment.x === x && segment.y === y)) {
        cellClass += " snake-body";
      }
      // Vérifier si c'est la nourriture
      else if (food.x === x && food.y === y) {
        cellClass += " snake-food";
      }
      
      grid += `<div class="${cellClass}"></div>`;
    }
  }
  
  app.innerHTML = `
    <h2>Snake</h2>
    <div class="score-board">
      <div class="score-item">
        <span>SCORE</span>
        <div class="score-number">${score}</div>
      </div>
      <div class="score-separator">|</div>
      <div class="score-item">
        <span>RECORD</span>
        <div class="score-number">${highScore}</div>
      </div>
    </div>
    <div class="snake-grid">
      ${grid}
    </div>
    <div class="snake-controls">
      <p>Utilise les flèches ⬆️ ⬇️ ⬅️ ➡️</p>
    </div>
  `;
}

function gameOver() {
  clearInterval(gameInterval);
  document.removeEventListener("keydown", handleKeyPress);
  
  app.innerHTML = `
    <h2>Game Over !</h2>
    <div class="game-results">
      <p>Score final : <strong style="color: #6366f1; font-size: 2rem;">${score}</strong></p>
      ${score === highScore && score > 0 ? '<p style="color: #22c55e; font-weight: 600;">🎉 Nouveau record ! 🎉</p>' : ''}
      <p>Meilleur score : <strong>${highScore}</strong></p>
    </div>
    <div class="menu-buttons">
      <button onclick="startSnake()">Rejouer</button>
      <button onclick="snakeMenu()" style="background: #94a3b8;">Menu</button>
      <a href="index.html" class="button-link" style="background: #64748b;">Quitter</a>
    </div>
  `;
}

// Démarrer le menu
snakeMenu();
