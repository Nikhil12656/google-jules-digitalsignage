import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { email, password, teamName, teamSlug } = await req.json();

    if (!email || !password || !teamName || !teamSlug) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: "Email already in use" }, { status: 400 });
    }

    // Check if team slug exists
    const existingTeam = await prisma.team.findUnique({ where: { slug: teamSlug } });
    if (existingTeam) {
      return NextResponse.json({ error: "Team slug already taken" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });

    const team = await prisma.team.create({
      data: {
        name: teamName,
        slug: teamSlug,
      },
    });

    await prisma.teamMember.create({
      data: {
        userId: user.id,
        teamId: team.id,
        role: "admin",
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
