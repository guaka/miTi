"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { NovaEventDetail } from "@/components/nova/event/NovaEventDetail";

function PageContent() {
  const id = useSearchParams().get("id");
  if (!id) {
    return (
      <Link href="/list" className="m-4 inline-block underline">
        Browse events
      </Link>
    );
  }
  return <NovaEventDetail eventId={id} />;
}

export default function EventPage() {
  return (
    <Suspense>
      <PageContent />
    </Suspense>
  );
}
