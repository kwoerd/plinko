// Define the possible outcomes
type GameOutcome = "single" | "double" | "triple" | "home_run" | "out"

// Define the result structure
interface GameResult {
  outcome: GameOutcome
  message: string
  score: number
  reward: string
}

// Outcome probabilities (out of 100) - adjusted to the requested distribution
const OUTCOME_PROBABILITIES = {
  single: 30, // Common
  double: 15, // Somewhat common
  triple: 10, // Uncommon
  home_run: 5, // Rare
  out: 40, // Most common
}

// Messages for each outcome with reward information
const OUTCOME_MESSAGES = {
  single: "You hit a SINGLE!",
  double: "You hit a DOUBLE!",
  triple: "You hit a TRIPLE!",
  home_run: "HOME RUN! You can claim a FREE NFT!",
  out: "You're OUT!",
}

// Scores for each outcome
const OUTCOME_SCORES = {
  single: 1,
  double: 2,
  triple: 3,
  home_run: 4,
  out: 0,
}

// Reward descriptions for each outcome
const OUTCOME_REWARDS = {
  single: "You can do better!",
  double: "Claim a discounted NFT for $10",
  triple: "Claim a standard NFT for $7",
  home_run: "Claim your FREE legendary NFT!",
  out: "Try again for better luck",
}

/**
 * Generates a more randomized outcome with some influence from the drop position
 * @param position The position where the ball was dropped (1-5)
 * @param fid The user ID (or Farcaster ID in the Frame version)
 * @param attempt The current attempt number (1-3)
 * @returns The game result
 */
export function getGameResult(position: number, fid: string, attempt: number): GameResult {
  // Create a seed based on the inputs but with more randomness
  const seed = `${fid}-${position}-${attempt}-${new Date().toISOString()}-${Math.random()}`

  // Simple hash function for the seed
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i)
    hash |= 0 // Convert to 32bit integer
  }

  // Add more randomness
  const randomValue = Math.abs((hash + (Date.now() % 1000) + Math.random() * 100) % 100)

  // Determine the outcome based on the random value and probabilities
  let outcome: GameOutcome = "out"
  let cumulativeProbability = 0

  // Adjust probabilities slightly based on position
  const positionAdjustments: Record<number, Record<GameOutcome, number>> = {
    1: { single: 5, double: 0, triple: 0, home_run: -2, out: -3 }, // Far left: more singles
    2: { single: 2, double: 3, triple: 0, home_run: -2, out: -3 }, // Left: more singles/doubles
    3: { single: -2, double: 0, triple: 3, home_run: 2, out: -3 }, // Center: more triples/home runs
    4: { single: -2, double: 3, triple: 2, home_run: 0, out: -3 }, // Right: more doubles/triples
    5: { single: 0, double: -2, triple: 0, home_run: 5, out: -3 }, // Far right: more home runs
  }

  // Apply position adjustments to probabilities
  const adjustedProbabilities = { ...OUTCOME_PROBABILITIES }
  const adjustments = positionAdjustments[position] || { single: 0, double: 0, triple: 0, home_run: 0, out: 0 }

  for (const [result, adjustment] of Object.entries(adjustments) as [GameOutcome, number][]) {
    adjustedProbabilities[result] += adjustment
  }

  // Normalize probabilities to ensure they sum to 100
  const totalProbability = Object.values(adjustedProbabilities).reduce((sum, prob) => sum + prob, 0)
  for (const result of Object.keys(adjustedProbabilities) as GameOutcome[]) {
    adjustedProbabilities[result] = (adjustedProbabilities[result] / totalProbability) * 100
  }

  // Determine outcome based on adjusted probabilities
  for (const [result, probability] of Object.entries(adjustedProbabilities) as [GameOutcome, number][]) {
    cumulativeProbability += probability
    if (randomValue < cumulativeProbability) {
      outcome = result
      break
    }
  }

  // Add more randomness for attempt 3 - slightly higher chance for home run on last attempt
  if (attempt === 3 && Math.random() < 0.15) {
    outcome = "home_run"
  }

  // Return the result with reward information
  return {
    outcome,
    message: OUTCOME_MESSAGES[outcome],
    score: OUTCOME_SCORES[outcome],
    reward: OUTCOME_REWARDS[outcome],
  }
}
