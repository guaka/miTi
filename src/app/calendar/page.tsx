"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { NovaCalendarDetail } from "@/components/nova/calendar/NovaCalendarDetail";

function PageContent() {
  const id = useSearchParams().get("id");
  if (!id) {
    return (
      <Link href="/calendars" className="m-4 inline-block underline">
        Browse calendars
      </Link>
    );
  }
  return <NovaCalendarDetail calendarId={id} />;
}

export default function CalendarPage() {
  return (
    <Suspense>
      <PageContent />
    </Suspense>
  );
}
