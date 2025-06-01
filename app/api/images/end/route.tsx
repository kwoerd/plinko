import { ImageResponse } from "next/og"
import type { NextRequest } from "next/server"

export const runtime = "edge"

export async function GET(req: NextRequest) {
  const url = new URL(req.url)
  const homeRuns = Number.parseInt(url.searchParams.get("homeRuns") || "0")
  const claimed = url.searchParams.get("claimed") === "true"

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
            marginBottom: "24px",
            color: homeRuns > 0 ? "#3EA34D" : "#dfe0d4",
          }}
        >
          Game Complete!
        </h2>

        {/* Game stats with baseball field background - keeping the field as is */}
        <div
          style={{
            width: "80%",
            backgroundColor: "#15803d", // Green grass color - keeping this as is
            borderRadius: "16px",
            padding: "24px",
            marginBottom: "24px",
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
          }}
        >
          {/* Dirt infield - keeping this as is */}
          <div
            style={{
              position: "absolute",
              top: "10%",
              left: "30%",
              width: "40%",
              height: "40%",
              backgroundColor: "#b45309", // Dirt color - keeping this as is
              borderRadius: "50%",
              opacity: "0.5",
              zIndex: "0",
            }}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "16px",
              position: "relative",
              zIndex: "1",
            }}
          >
            <span style={{ fontSize: "18px" }}>Home Runs:</span>
            <span style={{ fontSize: "24px", fontWeight: "bold", color: "#3EA34D" }}>{homeRuns}</span>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              position: "relative",
              zIndex: "1",
            }}
          >
            <span style={{ fontSize: "18px" }}>NFT Claimed:</span>
            <span style={{ fontSize: "18px", fontWeight: "bold", color: claimed ? "#3EA34D" : "#96999e" }}>
              {claimed ? "Yes ✓" : "No"}
            </span>
          </div>
        </div>

        {homeRuns > 0 ? (
          <p style={{ fontSize: "20px", textAlign: "center", color: "#3EA34D" }}>
            Congratulations on your {homeRuns} home run{homeRuns > 1 ? "s" : ""}!
            {claimed ? " Your legendary NFT has been claimed." : " Don't forget to claim your legendary NFT!"}
          </p>
        ) : (
          <p style={{ fontSize: "18px", textAlign: "center", color: "#96999e" }}>
            Better luck next time! Play again for a chance to hit a home run.
          </p>
        )}

        <p style={{ fontSize: "16px", textAlign: "center", marginTop: "16px", color: "#96999e", opacity: 0.8 }}>
          Thanks for playing Baseball Plinko!
        </p>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
    },
  )
}
