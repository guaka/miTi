"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { NovaEventsPage } from "@/components/nova/events/NovaEventsPage";

function PageContent() {
  const tag = useSearchParams().get("name")?.toLowerCase();
  return <NovaEventsPage fixedTag={tag} />;
}

export default function TagPage() {
  return (
    <Suspense>
      <PageContent />
    </Suspense>
  );
}
