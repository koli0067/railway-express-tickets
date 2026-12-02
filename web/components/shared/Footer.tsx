import Link from "next/link";
import { TrainFront, Mail, Phone, MapPin } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Trains", href: "/trains" },
  { name: "My Bookings", href: "/bookings" },
  { name: "Verify Ticket", href: "/verify" },
];

const accountLinks = [
  { name: "Login", href: "/login" },
  { name: "Register", href: "/register" },
  { name: "Dashboard", href: "/dashboard" },
];

export default function Footer() {
  return (
    <footer className="border-t bg-slate-50/70 text-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* ১. ব্র্যান্ড পরিচিতি */}
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-700 text-white">
                <TrainFront className="h-5 w-5" />
              </div>
              <span className="tracking-tight">
                Railway<span className="text-emerald-700">Express</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Fast, reliable online train ticket booking, real-time schedule
              updates, and instant ticket verification.
            </p>
          </div>

          {/* ২. কুইক লিংক */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-emerald-700"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ৩. অ্যাকাউন্ট ও পোর্টাল */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Passenger Portal
            </h3>
            <ul className="space-y-2 text-sm">
              {accountLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-emerald-700"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ৪. সাপোর্ট ও যোগাযোগ */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Support
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-emerald-700" />
                <span>Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-emerald-700" />
                <span>+880 1700-000000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-emerald-700" />
                <span>support@railwayexpress.app</span>
              </li>
            </ul>
          </div>
        </div>

        {/* নিচের কপিরাইট বার */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} RailwayExpress. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-emerald-700">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-emerald-700">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}