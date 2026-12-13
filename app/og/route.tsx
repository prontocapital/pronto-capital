import { ImageResponse } from "next/og";

// Regenerate daily so copy tweaks propagate without changing the URL.
export const revalidate = 86400;

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "linear-gradient(135deg, #03378d 0%, #02275f 65%, #041b3f 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 4 }}>PRONTO</div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 300,
              letterSpacing: 4,
              color: "#8fe3a6"
            }}
          >
            CAPITAL
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.05,
              maxWidth: 900
            }}
          >
            Logbook-secured loans in Uganda
          </div>
          <div style={{ fontSize: 30, color: "#cfe0ff", maxWidth: 820 }}>
            See indicative cash received and monthly repayment before you apply.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            color: "#cfe0ff"
          }}
        >
          <span>prontocapital.ug</span>
          <span>Kampala · en-UG</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
