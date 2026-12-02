"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TrainFront, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { name: "Search trains", href: "/#search" },
  { name: "Popular routes", href: "/#popular-routes" },
  { name: "How it works", href: "/#how-it-works" },
  { name: "Help", href: "/help" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* বাম: লোগো + ব্র্যান্ড নাম */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#165336] text-white">
            <TrainFront className="h-4 w-4" />
          </div>
          <span className="text-[17px] font-semibold tracking-tight text-slate-900">
            RailBondhu
          </span>
        </Link>

        {/* মাঝখান: ডেস্কটপ নেভিগেশন লিংক */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-normal transition-colors hover:text-slate-900 ${
                  isActive ? "text-slate-900 font-medium" : "text-slate-500"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* ডান: Log in & Sign up */}
        <div className="hidden md:flex items-center gap-5">
          <Link
            href="/login"
            className="text-sm font-normal text-slate-700 transition-colors hover:text-slate-950"
          >
            Log in
          </Link>
          <Button
           
            variant="outline"
            className="h-9 rounded-lg border-slate-200 bg-white px-4 text-sm font-medium text-slate-900 shadow-none hover:bg-slate-50"
          >
            <Link href="/register">Sign up</Link>
          </Button>
        </div>

        {/* মোবাইল মেনু (Sheet) */}
        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open menu"
                className="text-slate-700"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[260px]">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 text-left text-base font-semibold text-slate-900">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#165336] text-white">
                    <TrainFront className="h-4 w-4" />
                  </span>
                  RailBondhu
                </SheetTitle>
              </SheetHeader>

              <div className="mt-6 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                  >
                    {link.name}
                  </Link>
                ))}

                <div className="my-3 border-t border-slate-100" />

                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2 text-center text-sm text-slate-700 hover:bg-slate-50"
                >
                  Log in
                </Link>
                <Button
                  
                  variant="outline"
                  className="w-full rounded-lg border-slate-200 text-sm font-medium text-slate-900 shadow-none"
                  onClick={() => setOpen(false)}
                >
                  <Link href="/register">Sign up</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}