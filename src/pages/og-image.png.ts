import Favicon from "@/components/react/favicon";
import OgImage from "@/components/react/og-image";
import { BRAND_NAME, SITE_TITLE } from "@/lib/consts";
import { ImageResponse } from "@vercel/og";
export const size = {
  width: 1200,
  height: 630,
};
export async function GET() {
  return new ImageResponse(OgImage({ icon: Favicon, BRAND_NAME, SITE_TITLE }), {
    ...size,
  });
}
