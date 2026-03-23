"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export function HomeButtons() {
  return (
    <div className="mt-8 flex gap-3">
      <Link href="/sign-in" className={buttonVariants()}>
        Get started
      </Link>
      <Link
        href="/dashboard"
        className={buttonVariants({ variant: "outline" })}
      >
        Dashboard
      </Link>
    </div>
  );
}
