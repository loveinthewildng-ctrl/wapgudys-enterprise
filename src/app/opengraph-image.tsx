import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Wapgudys Enterprise — Digital Services, Commerce and Business Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      justifyContent: "space-between", padding: "72px 82px", color: "#f3f0e8",
      background: "radial-gradient(circle at 82% 24%, rgba(201,170,120,.24), transparent 28%), linear-gradient(125deg, #10130f 0%, #20271e 58%, #11140f 100%)",
      fontFamily: "Arial, sans-serif", position: "relative"
    }}>
      <div style={{ position: "absolute", right: "-95px", top: "-180px", width: "600px", height: "600px", border: "1px solid rgba(226,208,172,.22)", borderRadius: "50%", display: "flex" }} />
      <div style={{ display: "flex", alignItems: "center", gap: "18px", fontSize: 22, letterSpacing: "5px", color: "#e2d0ac" }}>
        <div style={{ width: 10, height: 10, borderRadius: 10, background: "#c9aa78", display: "flex" }} />
        WAPGUDYS ENTERPRISE
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: "900px" }}>
        <div style={{ fontSize: 18, letterSpacing: "5px", color: "#c9aa78", marginBottom: 24 }}>BUSINESS • DIGITAL • COMMERCE</div>
        <div style={{ fontSize: 76, lineHeight: 1.04, fontWeight: 700, letterSpacing: "-3px" }}>Connecting ideas.</div>
        <div style={{ fontSize: 76, lineHeight: 1.04, fontWeight: 700, letterSpacing: "-3px", color: "#e2d0ac" }}>Creating possibilities.</div>
        <div style={{ fontSize: 25, lineHeight: 1.5, color: "#c3c8bb", marginTop: 28 }}>Digital services, creative solutions, commerce, learning and distribution.</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(243,240,232,.22)", paddingTop: 22, fontSize: 16, letterSpacing: "3px", color: "#aeb4a5" }}>
        <span>WAPGUDYS-ENTERPRISE.VERCEL.APP</span>
        <span>NIGERIA</span>
      </div>
    </div>,
    { ...size }
  );
}
