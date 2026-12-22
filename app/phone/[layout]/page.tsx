import { notFound } from "next/navigation";
import { HomeView } from "@/components/home/HomeView";
import type { PhoneLayout } from "@/components/home/Rows";

// EXPERIMENT, not for main: one address per phone layout.
const layouts: PhoneLayout[] = ["now", "year", "skill", "open"];

export const dynamicParams = false;

export function generateStaticParams() {
  return layouts.map((layout) => ({ layout }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ layout: string }>;
}) {
  const { layout } = await params;
  const match = layouts.find((l) => l === layout);
  if (!match) notFound();
  return <HomeView layout={match} />;
}
