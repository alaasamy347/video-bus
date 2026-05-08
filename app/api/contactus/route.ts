import onError, { CustomError } from "@/server/middlewares/errorMiddleware";
import { fetcher } from "@/utils/fetcher";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const formData = await request.formData();
  try {
    const url = `${process.env.API_URL}/API/${process.env.PROJECT_CODE}/ContactUs/${process.env.COUNTRY_CODE}`;
    console.log({ url });
    const data = await fetcher(url, { method: "POST", body: formData });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    return onError(error as CustomError);
  }
}
