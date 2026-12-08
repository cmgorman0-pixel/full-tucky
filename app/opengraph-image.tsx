import { ImageResponse } from "next/og";

// The picture shown when the site's link is texted or posted: the fire-pit
// photo from the shoot with the logo over it. Built once, at deploy.
// Edge runtime: the two pictures are bundled with the route and read by URL.
export const runtime = "edge";

export const alt = "Full'Tucky — Beyond Southern. Hats and hoodies from Louisville, Kentucky.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";


export default async function OpengraphImage() {
  const [photo, logo] = await Promise.all([
    fetch(new URL("../public/images/hero-poster.jpg", import.meta.url)).then((r) => r.arrayBuffer()),
    fetch(new URL("../public/images/fulltucky-logo-light.png", import.meta.url)).then((r) => r.arrayBuffer()),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#1c130d" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo as unknown as string} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background: "linear-gradient(to right, rgba(20,14,10,.9), rgba(20,14,10,.55) 55%, rgba(20,14,10,.2))",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingLeft: 70,
            height: "100%",
          }}
        >
          {/* The logo file has a wide empty margin; the frame crops it away. */}
          <div style={{ display: "flex", width: 380, height: 380, overflow: "hidden", position: "relative" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo as unknown as string} alt="" width={500} height={500} style={{ position: "absolute", left: -60, top: -60 }} />
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 26,
              color: "#f6efe2",
              fontSize: 25,
              letterSpacing: 6,
            }}
          >
            HATS &amp; HOODIES · LOUISVILLE, KENTUCKY
          </div>
        </div>
      </div>
    ),
    size,
  );
}
