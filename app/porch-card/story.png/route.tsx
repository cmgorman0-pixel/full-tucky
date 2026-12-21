import { ImageResponse } from "next/og";
import { questionOfTheWeek } from "@/lib/porch";

// This week's Front Porch question as an Instagram Story picture (1080 x 1920).
// It changes by itself every Monday; /porch-card is where the team saves it.
// Edge runtime: the photo, logo and fonts are bundled with the route.
export const runtime = "edge";
export const revalidate = 3600;

const CREAM = "#f6efe2";
const AMBER = "#d39243";
const ESPRESSO = "#1c130d";

export async function GET() {
  const [photo, logo, bebas, playfair] = await Promise.all([
    fetch(new URL("../../../public/images/hero-poster.jpg", import.meta.url)).then((r) => r.arrayBuffer()),
    fetch(new URL("../../../public/images/fulltucky-logo-light.png", import.meta.url)).then((r) => r.arrayBuffer()),
    fetch(new URL("../../../assets/fonts/BebasNeue.woff", import.meta.url)).then((r) => r.arrayBuffer()),
    fetch(new URL("../../../assets/fonts/PlayfairItalic.woff", import.meta.url)).then((r) => r.arrayBuffer()),
  ]);
  const question = questionOfTheWeek();
  // Long questions get a little smaller so they stay within five lines.
  const size = question.length > 70 ? 118 : question.length > 48 ? 132 : 150;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: ESPRESSO }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo as unknown as string}
          alt=""
          width={1080}
          height={1920}
          style={{ position: "absolute", inset: 0, objectFit: "cover", objectPosition: "65% 50%" }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1080,
            height: 1920,
            display: "flex",
            background:
              "linear-gradient(180deg, rgba(20,14,10,0.9) 0%, rgba(20,14,10,0.8) 45%, rgba(20,14,10,0.5) 68%, rgba(20,14,10,0.92) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            width: "100%",
            height: "100%",
            padding: "190px 90px 170px",
          }}
        >
          {/* The logo file has a wide empty margin; the frame crops it away. */}
          <div style={{ display: "flex", width: 230, height: 230, overflow: "hidden", position: "relative" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo as unknown as string} alt="" width={300} height={300} style={{ position: "absolute", left: -35, top: -35 }} />
          </div>

          <div style={{ display: "flex", alignItems: "center", marginTop: 90 }}>
            <div style={{ display: "flex", width: 70, height: 4, background: AMBER, marginRight: 24 }} />
            <div style={{ display: "flex", fontFamily: "Playfair", fontSize: 52, color: AMBER }}>
              This week on the Front Porch
            </div>
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 36,
              fontFamily: "Bebas",
              fontSize: size,
              lineHeight: 1,
              color: CREAM,
              textTransform: "uppercase",
            }}
          >
            {question}
          </div>

          {/* Left open for Instagram's link sticker. */}
          <div style={{ display: "flex", flex: 1 }} />

          <div style={{ display: "flex", fontFamily: "Bebas", fontSize: 64, color: CREAM, letterSpacing: 2 }}>
            Answer at fulltucky.com
          </div>
          <div style={{ display: "flex", fontFamily: "Playfair", fontSize: 40, color: "rgba(246,239,226,.8)", marginTop: 10 }}>
            First name and town. We read every one.
          </div>
        </div>
      </div>
    ),
    {
      width: 1080,
      height: 1920,
      fonts: [
        { name: "Bebas", data: bebas, weight: 400, style: "normal" },
        { name: "Playfair", data: playfair, weight: 400, style: "italic" },
      ],
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=3600" },
    },
  );
}
