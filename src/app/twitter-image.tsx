import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "YAD — Youth Advancement for Development";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  // Read from the build itself so the image never depends on the live site.
  const logo = await readFile(join(process.cwd(), "public/assets/images/yad_logo.png"));
  const logoData = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        background: "linear-gradient(to bottom right, #f0fdf4, #ffffff)",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "sans-serif",
      }}
    >
      <img
        src={logoData}
        width={400}
        height={404}
        alt="YAD Logo"
        style={{ marginBottom: "30px" }}
      />
      <div
        style={{
          fontSize: 48,
          fontWeight: "bold",
          color: "#166534",
          textAlign: "center",
          padding: "0 40px",
          lineHeight: 1.2,
        }}
      >
        Youth Advancement for Development
      </div>
    </div>,
    {
      ...size,
    },
  );
}
