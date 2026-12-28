import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "PyOps Tech Solutions";
export default function Image() {
  return new ImageResponse(<div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 90, background: "#0b1230", color: "white" }}><div style={{ fontSize: 76 }}>PyOps Tech Solutions</div><div style={{ fontSize: 34, color: "#ffb22e", marginTop: 24 }}>Your Technology Partner for Digital Innovation</div></div>, size);
}
