import { NextResponse } from "next/server";
import { isAxiosError } from "axios";
import sunWorldApi from "@/axios/sunworldApi";

export async function POST(req: Request) {
  try {
    const { siteCodes, date } = await req.json();

    const { data } = await sunWorldApi.get(`/ota/product/listing`, {
      params: {
        lang: "vi",
        siteCodes,
        date,
        page: 1,
        per_page: 100,
      },
    });

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("Error in get-products API:", error);
    if (isAxiosError(error)) {
      if (error.response) {
        return NextResponse.json(
          {
            message: "Sunworld API error",
            details: error.response.data,
          },
          { status: error.response.status }
        );
      }

      // 2. Request đã gửi nhưng không nhận được phản hồi (timeout, mất mạng)
      if (error.request) {
        return NextResponse.json(
          { message: "Sunworld không phản hồi", code: error.code },
          { status: 504 }
        );
      }
    }

    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Internal error" },
      { status: 500 }
    );
  }
}
