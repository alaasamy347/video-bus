import { cacheTags } from "@/constants";

import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  revalidateTag(cacheTags.DATA_CACHE_TAG);

  // const redirectUrl = new URL("/", request.url);

  // return NextResponse.redirect(redirectUrl);

  redirect("/");
  // return Response.json({ revalidated: true, now: Date.now() });
}
