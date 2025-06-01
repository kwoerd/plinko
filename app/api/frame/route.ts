import { type NextRequest, NextResponse } from "next/server"
import { type FrameRequest, getFrame } from "@coinbase/onchainkit"

// Get the host URL from environment or use a default for development
const HOST_URL = process.env.HOST_URL || "https://retinaldelights.store/mint"

export async function POST(req: NextRequest) {
  try {
    // Parse the frame message
    const body: FrameRequest = await req.json()
    const { isValid, message } = await getFrame(body)

    if (!isValid) {
      return new NextResponse("Invalid frame message", { status: 400 })
    }

    // Get user info from the message
    const fid = message.fid
    const buttonIndex = message.button || 0

    // Parse state if available
    let attempt = 1
    let outcome = ""
    if (message.state) {
      try {
        const state = JSON.parse(message.state)
        if (state.attempt) {
          attempt = Number.parseInt(state.attempt)
        }
        if (state.result) {
          outcome = state.result
        }
      } catch (e) {
        console.error("Failed to parse state", e)
      }
    }

    // Handle initial state or start screen
    if (!message.path || message.path === "/" || message.path.includes("/api/frame/start")) {
      // The button index corresponds to the position (1-5)
      const position = buttonIndex
      return NextResponse.redirect(
        new URL(`/api/frame/drop?position=${position}&attempt=${attempt}&fid=${fid}`, HOST_URL),
      )
    }

    // Handle drop result screen
    if (message.path?.includes("/api/frame/drop")) {
      // Button 1: Play Again / New Game
      if (buttonIndex === 1) {
        if (attempt < 3) {
          // Play again (next attempt)
          return NextResponse.redirect(new URL(`/api/frame/start?attempt=${attempt + 1}&fid=${fid}`, HOST_URL))
        } else {
          // New game (reset attempts)
          return NextResponse.redirect(new URL(`/api/frame/start?attempt=1&fid=${fid}`, HOST_URL))
        }
      }

      // Button 2: Claim NFT (different prices based on outcome)
      if (buttonIndex === 2) {
        if (outcome === "home_run") {
          return NextResponse.redirect(new URL(`/api/frame/claim?fid=${fid}`, HOST_URL))
        } else if (outcome === "triple" || outcome === "double" || outcome === "single") {
          // In a real implementation, this would redirect to a payment page
          // For now, just show the end screen with claimed=false
          return NextResponse.redirect(new URL(`/api/frame/end?fid=${fid}&claimed=false`, HOST_URL))
        }
      }

      // Button 3: Share Win / End Game
      if (buttonIndex === 3) {
        return NextResponse.redirect(new URL(`/api/frame/end?fid=${fid}&claimed=${outcome === "home_run"}`, HOST_URL))
      }
    }

    // Handle end screen
    if (message.path?.includes("/api/frame/end")) {
      // Button 1: Play Again
      if (buttonIndex === 1) {
        return NextResponse.redirect(new URL(`/api/frame/start?attempt=1&fid=${fid}`, HOST_URL))
      }

      // Button 2: Share Score (post_redirect)
      if (buttonIndex === 2) {
        // This would typically redirect to a share page
        return NextResponse.redirect(new URL(`/api/frame/start?attempt=1&fid=${fid}`, HOST_URL))
      }
    }

    // Handle claim screen
    if (message.path?.includes("/api/frame/claim")) {
      // Button 1: View NFT (link)
      if (buttonIndex === 1) {
        // This is handled by the link action in the claim route
      }

      // Button 2: Finish
      if (buttonIndex === 2) {
        return NextResponse.redirect(new URL(`/api/frame/end?fid=${fid}&claimed=true`, HOST_URL))
      }
    }

    // Default to start screen
    return NextResponse.redirect(new URL(`/api/frame/start?attempt=1&fid=${fid}`, HOST_URL))
  } catch (error) {
    console.error("Error processing frame request:", error)
    return new NextResponse("Error processing request", { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  // Initial frame when loaded in a browser or Warpcast
  return NextResponse.redirect(new URL("/api/frame/start", HOST_URL))
}
