import { userController } from "@/backend/controller/user.module";
import { mapHttpStatus } from "@/backend/utils/mapHttpResponse";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const result = await userController.register(request);

  return NextResponse.json(
    {
      status: result.status,
      message: result.message,
      data: result.data ?? null,
    },
    {
      status: mapHttpStatus(result.status),
    }
  );
}
