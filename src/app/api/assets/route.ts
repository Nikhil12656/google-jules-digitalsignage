import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { name, type, url, content, teamSlug } = await req.json();

    if (!name || !type || !teamSlug) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const team = await prisma.team.findUnique({ where: { slug: teamSlug } });
    if (!team) {
      return NextResponse.json({ error: "Team not found" }, { status: 404 });
    }

    const asset = await prisma.asset.create({
      data: {
        name,
        type,
        url,
        content,
        teamId: team.id,
      },
    });

    return NextResponse.json({ success: true, asset });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
