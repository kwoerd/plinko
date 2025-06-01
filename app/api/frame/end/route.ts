import type { NextRequest } from "next/server"
import { getUserStats } from "@/lib/storage"

const HOST_URL = process.env.HOST_URL || "https://retinaldelights.store/mint"

export async function GET(req: NextRequest) {
  const url = new URL(req.url)
  const fid = url.searchParams.get("fid") || ""
  const claimed = url.searchParams.get("claimed") === "true"

  // Get user's game stats
  const stats = await getUserStats(fid)

  return new Response(
    `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Baseball Plinko - Game Over</title>
        <meta property="og:title" content="Baseball Plinko - Game Over" />
        <meta property="og:description" content="Game complete! You hit ${stats.homeRuns} home runs out of 3 attempts." />
        <meta property="og:image" content="${HOST_URL}/api/images/end?homeRuns=${stats.homeRuns}&claimed=${claimed}" />
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${HOST_URL}/api/images/end?homeRuns=${stats.homeRuns}&claimed=${claimed}" />
        <meta property="fc:frame:post_url" content="${HOST_URL}/api/frame" />
        <meta property="fc:frame:button:1" content="Play Again" />
        <meta property="fc:frame:button:2" content="Share Score" />
        <meta property="fc:frame:button:2:action" content="post_redirect" />
      </head>
      <body>
        <h1>Baseball Plinko - Game Over</h1>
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
