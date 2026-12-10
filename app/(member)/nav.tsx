"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/app/_ui/icons";

// Learn, Spaces and Library are hidden from the main path while they are empty. Their routes still work.
export const destinations: { href: string; label: string; icon: IconName }[] = [
  { href: "/edition", label: "This month", icon: "home" },
  { href: "/community", label: "Conversation", icon: "collective" },
];

// Work pages belong to Learn; they are reached from Learn, Library and Home alike.
const owner = (path: string) => destinations.find(({ href }) => path === href || path.startsWith(href + "/"))?.href;

export function MemberNav({ variant }: { variant: "rail" | "bar" }) {
  const active = owner(usePathname());
  return <nav className={"member-nav member-nav-" + variant} aria-label="Workspace">
    {destinations.map(({ href, label, icon }) => <Link key={href} href={href} aria-current={active === href ? "page" : undefined}>
      <Icon name={icon} size={variant === "bar" ? 22 : 20} />
      <span>{label}</span>
    </Link>)}
  </nav>;
}

export function AccountLink({ member, compact }: { member: boolean; compact?: boolean }) {
  const current = usePathname().startsWith("/account");
  return <Link className={"account-link" + (compact ? " compact" : "")} href="/account" aria-current={current ? "page" : undefined}>
    <Icon name="account" />
    <span className={compact ? "visually-hidden" : ""}>Account</span>
    {!compact && <span className={"plan-chip" + (member ? " plus" : "")}>{member ? "Member" : "Free"}</span>}
  </Link>;
}
