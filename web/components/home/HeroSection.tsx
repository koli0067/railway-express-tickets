"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeftRight,
  ArrowRight,
  Check,
  Calendar,
  Users,
  Train,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const STATIONS = [
  { city: "Dhaka", sub: "Kamalapur", bn: "ঢাকা" },
  { city: "Sylhet", sub: "সিলেট", bn: "সিলেট" },
  { city: "Chattogram", sub: "চট্টগ্রাম", bn: "চট্টগ্রাম" },
  { city: "Rajshahi", sub: "রাজশাহী", bn: "রাজশাহী" },
  { city: "Khulna", sub: "খুলনা", bn: "খুলনা" },
];

const CLASSES = [
  { value: "ANY", label: "Any class", sub: "Shovan Chair to AC Berth" },
  { value: "SHOVAN_CHAIR", label: "Shovan Chair", sub: "Standard seating" },
  { value: "SNIGDHA", label: "Snigdha", sub: "Air-conditioned chair" },
  { value: "AC_BERTH", label: "AC Berth", sub: "Sleeper cabin" },
];

export default function HeroSection() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"book" | "find">("book");

  const [fromStation, setFromStation] = useState(STATIONS[0]);
  const [toStation, setToStation] = useState(STATIONS[1]);
  const [journeyDate, setJourneyDate] = useState("2026-12-03");
  const [passengers, setPassengers] = useState(1);
  const [seatClass, setSeatClass] = useState(CLASSES[0]);
  const [pnrCode, setPnrCode] = useState("");

  const handleSwapStations = () => {
    const temp = fromStation;
    setFromStation(toStation);
    setToStation(temp);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === "book") {
      const params = new URLSearchParams({
        from: fromStation.city,
        to: toStation.city,
        date: journeyDate,
        passengers: String(passengers),
        class: seatClass.value,
      });
      router.push(`/trains?${params.toString()}`);
    } else {
      if (!pnrCode.trim()) return;
      router.push(`/bookings?pnr=${encodeURIComponent(pnrCode.trim())}`);
    }
  };

  return (
    <section
      id="search"
      className="relative w-full overflow-x-clip bg-[#140e0b] pb-24 pt-6 sm:pb-28 sm:pt-8"
    >
      {/* মেইন ফ্রেম (ট্রেনের জানালার লুক + প্রকৃতির ব্যাকগ্রাউন্ড) */}
      <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-2xl border-x-[14px] border-t-[14px] border-[#1c130e]  shadow-2xl sm:mx-4 sm:rounded-2xl sm:border-x-[28px] sm:border-t-[22px] lg:mx-auto">
        {/* ধীরগতির স্কেল মোশনসহ ব্যাকগ্রাউন্ড ইমেজ */}
        <motion.div
          initial={{ scale: 1.08, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[540px] w-full bg-cover bg-center sm:min-h-[580px] rounded-2xl"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1800&q=80')",
          }}
        >
          {/* ডার্ক ওভারলে যাতে সাদা লেখা পরিষ্কার ফুটে ওঠে */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/65" />

          {/* ট্রেনের জানালার বাম ও ডান পিলারের হালকা ফ্রেম ইফেক্ট */}
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-8 bg-gradient-to-r from-[#1a110c]/80 to-transparent md:block" />
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-8 bg-gradient-to-l from-[#1a110c]/80 to-transparent md:block" />

          {/* সেন্টার কন্টেন্ট */}
          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center justify-center px-4 pb-28 pt-14 text-center text-white sm:pb-32 sm:pt-20">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl text-3xl font-bold leading-[1.12] tracking-tight sm:text-5xl md:text-[56px]"
            >
              Book your Bangladesh train seat in minutes.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base"
            >
              Compare intercity trains, see live seats in every class and pay
              securely. No queues at the counter.
            </motion.p>

            {/* পেমেন্ট মেথড ব্যাজ */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.4, ease: "easeOut" }}
              className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-white/85"
            >
              <span className="mr-1 text-[16px] font-medium text-white/75">
                Pay with
              </span>
              <span className="rounded bg-white px-2 py-0.5 text-[16px] font-bold text-[#e2136e] shadow-sm">
                bKash
              </span>
              <span className="rounded bg-white px-2 py-0.5 text-[16px] font-bold text-[#f6921e] shadow-sm">
                nagad
              </span>
              <span className="rounded bg-white px-2 py-0.5 text-[16px] font-bold text-[#1a1f71] shadow-sm">
                VISA
              </span>
              <span className="inline-flex h-6 w-8 items-center justify-center rounded bg-white shadow-sm">
                <span className="h-3 w-3 rounded-full bg-[#eb001b]" />
                <span className="-ml-1.5 h-3 w-3 rounded-full bg-[#f79e1b]/90" />
              </span>
            </motion.div>

            {/* চেকমার্ক ফিচার লাইন */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.5, ease: "easeOut" }}
              className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-white/90"
            >
              <span className="inline-flex items-center gap-1.5 text-[16px]">
                <Check className="h-3.5 w-3.5 text-emerald-300" />
                No overbooking, ever
              </span>
              <span className="inline-flex items-center gap-1.5 text-[16px]">
                <Check className="h-3.5 w-3.5 text-emerald-300" />
                Instant PNR on payment
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* ফ্লোটিং সার্চ কার্ড (ওভারল্যাপ করা) */}
      <motion.div
        initial={{ opacity: 0, y: 34 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto -mt-20 max-w-5xl px-4 sm:-mt-24 sm:px-6"
      >
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.14)]">
          {/* ট্যাব হেডার */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 pt-3.5 pb-0 sm:px-6">
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setActiveTab("book")}
                className={`relative pb-3 text-sm font-medium transition-colors ${
                  activeTab === "book"
                    ? "text-slate-900"
                    : "text-slate-400 hover:text-slate-700"
                }`}
              >
                Book a seat
                {activeTab === "book" && (
                  <motion.span
                    layoutId="heroActiveTab"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#165336]"
                  />
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("find")}
                className={`relative pb-3 text-sm font-medium transition-colors ${
                  activeTab === "find"
                    ? "text-slate-900"
                    : "text-slate-400 hover:text-slate-700"
                }`}
              >
                Find my booking
                {activeTab === "find" && (
                  <motion.span
                    layoutId="heroActiveTab"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#165336]"
                  />
                )}
              </button>
            </div>

            <p className="hidden pb-3 text-xs text-slate-400 sm:block">
              One-way · up to 4 passengers per booking
            </p>
          </div>

          {/* সার্চ ফর্ম */}
          <form onSubmit={handleSearchSubmit} className="p-4 sm:p-5">
           {activeTab === "book" ? (
              <div className="grid grid-cols-1 items-stretch gap-3 lg:grid-cols-12 lg:gap-2">
                {/* From + Swap + To (৪ কলাম) */}
                <div className="relative flex flex-col gap-2 sm:flex-row sm:items-center lg:col-span-4">
                  {/* From */}
                  <div className="flex-1 rounded-xl border border-slate-100 bg-slate-50/50 px-3 py-2.5 transition-colors focus-within:border-emerald-700/40 focus-within:bg-white">
                    <label className="block text-[11px] font-medium text-slate-400">
                      From
                    </label>
                    <select
                      value={fromStation.city}
                      onChange={(e) => {
                        const found = STATIONS.find(
                          (s) => s.city === e.target.value
                        );
                        if (found) setFromStation(found);
                      }}
                      className="mt-0.5 w-full cursor-pointer appearance-none bg-transparent text-base font-bold text-slate-900 focus:outline-none"
                    >
                      {STATIONS.map((s) => (
                        <option key={s.city} value={s.city}>
                          {s.city}
                        </option>
                      ))}
                    </select>
                    <span className="block text-xs text-slate-400">
                      {fromStation.sub}
                    </span>
                  </div>

                  {/* Swap Button */}
                  <motion.button
                    type="button"
                    whileTap={{ rotate: 180, scale: 0.92 }}
                    transition={{ duration: 0.25 }}
                    onClick={handleSwapStations}
                    aria-label="Swap stations"
                    className="z-10 mx-auto -my-3.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition-colors hover:border-emerald-700/40 hover:text-emerald-700 sm:mx-0 sm:my-0 sm:-ml-3.5 sm:-mr-3.5"
                  >
                    <ArrowLeftRight className="h-3.5 w-3.5" />
                  </motion.button>

                  {/* To */}
                  <div className="flex-1 rounded-xl border border-slate-100 bg-slate-50/50 px-3 py-2.5 transition-colors focus-within:border-emerald-700/40 focus-within:bg-white sm:pl-5">
                    <label className="block text-[11px] font-medium text-slate-400">
                      To
                    </label>
                    <select
                      value={toStation.city}
                      onChange={(e) => {
                        const found = STATIONS.find(
                          (s) => s.city === e.target.value
                        );
                        if (found) setToStation(found);
                      }}
                      className="mt-0.5 w-full cursor-pointer appearance-none bg-transparent text-base font-bold text-slate-900 focus:outline-none"
                    >
                      {STATIONS.map((s) => (
                        <option key={s.city} value={s.city}>
                          {s.city}
                        </option>
                      ))}
                    </select>
                    <span className="block text-xs text-slate-400">
                      {toStation.bn}
                    </span>
                  </div>
                </div>

                {/* Journey Date (২ কলাম) */}
                <div className="flex flex-col justify-center rounded-xl border border-slate-100 bg-slate-50/50 px-3 py-2.5 transition-colors focus-within:border-emerald-700/40 focus-within:bg-white lg:col-span-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                    <Calendar className="h-3 w-3" />
                    Journey date
                  </span>
                  <input
                    type="date"
                    value={journeyDate}
                    onChange={(e) => setJourneyDate(e.target.value)}
                    className="mt-1 w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none"
                  />
                  <span className="mt-0.5 text-xs text-slate-400">
                    {new Date(journeyDate + "T00:00:00").toLocaleDateString(
                      "en-US",
                      { weekday: "long" }
                    )}
                  </span>
                </div>

                {/* Passengers (২ কলাম) */}
                <div className="flex flex-col justify-center rounded-xl border border-slate-100 bg-slate-50/50 px-3 py-2.5 transition-colors focus-within:border-emerald-700/40 focus-within:bg-white lg:col-span-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                    <Users className="h-3 w-3" />
                    Passengers
                  </span>
                  <select
                    value={passengers}
                    onChange={(e) => setPassengers(Number(e.target.value))}
                    className="mt-0.5 w-full cursor-pointer appearance-none bg-transparent text-base font-bold text-slate-900 focus:outline-none"
                  >
                    {[1, 2, 3, 4].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? "passenger" : "passengers"}
                      </option>
                    ))}
                  </select>
                  <span className="text-xs text-slate-400">Up to 4</span>
                </div>

                {/* Class (২ কলাম) */}
                <div className="flex flex-col justify-center rounded-xl border border-slate-100 bg-slate-50/50 px-3 py-2.5 transition-colors focus-within:border-emerald-700/40 focus-within:bg-white lg:col-span-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                    <Train className="h-3 w-3" />
                    Class
                  </span>
                  <select
                    value={seatClass.value}
                    onChange={(e) => {
                      const found = CLASSES.find(
                        (c) => c.value === e.target.value
                      );
                      if (found) setSeatClass(found);
                    }}
                    className="mt-0.5 w-full cursor-pointer appearance-none bg-transparent text-base font-bold text-slate-900 focus:outline-none"
                  >
                    {CLASSES.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <span className="truncate text-xs text-slate-400">
                    {seatClass.sub}
                  </span>
                </div>

                {/* Search Trains Button (২ কলাম) */}
                <div className="flex items-stretch lg:col-span-2">
                  <motion.div
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex w-full"
                  >
                    <Button
                      type="submit"
                      className="h-full min-h-[54px] w-full whitespace-nowrap rounded-xl bg-[#165336] px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#11422a]"
                    >
                      <span>Search trains</span>
                      <ArrowRight className="ml-1.5 h-4 w-4 shrink-0" />
                    </Button>
                  </motion.div>
                </div>
              </div>
            ) 
            
            
            : (
              /* Find my booking ট্যাব */
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex-1 rounded-xl border border-slate-200/80 bg-slate-50/60 px-4 py-3">
                  <label className="block text-[11px] font-medium text-slate-400">
                    PNR / Ticket Reference
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. PNR-894210 or phone number"
                    value={pnrCode}
                    onChange={(e) => setPnrCode(e.target.value)}
                    className="mt-0.5 w-full bg-transparent text-base font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                <Button
                  type="submit"
                  className="h-14 rounded-xl bg-[#165336] px-6 text-sm font-semibold text-white hover:bg-[#11422a]"
                >
                  <Search className="mr-2 h-4 w-4" />
                  Find booking
                </Button>
              </div>
            )}
          </form>
        </div>
      </motion.div>
    </section>
  );
}