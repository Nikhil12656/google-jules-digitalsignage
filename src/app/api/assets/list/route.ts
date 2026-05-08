import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const teamSlug = searchParams.get("teamSlug");

  if (!teamSlug) {
    return NextResponse.json({ error: "Missing team slug" }, { status: 400 });
  }

  const team = await prisma.team.findUnique({ where: { slug: teamSlug } });
  if (!team) {
    return NextResponse.json({ error: "Team not found" }, { status: 404 });
  }

  const assets = await prisma.asset.findMany({
    where: { teamId: team.id },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ assets });
}
