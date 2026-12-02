"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TrainFront, Menu, Ticket, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Trains", href: "/trains" },
  { name: "My Bookings", href: "/bookings" },
  { name: "Verify Ticket", href: "/verify" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // আপাতত ডামি auth স্টেট (পরে BetterAuth/JWT এর সাথে কানেক্ট করবে)
  const isLoggedIn = false;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* ব্র্যান্ড লোগো */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-700 text-white">
            <TrainFront className="h-5 w-5" />
          </div>
          <span className="tracking-tight">
            Railway<span className="text-emerald-700">Express</span>
          </span>
        </Link>

        {/* ডেস্কটপ নেভিগেশন লিংক */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-emerald-700 ${
                  isActive
                    ? "text-emerald-700 font-semibold"
                    : "text-muted-foreground"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* ডেস্কটপ অ্যাকশন বাটন */}
        <div className="hidden md:flex items-center gap-3">
          {isLoggedIn ? (
            <Button variant="outline" size="sm">
              <Link href="/dashboard" className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Dashboard
              </Link>
            </Button>
          ) : (
            <>
              <Button variant="ghost" size="sm">
                <Link href="/login">Login</Link>
              </Button>
              <Button
                size="sm"
                className="bg-emerald-700 hover:bg-emerald-800 text-white"
                
              >
                <Link href="/register">Register</Link>
              </Button>
            </>
          )}
        </div>

        {/* মোবাইল মেনু (Sheet) */}
        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger>
              <Button variant="ghost" size="icon" aria-label="Open Menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[260px]">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 text-left">
                  <TrainFront className="h-5 w-5 text-emerald-700" />
                  Railway Express
                </SheetTitle>
              </SheetHeader>

              <div className="mt-6 flex flex-col gap-3">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50"
                          : "text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}

                <div className="my-2 border-t" />

                {isLoggedIn ? (
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2"
                    
                    onClick={() => setOpen(false)}
                  >
                    <Link href="/dashboard">
                      <Ticket className="h-4 w-4" />
                      Dashboard
                    </Link>
                  </Button>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Button
                      variant="outline"
                      className="w-full"
                     
                      onClick={() => setOpen(false)}
                    >
                      <Link href="/login">Login</Link>
                    </Button>
                    <Button
                      className="w-full bg-emerald-700 hover:bg-emerald-800 text-white"
                      
                      onClick={() => setOpen(false)}
                    >
                      <Link href="/register">Register</Link>
                    </Button>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}