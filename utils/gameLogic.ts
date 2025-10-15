const choices = ["rock", "paper", "scissors"];

export function getAIChoice(difficulty: "easy" | "medium" | "hard", userChoice: string) {
  const rand = Math.random();

  // Probability of user winning
  let winChance = 0.5;
  if (difficulty === "easy") winChance = 0.25;
  if (difficulty === "hard") winChance = 0.75;

  if (rand < winChance) {
    // User wins → AI loses
    return getLosingChoice(userChoice);
  } else if (rand < 0.9) {
    // AI wins
    return getWinningChoice(userChoice);
  } else {
    // small chance for draw
    return userChoice;
  }
}

function getWinningChoice(user: string) {
  if (user === "rock") return "paper";
  if (user === "paper") return "scissors";
  return "rock";
}

function getLosingChoice(user: string) {
  if (user === "rock") return "scissors";
  if (user === "paper") return "rock";
  return "paper";
}

export function determineWinner(user: string, ai: string): string {
  if (user === ai) return "draw";
  if (
    (user === "rock" && ai === "scissors") ||
    (user === "paper" && ai === "rock") ||
    (user === "scissors" && ai === "paper")
  ) {
    return "win";
  }
  return "lose";
}
