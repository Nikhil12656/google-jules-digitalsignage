import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");

  if (!code) {
    return NextResponse.json({ error: "Missing code" }, { status: 400 });
  }

  const display = await prisma.display.findUnique({
    where: { pairingCode: code },
  });

  if (display) {
    // If we find a display with this code, it has been paired!
    return NextResponse.json({ paired: true, display });
  }

  return NextResponse.json({ paired: false });
}
