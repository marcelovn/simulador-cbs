import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Simulador de CBS — Contribuição sobre Bens e Serviços";
export const size = { width: 1200, height: 630 };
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
          background: "#1b3a2f",
          color: "#f3efe6",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 2 }}>SIMULADORCBS.COM.BR</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1, fontWeight: 600 }}>Simulador de CBS</div>
          <div style={{ marginTop: 24, fontSize: 32, maxWidth: 860, lineHeight: 1.35 }}>
            Contribuição sobre Bens e Serviços, de 2026 a 2033. Estimativa, com o passo a passo.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
