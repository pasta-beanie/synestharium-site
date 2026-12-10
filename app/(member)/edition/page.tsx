import { redirect } from "next/navigation";
import { currentEdition, editionHref } from "@/lib/editions";

export const dynamic = "force-dynamic";

/** Members' starting point: always this month's edition. */
export default async function EditionIndex({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  const { welcome } = await searchParams;
  redirect(editionHref(currentEdition()) + (welcome ? "?welcome=1" : ""));
}
