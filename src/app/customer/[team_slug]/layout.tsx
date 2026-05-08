import { ReactNode } from "react";
import TeamLayoutClient from "./TeamLayoutClient";

export default async function TeamLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ team_slug: string }>;
}) {
  const resolvedParams = await params;
  const teamSlug = resolvedParams.team_slug;

  return (
    <TeamLayoutClient teamSlug={teamSlug}>
      {children}
    </TeamLayoutClient>
  );
}
