import { type NextRequest, NextResponse } from "next/server"
import { getGameResult } from "@/lib/game-logic"

const HOST_URL = process.env.HOST_URL || "https://retinaldelights.store/mint"

export async function GET(req: NextRequest) {
  const url = new URL(req.url)
  const position = Number.parseInt(url.searchParams.get("position") || "3") // Default to center
  const attempt = Number.parseInt(url.searchParams.get("attempt") || "1")
  const fid = url.searchParams.get("fid") || ""

  // Get the game result based on position, fid, and attempt
  const result = getGameResult(position, fid, attempt)

  // Determine the appropriate buttons based on the result and attempts left
  const buttons = []
  const attemptsLeft = 3 - attempt

  // First button is always "Play Again" if attempts left, otherwise "New Game"
  if (attemptsLeft > 0) {
    buttons.push("Play Again")
  } else {
    buttons.push("New Game")
  }

  // Second button depends on outcome
  switch (result.outcome) {
    case "home_run":
      buttons.push("Claim FREE NFT")
      break
    case "triple":
      buttons.push("Claim for $7")
      break
    case "double":
      buttons.push("Claim for $3")
      break
    case "single":
      buttons.push("10% Off NFT")
      break
    default:
      if (attemptsLeft === 0) {
        buttons.push("View Collection")
      } else {
        buttons.push("")
      }
  }

  // Third button is for sharing or ending
  buttons.push(result.outcome === "home_run" ? "Share Win" : "End Game")

  // Fill remaining button slots with empty strings if needed
  while (buttons.length < 5) {
    buttons.push("")
  }

  // Create the frame response with proper metadata
  return new NextResponse(
    `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Baseball Plinko - ${result.message}</title>
        <meta property="og:title" content="Baseball Plinko - ${result.message}" />
        <meta property="og:description" content="Attempt ${attempt}/3 - ${result.message}" />
        <meta property="og:image" content="${HOST_URL}/api/images/result?outcome=${result.outcome}&position=${position}&attempt=${attempt}" />
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${HOST_URL}/api/images/result?outcome=${result.outcome}&position=${position}&attempt=${attempt}" />
        <meta property="fc:frame:post_url" content="${HOST_URL}/api/frame" />
        ${buttons[0] ? `<meta property="fc:frame:button:1" content="${buttons[0]}" />` : ""}
        ${buttons[1] ? `<meta property="fc:frame:button:2" content="${buttons[1]}" />` : ""}
        ${buttons[2] ? `<meta property="fc:frame:button:3" content="${buttons[2]}" />` : ""}
        ${buttons[3] ? `<meta property="fc:frame:button:4" content="${buttons[3]}" />` : ""}
        ${buttons[4] ? `<meta property="fc:frame:button:5" content="${buttons[4]}" />` : ""}
        <meta property="fc:frame:state" content='${JSON.stringify({ attempt, fid, result: result.outcome })}' />
      </head>
      <body>
        <h1>Baseball Plinko - ${result.message}</h1>
        <p>This is a Farcaster Frame. View it on Warpcast to interact.</p>
      </body>
    </html>
    `,
    {
      headers: {
        "Content-Type": "text/html",
      },
    },
  )
}
