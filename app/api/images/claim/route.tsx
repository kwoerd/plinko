import { ImageResponse } from "next/og"

export const runtime = "edge"

export async function GET() {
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
            color: "#3EA34D", // Green for home run
          }}
        >
          Legendary NFT Claimed! 🏆
        </h2>

        {/* NFT Visualization with baseball field theme - keeping the field as is */}
        <div
          style={{
            width: "300px",
            height: "300px",
            backgroundColor: "#15803d", // Green grass color - keeping this as is
            borderRadius: "16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "24px",
            border: "4px solid #3EA34D", // Green border
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
          }}
        >
          {/* Baseball diamond background - keeping this as is */}
          <div
            style={{
              position: "absolute",
              width: "80%",
              height: "80%",
              backgroundColor: "#b45309", // Dirt color - keeping this as is
              transform: "rotate(45deg)",
            }}
          />

          {/* White bases - keeping these as is */}
          <div
            style={{
              position: "absolute",
              top: "20%",
              left: "50%",
              width: "20px",
              height: "20px",
              backgroundColor: "white",
              transform: "translateX(-50%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "20%",
              width: "20px",
              height: "20px",
              backgroundColor: "white",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "50%",
              right: "20%",
              width: "20px",
              height: "20px",
              backgroundColor: "white",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "20%",
              left: "50%",
              width: "20px",
              height: "20px",
              backgroundColor: "white",
              transform: "translateX(-50%)",
            }}
          />

          {/* Baseball */}
          <div
            style={{
              position: "absolute",
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              backgroundColor: "#3EA34D", // Green baseball for home run
              border: "2px solid #dfe0d4", // Off-white border
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 10,
              boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
            }}
          >
            <div
              style={{
                width: "70%",
                height: "70%",
                borderRadius: "50%",
                border: "2px dashed #dfe0d4", // Off-white stitching
              }}
            />
          </div>

          {/* Trophy */}
          <div
            style={{
              position: "absolute",
              bottom: "30px",
              width: "60px",
              height: "80px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              zIndex: "5",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "20px 20px 0 0",
                backgroundColor: "#d7ff00", // Lime trophy
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
              }}
            />
            <div
              style={{
                width: "20px",
                height: "30px",
                backgroundColor: "#d7ff00", // Lime trophy
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
              }}
            />
            <div
              style={{
                width: "40px",
                height: "10px",
                backgroundColor: "#d7ff00", // Lime trophy
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
              }}
            />
          </div>
        </div>

        <p style={{ fontSize: "18px", textAlign: "center", maxWidth: "80%", color: "#bcc4f4" }}>
          Congratulations on hitting a home run! Your Legendary Baseball Plinko NFT has been minted and is ready to
          view.
        </p>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
    },
  )
}
