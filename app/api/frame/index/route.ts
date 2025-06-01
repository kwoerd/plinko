import { type NextRequest, NextResponse } from "next/server"

const HOST_URL = process.env.HOST_URL || "https://retinaldelights.store/mint"

export async function GET(req: NextRequest) {
  // Create the frame response with proper metadata
  return new NextResponse(
    `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Baseball Plinko Game</title>
        <meta property="og:title" content="Baseball Plinko Game" />
        <meta property="og:description" content="Drop the ball, bounce through pegs, and try to hit a home run to win an NFT!" />
        <meta property="og:image" content="${HOST_URL}/api/images/start" />
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${HOST_URL}/api/images/start" />
        <meta property="fc:frame:post_url" content="${HOST_URL}/api/frame" />
        <meta property="fc:frame:button:1" content="Far Left" />
        <meta property="fc:frame:button:2" content="Left" />
        <meta property="fc:frame:button:3" content="Center" />
        <meta property="fc:frame:button:4" content="Right" />
        <meta property="fc:frame:button:5" content="Far Right" />
      </head>
      <body>
        <h1>Baseball Plinko Game</h1>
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
