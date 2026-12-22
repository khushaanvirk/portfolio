import Home from "@/app/page";

// EXPERIMENT, not for main: one address per marker.
export const dynamicParams = false;

export function generateStaticParams() {
  return ["skill", "year"].map((layout) => ({ layout }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ layout: string }>;
}) {
  const { layout } = await params;
  return (
    <div data-m={layout} className="group/p">
      <Home />
    </div>
  );
}
