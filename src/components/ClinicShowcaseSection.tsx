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
      className="py-20 sm:py-24 bg-[#FAF8F5] dark:bg-[#0C0A09] border-y border-[#E7E5E4] dark:border-[#292524] relative overflow-hidden transition-colors"
    >
      {/* Background Ambient Warm Ochre Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[360px] bg-amber-500/10 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute -top-20 right-12 w-64 h-64 bg-orange-500/5 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FEF3C7] dark:bg-[rgba(245,158,11,0.1)] border border-[#D97706]/30 text-[#C2410C] dark:text-[#F59E0B] text-xs font-bold uppercase tracking-wider mb-4 shadow-sm shadow-amber-500/10">
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-[#D97706] dark:text-[#F59E0B]" />
            <span>Interactive Live Prototype</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1C1917] dark:text-[#F5F5F4] tracking-tight leading-tight">
            See the Patient Experience{" "}
            <span className="bg-gradient-to-r from-[#D97706] via-[#EA580C] to-[#C2410C] dark:from-[#F59E0B] dark:via-[#EA580C] dark:to-[#D97706] bg-clip-text text-transparent">
              Before You Invest
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
            Test our live model for Al-Shifa Dental &amp; Medical Complex. Experience instant doctor filtering, transparent procedure pricing, and formatted WhatsApp reception triage.
          </p>
        </div>

        {/* 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Scope Card (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#FFFFFF] dark:bg-[#1C1917] border border-[#E7E5E4] dark:border-[#292524] rounded-3xl p-6 sm:p-8 hover:border-[#D97706]/40 dark:hover:border-[#D97706]/40 transition-all shadow-xl shadow-stone-900/5 dark:shadow-black/40">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#78716C] dark:text-[#A8A29E]">
                    Live Healthcare Showcase
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#1C1917] dark:text-[#F5F5F4] mt-1">
                    Al-Shifa Executive Medical Suite
                  </h3>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-[#059669] dark:text-[#10B981] border border-emerald-500/30">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
                  <span>Live &amp; Synced to KV</span>
                </div>
              </div>

              <p className="text-[#57534E] dark:text-[#A8A29E] text-sm leading-relaxed mb-6">
                Modeled after Islamabad&apos;s leading private dental and aesthetic practices. Solves the #1 reception problem: fielding dozens of repetitive calls daily just to state consultation fees and doctor timings.
              </p>

              {/* 4 Feature Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F5F5F4] dark:bg-[#292524] border border-[#E7E5E4] dark:border-[#44403C]">
                  <div className="p-2 rounded-xl bg-[#FEF3C7] dark:bg-[rgba(245,158,11,0.1)] text-[#D97706] dark:text-[#F59E0B] shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]">Pre-Triage WhatsApp Form</h4>
                    <p className="text-xs text-[#78716C] dark:text-[#A8A29E] mt-0.5">Captures name, age, symptoms, and slot before dispatch.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F5F5F4] dark:bg-[#292524] border border-[#E7E5E4] dark:border-[#44403C]">
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-[#059669] dark:text-[#10B981] shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]">Live On/Off Duty Toggles</h4>
                    <p className="text-xs text-[#78716C] dark:text-[#A8A29E] mt-0.5">Reception toggles doctor availability in 2 seconds.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F5F5F4] dark:bg-[#292524] border border-[#E7E5E4] dark:border-[#44403C]">
                  <div className="p-2 rounded-xl bg-orange-500/10 text-[#C2410C] dark:text-[#EA580C] shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]">Transparent Procedure Fees</h4>
                    <p className="text-xs text-[#78716C] dark:text-[#A8A29E] mt-0.5">Displays treatment estimates (implants, root canals, facials).</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F5F5F4] dark:bg-[#292524] border border-[#E7E5E4] dark:border-[#44403C]">
                  <div className="p-2 rounded-xl bg-[#FEF3C7] dark:bg-[rgba(245,158,11,0.1)] text-[#D97706] dark:text-[#F59E0B] shrink-0">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]">Reception Desk Standee</h4>
                    <p className="text-xs text-[#78716C] dark:text-[#A8A29E] mt-0.5">Includes high-res printable 4x6 acrylic counter QR card.</p>
                  </div>
                </div>
              </div>

              {/* Checklist */}
              <div className="border-t border-[#E7E5E4] dark:border-[#292524] pt-5 mb-7">
                <p className="text-xs font-medium uppercase tracking-wider text-[#78716C] dark:text-[#A8A29E] mb-3">
                  Included in Live Demonstration:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#57534E] dark:text-[#A8A29E]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>Specialist filters (Dental, Derm, Medicine)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B] shrink-0" />
                    <span>Emergency triage notice banner</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span>HMAC-authenticated staff reception portal</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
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
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] hover:from-[#EA580C] hover:to-[#F59E0B] text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-lg shadow-amber-600/20 transition-all hover:-translate-y-0.5"
                >
                  <span>Launch Live Patient Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href={sampleAdminUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#F5F5F4] dark:bg-[#292524] hover:bg-[#FFFFFF] dark:hover:bg-[#1C1917] text-[#1C1917] dark:text-[#F5F5F4] font-bold text-xs sm:text-sm border border-[#E7E5E4] dark:border-[#44403C] hover:border-[#D97706]/50 transition-all hover:-translate-y-0.5 shadow-sm"
                >
                  <span>Test Staff Reception Portal</span>
                  <ArrowRight className="w-4 h-4 text-[#78716C] dark:text-[#A8A29E]" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Mobile Mockup Preview (5 Cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[320px] rounded-[44px] p-3.5 bg-gradient-to-b from-stone-800 via-stone-900 to-black border-4 border-stone-700/80 shadow-2xl shadow-stone-950/30">
              {/* Speaker Notch */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 w-24 h-4 bg-stone-950 rounded-full z-20 flex items-center justify-center">
                <div className="w-10 h-1 bg-stone-800 rounded-full" />
              </div>

              {/* Screen Frame */}
              <div className="relative rounded-[34px] overflow-hidden border border-[#E7E5E4] dark:border-[#292524] bg-[#FAF8F5] dark:bg-[#0C0A09] text-[#1C1917] dark:text-[#F5F5F4] transition-colors">
                {/* Emergency Top Banner (Emergency Notice: #D97706) */}
                <div className="pt-8 pb-1.5 px-3 bg-[#FFFBEB] dark:bg-[#1C1917] border-b border-[#E7E5E4] dark:border-[#292524] text-[9px] font-bold text-[#D97706] dark:text-[#F59E0B] text-center truncate">
                  ⚡ Dental Trauma Care open until 11 PM
                </div>

                {/* Header */}
                <div className="p-3 bg-[#FFFFFF] dark:bg-[#1C1917] border-b border-[#E7E5E4] dark:border-[#292524] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-[#FEF3C7] dark:bg-amber-500/10 text-[#D97706] dark:text-[#F59E0B] border border-amber-200/50 dark:border-amber-800/50">
                      <Stethoscope className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-[#1C1917] dark:text-[#F5F5F4]">AL-SHIFA COMPLEX</p>
                      <p className="text-[8px] text-[#78716C] dark:text-[#A8A29E]">F-10 Markaz Islamabad</p>
                    </div>
                  </div>
                  {/* Status: Available / Online (#10B981 / #059669) */}
                  <span className="px-1.5 py-0.5 rounded text-[8px] font-bold bg-emerald-50 dark:bg-emerald-950/40 text-[#059669] dark:text-[#10B981] border border-emerald-200 dark:border-emerald-800">
                    OPD OPEN
                  </span>
                </div>

                {/* Specialties Pill Bar */}
                <div className="flex gap-1.5 px-3 py-2 bg-[#F5F5F4] dark:bg-[#1C1917] border-b border-[#E7E5E4] dark:border-[#292524] text-[9px]">
                  <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#D97706] to-[#EA580C] text-white font-extrabold shadow-sm">All</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFFFFF] dark:bg-[#292524] border border-[#E7E5E4] dark:border-[#44403C] text-[#57534E] dark:text-[#A8A29E] font-medium">Dental</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFFFFF] dark:bg-[#292524] border border-[#E7E5E4] dark:border-[#44403C] text-[#57534E] dark:text-[#A8A29E] font-medium">Dermatology</span>
                </div>

                {/* Doctor Cards */}
                <div className="p-3 space-y-2.5 bg-[#FAF8F5] dark:bg-[#0C0A09]">
                  {/* Doctor 1 */}
                  <div className="p-2.5 rounded-2xl bg-[#FFFFFF] dark:bg-[#1C1917] border border-[#E7E5E4] dark:border-[#292524] shadow-sm">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] dark:bg-amber-500/10 border border-amber-200/50 dark:border-amber-800/50 text-lg flex items-center justify-center shrink-0">
                        👨‍⚕️
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[8px] font-bold uppercase text-[#C2410C] dark:text-[#F59E0B]">Cosmetic Dental</span>
                        <p className="text-[10px] font-bold text-[#1C1917] dark:text-[#F5F5F4] truncate">Dr. Ahmed Bilal</p>
                        <p className="text-[8px] text-[#78716C] dark:text-[#A8A29E]">BDS, C-Implant (UK)</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-black text-[#1C1917] dark:text-[#F5F5F4]">Rs. 2,500</span>
                      </div>
                    </div>
                    <div className="mt-2 pt-2 border-t border-[#E7E5E4] dark:border-[#292524] flex items-center justify-between">
                      <span className="text-[8px] text-[#57534E] dark:text-[#A8A29E]">4 PM - 9 PM</span>
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-gradient-to-r from-[#D97706] to-[#EA580C] text-white shadow-sm">
                        Book Slot
                      </span>
                    </div>
                  </div>

                  {/* Doctor 2 */}
                  <div className="p-2.5 rounded-2xl bg-[#FFFFFF] dark:bg-[#1C1917] border border-[#E7E5E4] dark:border-[#292524] shadow-sm">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-500/10 border border-orange-200/50 dark:border-orange-800/50 text-lg flex items-center justify-center shrink-0">
                        👩‍⚕️
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[8px] font-bold uppercase text-[#C2410C] dark:text-[#F59E0B]">Dermatology</span>
                        <p className="text-[10px] font-bold text-[#1C1917] dark:text-[#F5F5F4] truncate">Dr. Sara Tariq</p>
                        <p className="text-[8px] text-[#78716C] dark:text-[#A8A29E]">MBBS, FCPS</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-black text-[#1C1917] dark:text-[#F5F5F4]">Rs. 3,000</span>
                      </div>
                    </div>
                    <div className="mt-2 pt-2 border-t border-[#E7E5E4] dark:border-[#292524] flex items-center justify-between">
                      <span className="text-[8px] text-[#57534E] dark:text-[#A8A29E]">2 PM - 7 PM</span>
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-gradient-to-r from-[#D97706] to-[#EA580C] text-white shadow-sm">
                        Book Slot
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Mockup Action */}
                <div className="p-3 bg-[#FFFFFF] dark:bg-[#1C1917] border-t border-[#E7E5E4] dark:border-[#292524] text-center">
                  <a
                    href={sampleClinicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-2 px-3 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] hover:from-[#EA580C] hover:to-[#F59E0B] text-white font-extrabold text-[10px] shadow-sm transition-all"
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
