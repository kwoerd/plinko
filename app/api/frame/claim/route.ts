import type { NextRequest } from "next/server"
import { claimNFT } from "@/lib/nft"

const HOST_URL = process.env.HOST_URL || "https://retinaldelights.store/mint"

export async function GET(req: NextRequest) {
  const url = new URL(req.url)
  const fid = url.searchParams.get("fid") || ""

  // Process the NFT claim
  const claimResult = await claimNFT(fid)

  return new Response(
    `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Baseball Plinko - NFT Claimed!</title>
        <meta property="og:title" content="Baseball Plinko - NFT Claimed!" />
        <meta property="og:description" content="Congratulations! You've claimed your Baseball Plinko NFT." />
        <meta property="og:image" content="${HOST_URL}/api/images/claim" />
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${HOST_URL}/api/images/claim" />
        <meta property="fc:frame:post_url" content="${HOST_URL}/api/frame" />
        <meta property="fc:frame:button:1" content="View NFT" />
        <meta property="fc:frame:button:1:action" content="link" />
        <meta property="fc:frame:button:1:target" content="${claimResult.viewUrl}" />
        <meta property="fc:frame:button:2" content="Finish" />
      </head>
      <body>
        <h1>Baseball Plinko - NFT Claimed!</h1>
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
