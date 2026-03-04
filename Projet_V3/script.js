const app = document.getElementById("app");

// ---------------- MENU ----------------

function menu() {
  app.innerHTML = `
    <h1>Menu Principal</h1>
    <button onclick="penduMenu()">Jeu du Pendu</button>
    <button onclick="chifoumi()">Chifoumi</button>
    <button onclick="morpion()">Morpion</button>
  `;
}

// ---------------- PENDU ----------------

const HANGMAN = [
  `+---+
  |   |
      |
      |
      |
      |
======`,
  `+---+
  |   |
  O   |
      |
      |
      |
======`,
  `+---+
  |   |
  O   |
  |   |
      |
      |
======`,
  `+---+
  |   |
  O   |
 /|   |
      |
      |
======`,
  `+---+
  |   |
  O   |
 /|\\  |
      |
      |
======`,
  `+---+
  |   |
  O   |
 /|\\  |
 /    |
      |
======`,
  `+---+
  |   |
  O   |
 /|\\  |
 / \\  |
      |
======`
];

const WORDS = {
  facile: ["pomme", "chien", "chat", "maison", "Messi"],
  moyen: ["python", "ordinateur", "montagne"],
  dur: ["ecosysteme", "boulevard"],
  impossible: ["hippopotomonstrosesquippedaliophobie"]
};

function penduMenu() {
  app.innerHTML = `
    <h2>Pendu</h2>
    <button onclick="penduSolo()">Solo</button>
    <button onclick="penduDuo()">Duo</button>
    <button onclick="menu()">Retour</button>
  `;
}

function penduSolo() {
  const diff = prompt("Difficulté : facile / moyen / dur / impossible");
  const word = (WORDS[diff] || WORDS.moyen)[Math.floor(Math.random() * WORDS[diff].length)];
  startHangman(word);
}

function penduDuo() {
  const word = prompt("Joueur 1, entre un mot :").toLowerCase();
  startHangman(word);
}

function startHangman(secret) {
  let guessed = [];
  let wrong = 0;

  function render() {
    const display = secret.split("").map(c => guessed.includes(c) ? c : "_").join(" ");

    app.innerHTML = `
      <pre>${HANGMAN[wrong]}</pre>
      <h3>${display}</h3>
      <p>Erreurs : ${wrong} / ${HANGMAN.length - 1}</p>
      <input id="letter" maxlength="1" placeholder="Lettre">
      <button onclick="guess()">OK</button>
      <button onclick="menu()">Quitter</button>
    `;
  }

  window.guess = function () {
    const l = document.getElementById("letter").value.toLowerCase();
    if (!l.match(/[a-z]/)) return;

    if (!secret.includes(l)) wrong++;
    guessed.push(l);

    if (wrong >= HANGMAN.length - 1) {
      app.innerHTML = `<h2>Perdu ! Le mot était : ${secret}</h2><button onclick="menu()">Retour</button>`;
      return;
    }

    if (secret.split("").every(c => guessed.includes(c))) {
      app.innerHTML = `<h2>Bravo ! Le mot était : ${secret}</h2><button onclick="menu()">Retour</button>`;
      return;
    }

    render();
  };

  render();
}

// ---------------- CHIFOUMI ----------------

function chifoumi() {
  const choix = ["pierre", "feuille", "ciseaux"];
  const player = prompt("Pierre, Feuille ou Ciseaux ?").toLowerCase();
  const bot = choix[Math.floor(Math.random() * 3)];

  let result = "";
  if (player === bot) result = "Égalité";
  else if (
    (player === "pierre" && bot === "ciseaux") ||
    (player === "feuille" && bot === "pierre") ||
    (player === "ciseaux" && bot === "feuille")
  ) result = "Tu as gagné";
  else result = "Tu as perdu";

  app.innerHTML = `
    <h2>Chifoumi</h2>
    <p>Tu as joué : ${player}</p>
    <p>L'ordi a joué : ${bot}</p>
    <h3>${result}</h3>
    <button onclick="chifoumi()">Rejouer</button>
    <button onclick="menu()">Retour</button>
  `;
}

// ---------------- MORPION ----------------

function morpion() {
  let board = ["", "", "", "", "", "", "", "", ""];
  let turn = "X";

function render() {
  app.innerHTML = `
    <h2>Morpion</h2>
    <div class="grid">
      ${board.map((c, i) => `<button class="cell" onclick="play(${i})">${c}</button>`).join("")}
    </div>
    <p>Tour : ${turn}</p>
    <button onclick="menu()">Quitter</button>
  `;
}


  window.play = function (i) {
    if (board[i] !== "") return;

    board[i] = turn;

    if (checkWin(turn)) {
      app.innerHTML = `
        <h2>Joueur ${turn} gagne !</h2>
        <button onclick="morpion()">Rejouer</button>
        <button onclick="menu()">Retour</button>
      `;
      return;
    }

    if (!board.includes("")) {
      app.innerHTML = `
        <h2>Match nul !</h2>
        <button onclick="morpion()">Rejouer</button>
        <button onclick="menu()">Retour</button>
      `;
      return;
    }

    turn = turn === "X" ? "O" : "X";
    render();
  };

  function checkWin(p) {
    const combos = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];
    return combos.some(([a, b, c]) => board[a] === p && board[b] === p && board[c] === p);
  }

  render();
}

// ---------------- START ----------------

menu();
