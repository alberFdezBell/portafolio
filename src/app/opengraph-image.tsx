import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Alberto Fernández Bellido — Desarrollador web junior en formación (DAW) · Base SMR";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          background:
            "radial-gradient(circle at 80% 25%, rgba(16, 185, 129, 0.16), transparent 45%), radial-gradient(circle at 20% 85%, rgba(34, 211, 238, 0.12), transparent 40%), #090d16",
          color: "#f8fafc",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "24px",
            color: "#34d399",
            letterSpacing: "0.04em",
          }}
        >
          <span
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              backgroundColor: "#34d399",
            }}
          />
          <span>alberto@dev:~$</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#ffffff",
            }}
          >
            Alberto Fernández Bellido
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 400,
              lineHeight: 1.35,
              color: "#cbd5e1",
              maxWidth: "920px",
            }}
          >
            Desarrollador web junior en formación (DAW) con base en sistemas,
            redes y despliegue (SMR).
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#94a3b8",
          }}
        >
          <span>Next.js · TypeScript · Docker · Sistemas y Redes</span>
          <span style={{ color: "#34d399", fontWeight: 600 }}>aferbel.es</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
