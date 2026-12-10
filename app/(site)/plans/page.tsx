import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

// The plan page is now the offer page for The Collective. Old links keep working.
export default function Plans() {
  redirect("/collective");
}
