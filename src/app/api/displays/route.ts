import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { name, pairingCode, teamSlug } = await req.json();

    if (!name || !pairingCode || !teamSlug) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const team = await prisma.team.findUnique({ where: { slug: teamSlug } });
    if (!team) {
      return NextResponse.json({ error: "Team not found" }, { status: 404 });
    }

    // Check if pairing code is already used
    const existing = await prisma.display.findUnique({ where: { pairingCode } });
    if (existing) {
      return NextResponse.json({ error: "Pairing code already used" }, { status: 400 });
    }

    const display = await prisma.display.create({
      data: {
        name,
        pairingCode,
        teamId: team.id,
        status: "online", // Set to online directly upon pairing
      },
    });

    return NextResponse.json({ success: true, display });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
