import onError, { CustomError } from "@/server/middlewares/errorMiddleware";
import ErrorHandler from "@/utils/errorHandler";
import { fetcher } from "@/utils/fetcher";
import { NextResponse } from "next/server";
type ContextType = {
  params: {
    locale: string;
  };
};
export async function POST(request: Request, ctx: ContextType) {
  const { locale } = ctx.params;
  if (!locale)
    throw new ErrorHandler(undefined, "Missing required parameters!", 422);
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email");
    const url = `${process.env.API_URL}/API/${process.env.PROJECT_CODE}/NewsLetter/${process.env.COUNTRY_CODE}/${locale}/Subscribe?email=${email}`;

    const data = await fetcher(url, { method: "POST" });
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    return onError(error as CustomError);
  }
}
