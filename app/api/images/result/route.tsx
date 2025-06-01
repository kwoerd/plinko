import { ImageResponse } from "next/og"
import type { NextRequest } from "next/server"

export const runtime = "edge"

export async function GET(req: NextRequest) {
  const url = new URL(req.url)
  const outcome = url.searchParams.get("outcome") || "out"
  const position = Number.parseInt(url.searchParams.get("position") || "3")

  // Map outcomes to colors and messages with updated color palette
  const outcomeConfig = {
    single: {
      color: "#3e92a3", // Teal
      message: "You hit a SINGLE!",
      reward: "Try again or get 10% off an NFT",
      textColor: "#dfe0d4", // Off-white text
    },
    double: {
      color: "#d7ff00", // Lime
      message: "You hit a DOUBLE!",
      reward: "Claim a discounted NFT for $3",
      textColor: "#262e38", // Dark text for lime background
    },
    triple: {
      color: "#bcc4f4", // Lavender
      message: "You hit a TRIPLE!",
      reward: "Claim a standard NFT for $7",
      textColor: "#262e38", // Dark text for lavender background
    },
    home_run: {
      color: "#3EA34D", // Green
      message: "HOME RUN! 🎉",
      reward: "Claim your FREE legendary NFT!",
      textColor: "#dfe0d4", // Off-white text
    },
    out: {
      color: "#ff5335", // Red-orange
      message: "You're OUT!",
      reward: "Try again for better luck",
      textColor: "#dfe0d4", // Off-white text
    },
  }

  const config = outcomeConfig[outcome as keyof typeof outcomeConfig] || outcomeConfig.out

  // Calculate the final position based on the initial drop position and outcome
  // This is simplified - in a real implementation you'd have a more complex path
  const finalPositions = {
    single: 0,
    double: 1,
    triple: 2,
    home_run: 3,
    out: 4,
  }

  const finalPosition = finalPositions[outcome as keyof typeof finalPositions]

  // Calculate ball path (simplified)
  const pathPoints = []
  const startX = 200 + position * 160 // Starting X position based on drop point
  pathPoints.push({ x: startX, y: 50 }) // Starting point

  // Add some bounce points
  for (let i = 1; i <= 4; i++) {
    const progress = i / 4
    const targetX = 200 + finalPosition * 200
    const x = startX + (targetX - startX) * progress + Math.sin(i * 2) * 40
    const y = 50 + progress * 400
    pathPoints.push({ x, y })
  }

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        backgroundColor: "#262e38", // Dark blue-gray background
        color: "#dfe0d4", // Off-white text
        fontFamily: "sans-serif",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          maxWidth: "800px",
          backgroundColor: "#353940", // Slightly lighter blue-gray
          borderRadius: "16px",
          padding: "32px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
        }}
      >
        <h1 style={{ fontSize: "36px", fontWeight: "bold", marginBottom: "16px", color: "#bcc4f4" }}>
          Baseball Plinko
        </h1>
        <h2
          style={{
            fontSize: "28px",
            fontWeight: "bold",
            marginBottom: "8px",
            color: config.color,
          }}
        >
          {config.message}
        </h2>
        <p
          style={{
            fontSize: "18px",
            marginBottom: "24px",
            color: outcome === "home_run" ? "#d7ff00" : "#96999e",
          }}
        >
          {config.reward}
        </p>

        {/* Plinko Board Visualization with Baseball Field Theme - keeping this as is */}
        <div
          style={{
            width: "80%",
            height: "300px",
            backgroundColor: "#15803d", // Green grass color - keeping this as is
            borderRadius: "8px",
            position: "relative",
            marginBottom: "24px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          {/* Dirt infield at the top - keeping this as is */}
          <div
            style={{
              position: "absolute",
              top: "0",
              width: "40%",
              height: "30%",
              backgroundColor: "#b45309", // Dirt color - keeping this as is
              borderRadius: "0 0 50% 50%",
            }}
          />

          {/* Top row with drop positions */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
              padding: "0 10%",
              marginTop: "20px",
              position: "relative",
              zIndex: "1",
            }}
          >
            {[1, 2, 3, 4, 5].map((pos) => (
              <div
                key={pos}
                style={{
                  width: "24px",
                  height: "24px",
                  borderRadius: "50%",
                  backgroundColor: pos === position ? "#d7ff00" : "#96999e", // Lime for selected, gray for others
                  border: "2px solid #dfe0d4", // Off-white border
                  boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                }}
              />
            ))}
          </div>

          {/* Bases visualization - keeping this as is */}
          <div
            style={{
              position: "absolute",
              top: "25%",
              left: "30%",
              width: "12px",
              height: "12px",
              backgroundColor: "white",
              transform: "rotate(45deg)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "40%",
              left: "20%",
              width: "12px",
              height: "12px",
              backgroundColor: "white",
              transform: "rotate(45deg)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "40%",
              right: "20%",
              width: "12px",
              height: "12px",
              backgroundColor: "white",
              transform: "rotate(45deg)",
            }}
          />

          {/* Pegs visualization */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              height: "70%",
              position: "relative",
            }}
          >
            {[1, 2, 3, 4].map((row) => (
              <div
                key={row}
                style={{
                  display: "flex",
                  justifyContent: "space-around",
                  width: "80%",
                  marginBottom: "20px",
                }}
              >
                {Array(6 - row)
                  .fill(0)
                  .map((_, i) => (
                    <div
                      key={i}
                      style={{
                        width: "16px",
                        height: "16px",
                        borderRadius: "50%",
                        backgroundColor: "#dfe0d4", // Off-white pegs
                        boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                      }}
                    />
                  ))}
              </div>
            ))}

            {/* Ball path visualization */}
            {pathPoints.map((point, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: `${point.x / 12}%`,
                  top: `${point.y / 6}%`,
                  width: i === pathPoints.length - 1 ? "24px" : "8px",
                  height: i === pathPoints.length - 1 ? "24px" : "8px",
                  borderRadius: "50%",
                  backgroundColor:
                    i === pathPoints.length - 1 ? (outcome === "home_run" ? "#3EA34D" : "#d7ff00") : "#dfe0d4",
                  opacity: i === pathPoints.length - 1 ? 1 : 0.5,
                  border: i === pathPoints.length - 1 ? "2px solid #dfe0d4" : "none",
                  boxShadow: i === pathPoints.length - 1 ? "0 2px 4px rgba(0,0,0,0.2)" : "none",
                }}
              />
            ))}
          </div>

          {/* Bottom buckets with updated colors */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
              padding: "0 5%",
              position: "absolute",
              bottom: "10px",
            }}
          >
            {[
              { label: "SINGLE", outcome: "single", color: "#3e92a3" }, // Teal
              { label: "DOUBLE", outcome: "double", color: "#d7ff00" }, // Lime
              { label: "TRIPLE", outcome: "triple", color: "#bcc4f4" }, // Lavender
              { label: "HOME RUN", outcome: "home_run", color: "#3EA34D" }, // Green
              { label: "OUT", outcome: "out", color: "#ff5335" }, // Red-orange
            ].map((bucket, i) => (
              <div
                key={i}
                style={{
                  width: "18%",
                  height: "30px",
                  backgroundColor: bucket.outcome === outcome ? bucket.color : "#353940",
                  borderRadius: "4px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "10px",
                  fontWeight: "bold",
                  color:
                    bucket.outcome === outcome
                      ? bucket.outcome === "double" || bucket.outcome === "triple"
                        ? "#262e38"
                        : "#dfe0d4"
                      : "#96999e",
                  border: bucket.outcome === outcome ? "2px solid #dfe0d4" : "1px solid #96999e",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                }}
              >
                {bucket.label}
              </div>
            ))}
          </div>
        </div>

        {outcome === "home_run" ? (
          <p style={{ fontSize: "20px", textAlign: "center", color: "#3EA34D" }}>
            Congratulations! You can claim your FREE legendary NFT!
          </p>
        ) : outcome === "out" ? (
          <p style={{ fontSize: "18px", textAlign: "center", color: "#96999e" }}>
            Better luck next time! You have {3 - Number.parseInt(url.searchParams.get("attempt") || "1")} attempts left.
          </p>
        ) : (
          <p style={{ fontSize: "18px", textAlign: "center", color: "#bcc4f4" }}>
            Nice hit! You can claim your reward or try again for a home run!
          </p>
        )}
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
    },
  )
}
