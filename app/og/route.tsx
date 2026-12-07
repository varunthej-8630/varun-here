import { ImageResponse } from "next/og";
import { metaData } from "app/lib/config";

export function GET(request: Request) {
  let url = new URL(request.url);
  let title = url.searchParams.get("title") || metaData.headline;

  return new ImageResponse(
    (
      <div
        tw="flex flex-col w-full h-full justify-between p-16"
        style={{
          backgroundColor: "#0c0c0e",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div tw="flex items-center justify-between">
          <div tw="flex items-center">
            <span tw="font-bold text-xl tracking-widest uppercase text-neutral-100">
              PARIMI VARUN THEJ · VARUNTHEJ
            </span>
          </div>
          <span
            tw="text-sm px-3 py-1 rounded text-neutral-400"
            style={{ border: "1px solid #27272a" }}
          >
            FOUNDER · ENGINEER · BUILDER
          </span>
        </div>

        <div tw="flex flex-col my-auto">
          <h1 tw="text-5xl font-bold tracking-tight text-white leading-tight">
            {title}
          </h1>
          <p tw="text-xl text-neutral-400 mt-4 max-w-2xl">
            CUSTOS · HOMIES DIGITAL SOLUTIONS PVT LTD · AI · COMPUTER VISION · EMBEDDED SYSTEMS
          </p>
        </div>

        <div
          tw="flex items-center justify-between pt-6 text-sm text-neutral-500"
          style={{ borderTop: "1px solid #27272a" }}
        >
          <span>varun-here.vercel.app</span>
          <span>STILL BUILDING.</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
