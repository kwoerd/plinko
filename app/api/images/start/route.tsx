import { ImageResponse } from "next/og"
import type { NextRequest } from "next/server"

export const runtime = "edge"

export async function GET(req: NextRequest) {
  const url = new URL(req.url)
  const attempt = url.searchParams.get("attempt") || "1"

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
        <p style={{ fontSize: "20px", marginBottom: "24px", textAlign: "center", color: "#96999e" }}>
          Attempt {attempt}/3 - Choose where to drop your baseball!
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
                  backgroundColor: "#d7ff00", // Lime color for drop positions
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
              { label: "SINGLE", color: "#3e92a3" }, // Teal
              { label: "DOUBLE", color: "#d7ff00" }, // Lime
              { label: "TRIPLE", color: "#bcc4f4" }, // Lavender
              { label: "HOME RUN", color: "#3EA34D" }, // Green
              { label: "OUT", color: "#ff5335" }, // Red-orange
            ].map((bucket, i) => (
              <div
                key={i}
                style={{
                  width: "18%",
                  height: "30px",
                  backgroundColor: bucket.color,
                  borderRadius: "4px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "10px",
                  fontWeight: "bold",
                  color: bucket.color === "#d7ff00" ? "#262e38" : "#dfe0d4", // Dark text for lime, light for others
                  boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                }}
              >
                {bucket.label}
              </div>
            ))}
          </div>
        </div>

        <p style={{ fontSize: "18px", textAlign: "center", color: "#bcc4f4" }}>
          Select a position above to drop your baseball!
        </p>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
    },
  )
}
