import { type NextRequest, NextResponse } from "next/server"

const HOST_URL = process.env.HOST_URL || "https://retinaldelights.store/mint"

export async function GET(req: NextRequest) {
  const url = new URL(req.url)
  const attempt = Number.parseInt(url.searchParams.get("attempt") || "1")
  const fid = url.searchParams.get("fid") || ""

  // Create the frame response with proper metadata
  return new NextResponse(
    `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Baseball Plinko - Choose Drop Position</title>
        <meta property="og:title" content="Baseball Plinko - Choose Position" />
        <meta property="og:description" content="Attempt ${attempt}/3 - Choose where to drop your baseball!" />
        <meta property="og:image" content="${HOST_URL}/api/images/start?attempt=${attempt}" />
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${HOST_URL}/api/images/start?attempt=${attempt}" />
        <meta property="fc:frame:post_url" content="${HOST_URL}/api/frame" />
        <meta property="fc:frame:button:1" content="Far Left" />
        <meta property="fc:frame:button:2" content="Left" />
        <meta property="fc:frame:button:3" content="Center" />
        <meta property="fc:frame:button:4" content="Right" />
        <meta property="fc:frame:button:5" content="Far Right" />
        <meta property="fc:frame:state" content='${JSON.stringify({ attempt, fid })}' />
      </head>
      <body>
        <h1>Baseball Plinko - Choose Drop Position</h1>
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
