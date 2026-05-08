import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "super-secret-jwt-key");

export default async function Dashboard({
  params,
}: {
  params: Promise<{ team_slug: string }>;
}) {
  const resolvedParams = await params;
  const teamSlug = resolvedParams.team_slug;

  const team = await prisma.team.findUnique({
    where: { slug: teamSlug },
  });

  if (!team) {
    return <div>Team not found</div>;
  }

  const [totalDisplays, totalAssets, totalPlaylists, totalSchedules] = await Promise.all([
    prisma.display.count({ where: { teamId: team.id } }),
    prisma.asset.count({ where: { teamId: team.id } }),
    prisma.playlist.count({ where: { teamId: team.id } }),
    prisma.schedule.count({ where: { teamId: team.id } }),
  ]);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Total Displays</h3>
          <p className="text-3xl font-bold mt-2">{totalDisplays}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Total Assets</h3>
          <p className="text-3xl font-bold mt-2">{totalAssets}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Playlists</h3>
          <p className="text-3xl font-bold mt-2">{totalPlaylists}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Schedules</h3>
          <p className="text-3xl font-bold mt-2">{totalSchedules}</p>
        </div>
      </div>

      <div className="mt-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
        <p className="text-gray-500 text-sm">No recent activity found.</p>
      </div>
    </div>
  );
}
