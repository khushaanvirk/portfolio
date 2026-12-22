"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

// EXPERIMENT, not for main: shows a layout at real phone widths, zoomed.
// ?l=year,skill&w=390&z=2&h=800&y=0
function Frames() {
  const q = useSearchParams();
  const list = (q.get("l") ?? "now,year,skill,open").split(",");
  const widths = (q.get("w") ?? "390").split(",").map(Number);
  const zoom = Number(q.get("z") ?? 1);
  const h = Number(q.get("h") ?? 960);
  const y = Number(q.get("y") ?? 0);
  return (
    <div className="fixed inset-0 z-50 flex gap-4 overflow-auto bg-[#333]">
      {list.flatMap((l) =>
        widths.map((w) => (
          <div
            key={l + w}
            className="shrink-0 overflow-hidden"
            style={{ width: w * zoom, height: h * zoom }}
          >
            <iframe
              title={`${l} ${w}`}
              src={`/phone/${l}`}
              style={{
                width: w,
                height: 2600,
                transformOrigin: "0 0",
                transform: `scale(${zoom}) translateY(${-y}px)`,
              }}
            />
          </div>
        ))
      )}
    </div>
  );
}

export default function Page() {
  return (
    <Suspense>
      <Frames />
    </Suspense>
  );
}
