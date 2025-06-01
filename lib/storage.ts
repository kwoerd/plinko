import { kv } from "@vercel/kv"

// Define the user stats interface
interface UserStats {
  attempts: number
  homeRuns: number
  singles: number
  doubles: number
  triples: number
  outs: number
  lastPlayed: string
  nftClaimed: boolean
}

// Define the game result interface
interface GameResult {
  outcome: string
  message: string
  score: number
}

/**
 * Save a game result for a user
 * @param fid The Farcaster ID of the user
 * @param attempt The attempt number (1-3)
 * @param result The game result
 */
export async function saveGameResult(fid: string, attempt: number, result: GameResult): Promise<void> {
  if (!fid) return

  // Get the current user stats
  const userKey = `user:${fid}`
  const stats: UserStats = (await kv.get(userKey)) || {
    attempts: 0,
    homeRuns: 0,
    singles: 0,
    doubles: 0,
    triples: 0,
    outs: 0,
    lastPlayed: new Date().toISOString(),
    nftClaimed: false,
  }

  // Update the stats based on the result
  stats.attempts = Math.max(stats.attempts, attempt)
  stats.lastPlayed = new Date().toISOString()

  // Increment the appropriate counter
  switch (result.outcome) {
    case "single":
      stats.singles++
      break
    case "double":
      stats.doubles++
      break
    case "triple":
      stats.triples++
      break
    case "home_run":
      stats.homeRuns++
      break
    case "out":
      stats.outs++
      break
  }

  // Save the updated stats
  await kv.set(userKey, stats)

  // Also save this specific attempt result
  await kv.set(`user:${fid}:attempt:${attempt}`, {
    outcome: result.outcome,
    timestamp: new Date().toISOString(),
  })
}

/**
 * Get the stats for a user
 * @param fid The Farcaster ID of the user
 * @returns The user's stats
 */
export async function getUserStats(fid: string): Promise<UserStats> {
  if (!fid) {
    return {
      attempts: 0,
      homeRuns: 0,
      singles: 0,
      doubles: 0,
      triples: 0,
      outs: 0,
      lastPlayed: new Date().toISOString(),
      nftClaimed: false,
    }
  }

  const userKey = `user:${fid}`
  const stats: UserStats = (await kv.get(userKey)) || {
    attempts: 0,
    homeRuns: 0,
    singles: 0,
    doubles: 0,
    triples: 0,
    outs: 0,
    lastPlayed: new Date().toISOString(),
    nftClaimed: false,
  }

  return stats
}

/**
 * Mark an NFT as claimed for a user
 * @param fid The Farcaster ID of the user
 */
export async function markNFTClaimed(fid: string): Promise<void> {
  if (!fid) return

  const userKey = `user:${fid}`
  const stats: UserStats = (await kv.get(userKey)) || {
    attempts: 0,
    homeRuns: 0,
    singles: 0,
    doubles: 0,
    triples: 0,
    outs: 0,
    lastPlayed: new Date().toISOString(),
    nftClaimed: false,
  }

  stats.nftClaimed = true
  await kv.set(userKey, stats)
}
