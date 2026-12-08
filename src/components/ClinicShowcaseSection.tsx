"use client";

import React from "react";
import {
  ExternalLink,
  Calendar,
  ShieldCheck,
  Zap,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Stethoscope,
  Clock,
} from "lucide-react";

export default function ClinicShowcaseSection() {
  const sampleClinicUrl = "https://sample-clinic.helpexai.com";
  const sampleAdminUrl = "https://sample-clinic.helpexai.com/admin";

  return (
    <section
      id="clinic-demo"
      className="py-16 sm:py-24 bg-[#F8FAFC] dark:bg-brand-dark border-b border-slate-200/80 dark:border-brand-border relative overflow-hidden transition-colors"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[360px] bg-primary-500/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/25 text-primary-500 dark:text-primary-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-primary-500 dark:text-primary-400" />
            <span>Interactive Live Prototype</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 dark:text-white tracking-[-0.025em] leading-tight">
            See the patient experience{" "}
            <span className="text-primary-500 dark:text-primary-400">
              before you invest
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Test our live model for Al-Shifa Dental &amp; Medical Complex. Experience instant doctor filtering, transparent procedure pricing, and formatted WhatsApp reception triage.
          </p>
        </div>

        {/* 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Scope Card (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white dark:bg-brand-surface border border-slate-200/90 dark:border-brand-border rounded-3xl p-6 sm:p-8 hover:border-primary-500/30 transition-all shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary-500 dark:text-primary-400">
                    Live Healthcare Showcase
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white mt-1">
                    Al-Shifa Executive Medical Suite
                  </h3>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary-500/10 text-primary-500 dark:text-primary-400 border border-primary-500/25">
                  <span className="w-2 h-2 rounded-full bg-primary-500 animate-ping" />
                  <span>Live &amp; Synced to KV</span>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed mb-6">
                Modeled after Islamabad&apos;s leading private dental and aesthetic practices. Solves the #1 reception problem: fielding dozens of repetitive calls daily just to state consultation fees and doctor timings.
              </p>

              {/* 4 Feature Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-brand-elevated border border-slate-200/80 dark:border-brand-border">
                  <div className="p-2 rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Pre-Triage WhatsApp Form</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Captures name, age, symptoms, and slot before dispatch.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-brand-elevated border border-slate-200/80 dark:border-brand-border">
                  <div className="p-2 rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Live On/Off Duty Toggles</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Reception toggles doctor availability in 2 seconds.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-brand-elevated border border-slate-200/80 dark:border-brand-border">
                  <div className="p-2 rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Transparent Procedure Fees</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Displays treatment estimates (implants, root canals, facials).</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-brand-elevated border border-slate-200/80 dark:border-brand-border">
                  <div className="p-2 rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 shrink-0">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Reception Desk Standee</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Includes high-res printable 4x6 acrylic counter QR card.</p>
                  </div>
                </div>
              </div>

              {/* Checklist */}
              <div className="border-t border-slate-200/80 dark:border-brand-border pt-5 mb-7">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-3">
                  Included in Live Demonstration:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary-500 dark:text-primary-400 shrink-0" />
                    <span>Specialist filters (Dental, Derm, Medicine)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary-500 dark:text-primary-400 shrink-0" />
                    <span>Emergency triage notice banner</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary-500 dark:text-primary-400 shrink-0" />
                    <span>HMAC-authenticated staff reception portal</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary-500 dark:text-primary-400 shrink-0" />
                    <span>Cloudflare Edge KV persistent state</span>
                  </div>
                </div>
              </div>

              {/* Dual Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3.5">
                <a
                  href={sampleClinicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-glow flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-primary-500 hover:bg-primary-600 !text-white font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-primary-500/25 transition-all"
                >
                  <span>Launch Live Patient Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href={sampleAdminUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-slate-50 dark:bg-brand-elevated hover:bg-white dark:hover:bg-brand-surface text-slate-800 dark:text-slate-200 font-bold text-xs sm:text-sm border border-slate-200 dark:border-brand-border hover:border-primary-500/40 transition-all shadow-sm"
                >
                  <span>Test Staff Reception Portal</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Mobile Mockup Preview (5 Cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[320px] rounded-[44px] p-3.5 bg-gradient-to-b from-zinc-800 via-zinc-900 to-black border-4 border-zinc-700/70 shadow-2xl shadow-primary-950/35">
              {/* Speaker Notch */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 w-24 h-4 bg-zinc-950 rounded-full z-20 flex items-center justify-center">
                <div className="w-10 h-1 bg-zinc-800 rounded-full" />
              </div>

              {/* Screen Frame */}
              <div className="relative rounded-[34px] overflow-hidden border border-zinc-800 bg-[#101217] text-white">
                {/* Emergency Top Banner */}
                <div className="pt-8 pb-1.5 px-3 bg-[#171922] border-b border-zinc-800 text-[9px] font-bold text-blue-300 text-center truncate">
                  ⚡ Dental Trauma Care open until 11 PM
                </div>

                {/* Header */}
                <div className="p-3 bg-[#171922] border-b border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-primary-500/20 text-blue-300 border border-primary-500/30">
                      <Stethoscope className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-white">AL-SHIFA COMPLEX</p>
                      <p className="text-[8px] text-zinc-400">F-10 Markaz Islamabad</p>
                    </div>
                  </div>
                  <span className="px-1.5 py-0.5 rounded text-[8px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                    OPD OPEN
                  </span>
                </div>

                {/* Specialties Pill Bar */}
                <div className="flex gap-1.5 px-3 py-2 bg-zinc-900/80 border-b border-zinc-800 text-[9px]">
                  <span className="px-2.5 py-0.5 rounded-full bg-primary-500 !text-white font-bold">All</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-300">Dental</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-300">Dermatology</span>
                </div>

                {/* Doctor Cards */}
                <div className="p-3 space-y-2.5">
                  <div className="p-2.5 rounded-2xl bg-[#181B24] border border-zinc-800">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-primary-500/20 border border-primary-500/30 text-lg flex items-center justify-center shrink-0">
                        👨‍⚕️
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[8px] font-bold uppercase text-blue-300">Cosmetic Dental</span>
                        <p className="text-[10px] font-bold text-white truncate">Dr. Ahmed Bilal</p>
                        <p className="text-[8px] text-zinc-400">BDS, C-Implant (UK)</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-bold text-white">Rs. 2,500</span>
                      </div>
                    </div>
                    <div className="mt-2 pt-2 border-t border-zinc-800 flex items-center justify-between">
                      <span className="text-[8px] text-zinc-400">4 PM - 9 PM</span>
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-primary-500 !text-white">
                        Book Slot
                      </span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-2xl bg-[#181B24] border border-zinc-800">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-primary-500/20 border border-primary-500/30 text-lg flex items-center justify-center shrink-0">
                        👩‍⚕️
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[8px] font-bold uppercase text-blue-300">Dermatology</span>
                        <p className="text-[10px] font-bold text-white truncate">Dr. Sara Tariq</p>
                        <p className="text-[8px] text-zinc-400">MBBS, FCPS</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-bold text-white">Rs. 3,000</span>
                      </div>
                    </div>
                    <div className="mt-2 pt-2 border-t border-zinc-800 flex items-center justify-between">
                      <span className="text-[8px] text-zinc-400">2 PM - 7 PM</span>
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-primary-500 !text-white">
                        Book Slot
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Mockup Action */}
                <div className="p-3 bg-[#171922] border-t border-zinc-800 text-center">
                  <a
                    href={sampleClinicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-2.5 px-3 rounded-xl bg-primary-500 hover:bg-primary-600 !text-white font-bold text-[11px] shadow-md transition-all"
                  >
                    Open Live Clinic Website ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
