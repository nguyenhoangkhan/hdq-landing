import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt =
  "HDQ Solution — Giải pháp công nghệ thông tin & Chuyển đổi số doanh nghiệp";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(
    path.join(process.cwd(), "public", "logo.png")
  );
  const logoBase64 = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #FFFFFF 0%, #F5F9FE 48%, #E3EEF9 100%)",
          padding: "64px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(255, 255, 255, 0.9)",
            border: "2px solid #E2EAF5",
            borderRadius: "36px",
            padding: "56px 72px",
            boxShadow: "0 24px 60px rgba(65, 124, 191, 0.14)",
          }}
        >
          <img
            src={logoBase64}
            alt="HDQ Solution"
            width={520}
            height={123}
            style={{ objectFit: "contain" }}
          />
          <div
            style={{
              marginTop: "32px",
              fontSize: "28px",
              fontWeight: 700,
              color: "#0E1C30",
              textAlign: "center",
            }}
          >
            Giải pháp công nghệ thông tin &amp; Chuyển đổi số doanh nghiệp
          </div>
          <div
            style={{
              marginTop: "14px",
              fontSize: "20px",
              fontWeight: 500,
              color: "#2F62A1",
              textAlign: "center",
            }}
          >
            ERP · DMS · E.Commerce · WMS · AI Marketing
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
