const gamesList = [
  "Fortnite",
  "Minecraft",
  "Rocket League",
  "Roblox",
  "Grand Theft Auto V",
  "Apex Legends",
  "Valorant",
  "Counter-Strike 2",
  "League of Legends",
  "Overwatch 2",
  "Fall Guys",
  "Among Us",
  "EA SPORTS FC",
  "The Sims 4",
  "Genshin Impact"
];

const gamesContainer = document.getElementById("games");
const searchInput = document.getElementById("game-search");
const selectedGame = document.getElementById("selected-game");
const chat = document.getElementById("chat");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const accountStatus = document.getElementById("account-status");

let currentGame = null;

function displayGames(filter = "") {
  gamesContainer.replaceChildren();

  const results = gamesList.filter(game =>
    game.toLowerCase().includes(filter.toLowerCase())
  );

  results.forEach(game => {
    const button = document.createElement("button");
    button.className = "game-button";
    button.textContent = game;

    if (game === currentGame) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      currentGame = game;
      selectedGame.textContent = `Jeu sélectionné : ${game}`;
      displayGames(searchInput.value);
      addMessage(`Jeu sélectionné : ${game}`, "bot");
    });

    gamesContainer.appendChild(button);
  });

  if (results.length === 0) {
    gamesContainer.textContent = "Aucun jeu trouvé.";
  }
}

function addMessage(message, type) {
  const paragraph = document.createElement("p");
  paragraph.className = type;
  paragraph.textContent =
    (type === "user" ? "Toi : " : "GamePilot AI : ") + message;

  chat.appendChild(paragraph);
  chat.scrollTop = chat.scrollHeight;
}

searchInput.addEventListener("input", () => {
  displayGames(searchInput.value);
});

chatForm.addEventListener("submit", event => {
  event.preventDefault();

  const message = chatInput.value.trim();
  if (!message) return;

  addMessage(message, "user");
  chatInput.value = "";

  const lower = message.toLowerCase();

  if (lower.includes("joue") && currentGame) {
    addMessage(
      `Tu as sélectionné ${currentGame}. Je peux t'aider à préparer ta session, mais je ne pilote pas le jeu.`,
      "bot"
    );
  } else if (lower.includes("bonjour")) {
    addMessage("Bonjour ! Choisis un jeu dans le Mode Gaming.", "bot");
  } else if (lower.includes("jeu") && !currentGame) {
    addMessage("Sélectionne d'abord un jeu dans le catalogue.", "bot");
  } else {
    addMessage(
      "Je suis actuellement en mode démonstration. Le véritable assistant IA sera connecté dans une prochaine version.",
      "bot"
    );
  }
});

document.querySelectorAll("[data-platform]").forEach(button => {
  button.addEventListener("click", () => {
    const platform = button.dataset.platform;
    accountStatus.textContent =
      `${platform} : connexion réelle non disponible dans cette version.`;
  });
});

displayGames();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(error => {
      console.error("Service worker non installé :", error);
    });
  });
}
