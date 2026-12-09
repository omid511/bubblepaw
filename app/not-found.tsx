"use client";

import Link from "next/link";
import { ArrowLeft, PawPrint } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FBF6EE] px-6">
      <main className="max-w-md text-center">
        <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-2xl bg-[#FDECE1] text-[#D95B16]">
          <PawPrint className="size-7" aria-hidden="true" />
        </div>

        <p className="font-[var(--font-display)] text-7xl md:text-8xl font-medium tracking-tight text-[#111C2D] mb-3">
          404
        </p>

        <h1 className="font-[var(--font-display)] text-2xl md:text-3xl font-medium text-[#111C2D] mb-3">
          Page not found
        </h1>

        <p className="text-base text-[#526072] mb-8 leading-relaxed">
          Looks like this trail wandered off the block. Head back home to see
          our South Austin mobile grooming schedule and pricing.
        </p>

        <Link href="/">
          <Button
            size="lg"
            className="rounded-full bg-[#D95B16] hover:bg-[#BA4A0E] text-white px-7 py-6 text-sm font-semibold"
          >
            <ArrowLeft className="mr-2 size-4" aria-hidden="true" />
            Go Home
          </Button>
        </Link>
      </main>
    </div>
  );
}
