import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

// The former home now forwards to this month's edition, so old links and bookmarks keep working.
export default async function Dashboard({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  const { welcome } = await searchParams;
  redirect("/edition" + (welcome ? "?welcome=1" : ""));
}
