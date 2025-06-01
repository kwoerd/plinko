"use client"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { getGameResult } from "@/lib/game-logic"

export default function BaseballPlinko() {
  const [gameState, setGameState] = useState<"ready" | "dropping" | "result">("ready")
  const [position, setPosition] = useState<number>(3) // Default to center (1-5)
  const [attempt, setAttempt] = useState<number>(1)
  const [result, setResult] = useState<any>(null)
  const [ballPosition, setBallPosition] = useState<{ x: number; y: number }>({ x: 50, y: 0 })
  const [pathPoints, setPathPoints] = useState<Array<{ x: number; y: number }>>([])
  const boardRef = useRef<HTMLDivElement>(null)

  // Handle ball drop
  const handleDrop = (dropPosition: number) => {
    if (gameState !== "ready") return

    setPosition(dropPosition)
    setGameState("dropping")

    // Generate a random user ID for testing
    const testFid = Math.floor(Math.random() * 10000).toString()

    // Get game result
    const gameResult = getGameResult(dropPosition, testFid, attempt)
    setResult(gameResult)

    // Generate path points for animation
    generatePathPoints(dropPosition, gameResult.outcome)
  }

  // Generate path points for the ball animation
  const generatePathPoints = (dropPos: number, outcome: string) => {
    const points = []
    const startX = dropPos * 20 - 10 // Convert 1-5 position to percentage (0-100)
    points.push({ x: startX, y: 0 })

    // Map outcomes to final positions (0-100%)
    const finalPositions: Record<string, number> = {
      single: 10,
      double: 30,
      triple: 50,
      home_run: 70,
      out: 90,
    }

    const finalX = finalPositions[outcome] || 50

    // Add more bounce points for a longer, more detailed path
    for (let i = 1; i <= 12; i++) {
      const progress = i / 12
      const y = progress * 100

      // Add more randomness to the path
      const randomFactor = Math.sin(i * 3) * (15 - i)

      // Start moving toward the final position after a few bounces
      const targetX =
        i < 5
          ? startX + (Math.random() * 40 - 20) // More random bounces at first
          : startX + (finalX - startX) * ((i - 4) / 8) + randomFactor // Then move toward final position with some randomness

      // Add some randomness to make it look more natural
      const x = Math.max(5, Math.min(95, targetX)) // Keep within bounds (5-95%)

      points.push({ x, y })
    }

    // Add final position
    points.push({ x: finalX, y: 100 })

    setPathPoints(points)
    setBallPosition({ x: startX, y: 0 })
  }

  // Animate the ball along the path
  useEffect(() => {
    if (gameState !== "dropping" || pathPoints.length === 0) return

    let currentPoint = 0
    const animationSpeed = 150 // Increased from 100 to 150ms to slow down the animation

    const animationInterval = setInterval(() => {
      if (currentPoint < pathPoints.length) {
        setBallPosition(pathPoints[currentPoint])
        currentPoint++
      } else {
        clearInterval(animationInterval)
        setGameState("result")
      }
    }, animationSpeed)

    return () => clearInterval(animationInterval)
  }, [gameState, pathPoints])

  // Handle play again
  const handlePlayAgain = () => {
    if (attempt < 3) {
      setAttempt(attempt + 1)
      setGameState("ready")
      setResult(null)
      setPathPoints([])
    } else {
      // Game over after 3 attempts
      alert("Game over! You've used all 3 attempts.")
      // Reset the game
      setAttempt(1)
      setGameState("ready")
      setResult(null)
      setPathPoints([])
    }
  }

  // Calculate positions for the drop zones
  const dropPositions = [
    { label: "Far Left", position: 1 },
    { label: "Left", position: 2 },
    { label: "Center", position: 3 },
    { label: "Right", position: 4 },
    { label: "Far Right", position: 5 },
  ]

  // Map outcomes to colors with new color palette
  const outcomeColors = {
    single: "bg-[#3e92a3]", // Teal
    double: "bg-[#d7ff00]", // Lime
    triple: "bg-[#bcc4f4]", // Lavender
    home_run: "bg-[#3EA34D]", // Green
    out: "bg-[#ff5335]", // Red-orange
  }

  // Map outcomes to text colors for better contrast
  const outcomeTextColors = {
    single: "text-[#d7ff00]", // Lime text on teal
    double: "text-black", // Black text on lime
    triple: "text-black", // Black text on lavender
    home_run: "text-[#d7ff00]", // Lime text on green
    out: "text-[#d7ff00]", // Lime text on red-orange
  }

  // Map outcomes to reward text
  const outcomeRewards = {
    single: "Try again or get 10% off an NFT",
    double: "Claim a discounted NFT for $3",
    triple: "Claim a standard NFT for $7",
    home_run: "Claim your FREE legendary NFT!",
    out: "Try again for better luck",
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-[#121a24]">
      <div className="max-w-md w-full bg-[#353940] rounded-xl shadow-lg overflow-hidden text-[#dfe0d4]">
        <div className="p-6">
          <h1
            className="text-3xl font-extrabold text-center text-[#bcc4f4] mb-1 uppercase tracking-wider"
            style={{
              textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Play Ball!
          </h1>
          <p className="text-[#d7ff00] text-center text-sm mb-2">Attempt {attempt}/3</p>
          <p className="text-[#96999e] text-center mb-4">
            {gameState === "ready"
              ? "Select a baseball to swing the bat!"
              : gameState === "dropping"
                ? "Ball is dropping..."
                : result
                  ? result.message
                  : ""}
          </p>

          {/* Game board */}
          <div
            ref={boardRef}
            className="relative w-full aspect-[4/5] bg-[#353940] rounded-lg mb-4 overflow-hidden"
            style={{
              boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
            }}
          >
            {/* Baseball field SVG overlay */}
            <div className="absolute inset-0 z-0 flex items-center justify-center bg-[#3E92A3]">
              <img src="/baseball-field.svg" alt="Baseball Field" className="w-full h-full object-contain" />
            </div>

            {/* Drop zones at top */}
            <div className="absolute top-0 left-0 right-0 flex justify-between px-[10%] py-2 z-10">
              {dropPositions.map((dp) => (
                <button
                  key={dp.position}
                  onClick={() => handleDrop(dp.position)}
                  disabled={gameState !== "ready"}
                  className={`w-8 h-8 flex items-center justify-center transition-transform duration-200 ${
                    gameState !== "ready" && position === dp.position ? "scale-110" : "hover:scale-110"
                  }`}
                  aria-label={dp.label}
                >
                  <img
                    src="/baseball-icon.png"
                    alt="Baseball"
                    className={`w-full h-full object-contain ${
                      gameState !== "ready" && position === dp.position ? "opacity-50" : "opacity-100"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Pegs */}
            <div className="absolute top-[15%] left-0 right-0 bottom-[20%] flex flex-col justify-around z-10">
              {[1, 2, 3, 4].map((row) => (
                <div
                  key={row}
                  className="flex justify-around px-[10%]"
                  style={{
                    marginLeft: row % 2 === 0 ? "8%" : "0",
                    width: row % 2 === 0 ? "84%" : "100%",
                  }}
                >
                  {Array(6 - row)
                    .fill(0)
                    .map((_, i) => (
                      <div key={i} className="w-4 h-4 rounded-full bg-[#dfe0d4] shadow-md" />
                    ))}
                </div>
              ))}
            </div>

            {/* Buckets at bottom */}
            <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-2 px-[5%] py-2 z-10">
              {[
                { label: "SINGLE", outcome: "single", color: "bg-[#3e92a3]" },
                { label: "DOUBLE", outcome: "double", color: "bg-[#d7ff00]" },
                { label: "TRIPLE", outcome: "triple", color: "bg-[#bcc4f4]" },
                { label: "HOME RUN", outcome: "home_run", color: "bg-[#3EA34D]" },
                { label: "OUT", outcome: "out", color: "bg-[#ff5335]" },
              ].map((bucket, i) => (
                <div
                  key={i}
                  className={`w-[16%] h-10 py-2 flex items-center justify-center text-center rounded text-xs font-bold shadow-md ${
                    gameState === "result" && result?.outcome === bucket.outcome
                      ? `${bucket.color} border-2 border-[#dfe0d4] ${outcomeTextColors[bucket.outcome]}`
                      : "bg-[#353940] text-[#96999e] border border-[#96999e]"
                  }`}
                >
                  {bucket.label}
                </div>
              ))}
            </div>

            {/* Ball */}
            {(gameState === "dropping" || gameState === "result") && (
              <motion.div
                className="absolute z-20"
                style={{
                  left: `calc(${ballPosition.x}% - 12px)`,
                  top: `calc(${ballPosition.y}% - 12px)`,
                  width: "24px",
                  height: "24px",
                }}
                animate={{
                  x: 0,
                  y: 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                }}
              >
                <img
                  src="/baseball-icon.png"
                  alt="Baseball"
                  className="w-full h-full object-contain"
                  style={{
                    filter:
                      result?.outcome === "home_run" && gameState === "result"
                        ? "hue-rotate(90deg) brightness(0.9)" // Green tint for home run
                        : "none",
                  }}
                />
              </motion.div>
            )}
          </div>

          {/* Game controls */}
          <div className="flex justify-center space-x-4">
            {gameState === "ready" && (
              <div className="text-center text-sm text-[#96999e]">Click a baseball at the top to drop it</div>
            )}

            {gameState === "result" && (
              <>
                <button
                  onClick={handlePlayAgain}
                  className="px-4 py-2 bg-[#3e92a3] text-[#dfe0d4] rounded-full hover:bg-[#3e92a3]/80 transition-colors shadow-md"
                >
                  {attempt < 3 ? "Play Again" : "New Game"}
                </button>

                {result?.outcome !== "out" && (
                  <button
                    className={`px-4 py-2 rounded-full transition-colors shadow-md ${
                      result?.outcome === "home_run"
                        ? "bg-[#3EA34D] text-[#d7ff00] hover:bg-[#3EA34D]/80"
                        : result?.outcome === "triple"
                          ? "bg-[#bcc4f4] text-black hover:bg-[#bcc4f4]/80"
                          : result?.outcome === "double"
                            ? "bg-[#d7ff00] text-black hover:bg-[#d7ff00]/80"
                            : "bg-[#3e92a3] text-[#d7ff00] hover:bg-[#3e92a3]/80"
                    }`}
                  >
                    {result?.outcome === "home_run"
                      ? "Claim FREE NFT"
                      : result?.outcome === "triple"
                        ? "Claim for $7"
                        : result?.outcome === "double"
                          ? "Claim for $3"
                          : "10% Off NFT"}
                  </button>
                )}
              </>
            )}
          </div>

          {/* Game instructions */}
          {gameState === "ready" && (
            <div className="mt-4 text-sm text-[#96999e] bg-[#262e38] p-3 rounded-lg">
              <p className="font-semibold mb-1 text-[#bcc4f4]">How to play:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Choose where to drop your baseball</li>
                <li>Watch it bounce through the pegs</li>
                <li>Land in a prize bucket</li>
                <li>Hit a home run to win a FREE NFT!</li>
              </ul>
            </div>
          )}

          {/* Result message */}
          {gameState === "result" && result && (
            <div
              className={`mt-4 text-center p-3 rounded-lg ${
                result.outcome === "home_run"
                  ? "bg-[#3EA34D]/20 text-[#dfe0d4]"
                  : result.outcome === "triple"
                    ? "bg-[#bcc4f4]/20 text-[#dfe0d4]"
                    : result.outcome === "double"
                      ? "bg-[#d7ff00]/20 text-[#262e38]"
                      : result.outcome === "single"
                        ? "bg-[#3e92a3]/20 text-[#dfe0d4]"
                        : "bg-[#ff5335]/20 text-[#dfe0d4]"
              }`}
            >
              <p className="font-bold text-lg">
                {result.outcome === "home_run" ? (
                  <span className="text-[#3EA34D]">{result.message}</span>
                ) : (
                  result.message
                )}
              </p>
              <p className="text-sm mt-1 text-[#96999e]">{outcomeRewards[result.outcome]}</p>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
