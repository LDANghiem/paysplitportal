"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  DollarSign,
  FileSearch,
  Gift,
  Globe,
  Layers,
  Link2,
  Lock,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UploadCloud,
  UserPlus,
  X,
  Zap,
} from "lucide-react";

const getUrlParam = (key: string): string | null => {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get(key);
};

export default function PaySplitPortalPage() {
  // Dynamic ABM Pre-Fill State (initialized directly from URL query params)
  const [prospectName, setProspectName] = useState<string>(
    () => getUrlParam("partner") || ""
  );
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Interactive Partner Residual Calculator State
  const [merchantCount, setMerchantCount] = useState<number>(() => {
    const val = Number(getUrlParam("merchants"));
    return val && !isNaN(val) ? Math.min(2500, Math.max(25, val)) : 250;
  });
  const [avgMonthlyVolume, setAvgMonthlyVolume] = useState<number>(() => {
    const val = Number(getUrlParam("vol"));
    return val && !isNaN(val) ? Math.min(150000, Math.max(10000, val)) : 45000;
  });
  const [revShareBps, setRevShareBps] = useState<number>(() => {
    const val = Number(getUrlParam("bps"));
    return val && !isNaN(val) ? Math.min(75, Math.max(15, val)) : 40;
  });

  // Simulated AI Statement Scanner State
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanComplete, setScanComplete] = useState<boolean>(true);
  const [partnerSlug, setPartnerSlug] = useState<string>(() => {
    const pName = getUrlParam("partner");
    return pName
      ? pName
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "")
      : "apex-dental-crm";
  });

  // Automated Partner-Recruits-Partner Referral Engine State
  const [referrerCode, setReferrerCode] = useState<string>("socal-pos-group");
  const [referredPartnersCount, setReferredPartnersCount] = useState<number>(4);
  const [overrideBps, setOverrideBps] = useState<number>(10);
  const [copiedRefLink, setCopiedRefLink] = useState<boolean>(false);

  // Partner Sandbox / Onboarding Application Drawer State
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [appCompany, setAppCompany] = useState<string>(
    () => getUrlParam("partner") || ""
  );
  const [appVertical, setAppVertical] = useState<string>("Vertical SaaS / ISV");
  const [appEmail, setAppEmail] = useState<string>("");
  const [appVolume, setAppVolume] = useState<string>("$5M – $25M / mo");
  const [appSubmitted, setAppSubmitted] = useState<boolean>(false);
  // Core Residual Calculations
  const totalMonthlyVolume = merchantCount * avgMonthlyVolume;
  const monthlyResidual = totalMonthlyVolume * (revShareBps / 10000);
  const annualResidual = monthlyResidual * 12;
  const addedEnterpriseValuation = annualResidual * 7;

  // Sub-Partner Referral Override Calculations (assuming avg $8M/mo per referred partner)
  const referredPortfolioVolume = referredPartnersCount * 8000000;
  const monthlyOverrideIncome = referredPortfolioVolume * (overrideBps / 10000);

  const handleSimulateScan = () => {
    setIsScanning(true);
    setScanComplete(false);
    setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
    }, 900);
  };

  const handleCopyAbmLink = () => {
    const baseUrl =
      typeof window !== "undefined"
        ? window.location.origin
        : "https://paysplitportal.com";
    const targetName = prospectName || "Apex Dental CRM";
    const shareUrl = `${baseUrl}/?partner=${encodeURIComponent(
      targetName
    )}&merchants=${merchantCount}&vol=${avgMonthlyVolume}&bps=${revShareBps}#calculator`;

    navigator.clipboard.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleCopyReferralLink = () => {
    const baseUrl =
      typeof window !== "undefined"
        ? window.location.origin
        : "https://paysplitportal.com";
    const refUrl = `${baseUrl}/?ref=${encodeURIComponent(
      referrerCode || "partner-vip"
    )}`;
    navigator.clipboard.writeText(refUrl);
    setCopiedRefLink(true);
    setTimeout(() => setCopiedRefLink(false), 2500);
  };

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Dynamic ABM Personalized Banner (Shows when opened via custom prospect URL) */}
      {prospectName && (
        <div className="border-b border-emerald-500/30 bg-gradient-to-r from-emerald-950 via-slate-900 to-cyan-950 px-6 py-2.5 text-center text-xs font-medium text-emerald-200">
          <span className="inline-flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
            Custom Embedded Payment & Residual Briefing Prepared Exclusively for{" "}
            <strong className="font-bold text-white underline decoration-emerald-400">
              {prospectName}
            </strong>
          </span>
        </div>
      )}

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-500 text-slate-950 shadow-lg shadow-emerald-500/20">
              <Layers className="h-5 w-5 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white">
                PaySplit<span className="text-emerald-400">Portal</span>
              </span>
              <span className="ml-2 hidden rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300 sm:inline-block">
                ISV & Channel Infrastructure
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-400 lg:flex">
            <a href="#calculator" className="transition hover:text-white">
              Residual Modeler
            </a>
            <a href="#ai-auditor" className="transition hover:text-white">
              AI Statement Engine
            </a>
            <a href="#portal-preview" className="transition hover:text-white">
              Partner Telemetry
            </a>
            <a href="#referral-engine" className="transition hover:text-white">
              Affiliate & Override Engine
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setAppSubmitted(false);
                setIsDrawerOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
            >
              Launch Partner Sandbox
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/70 pt-14 pb-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-slate-950 to-slate-950" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/90 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              Automated Partner Recruitment, AI Statement Auditing & Residual
              Telemetry
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Embedded Payments &{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                AI Statement Onboarding
              </span>{" "}
              for Channel Multipliers
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-400">
              Turn vertical SaaS platforms (ISVs), POS resellers, and ERP
              consultants into compounding residual channels. Automate partner
              recruitment with custom valuation links, 60-second AI statement
              audits, and multi-tier referral overrides.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#calculator"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
              >
                Model Partner Residuals
                <TrendingUp className="h-4 w-4" />
              </a>
              <button
                onClick={() => {
                  setAppSubmitted(false);
                  setIsDrawerOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
              >
                Instant Partner KYB Sandbox
                <UserPlus className="h-4 w-4 text-cyan-400" />
              </button>
            </div>
          </div>

          {/* 3-Pillar Value Strip */}
          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                <Globe className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">
                ABM Pre-Filled Partner Links
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Send targeted ISV founders and POS dealers a dynamic URL
                pre-loaded with their exact user volume, recurring revenue, and
                7x SaaS valuation lift.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400">
                <Cpu className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">
                Instant AI Statement Auditing
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Sub-merchants drop in a competitor PDF and receive an
                Interchange-Plus savings proposal in under 60 seconds—eliminating
                the 48-hour underwriting bottleneck.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
                <BarChart3 className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">
                Automated Sub-Partner Overrides
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Turn existing partners into an automated recruiting force with
                tracked referral links, real-time basis-point telemetry, and
                churn alerts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Interactive Residual & Enterprise Valuation Calculator + ABM Link Generator */}
      <section id="calculator" className="border-b border-slate-800/70 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                1. Channel Multiplier Economics & ABM Outreach
              </span>
              <h2 className="mt-2 text-3xl font-bold text-white">
                ISV & Partner Residual Modeler
              </h2>
              <p className="mt-3 text-slate-400">
                Model a prospect&apos;s portfolio live on a discovery call, or
                generate a custom pre-filled URL to embed inside outbound
                recruiting emails.
              </p>
            </div>

            {/* Live ABM Custom Link Generator Bar */}
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 p-2.5">
              <input
                type="text"
                placeholder="Target Partner Name..."
                value={prospectName}
                onChange={(e) => setProspectName(e.target.value)}
                className="w-44 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
              />
              <button
                onClick={handleCopyAbmLink}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-emerald-300 transition hover:bg-slate-700"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied Custom ABM URL!
                  </>
                ) : (
                  <>
                    <Link2 className="h-3.5 w-3.5" />
                    Copy Pre-Filled Prospect Link
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Controls */}
            <div className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/80 p-8 lg:col-span-7">
              <div>
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-slate-300">
                    Active Sub-Merchants / Software Users
                  </span>
                  <span className="font-mono text-base font-bold text-emerald-400">
                    {merchantCount.toLocaleString()} accounts
                  </span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={2500}
                  step={25}
                  value={merchantCount}
                  onChange={(e) => setMerchantCount(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-emerald-400"
                />
                <div className="mt-1 flex justify-between text-xs text-slate-500">
                  <span>25 (Boutique Consultant)</span>
                  <span>1,000 (Mid-Market ISV)</span>
                  <span>2,500 (Enterprise SaaS)</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-slate-300">
                    Average Monthly Card Volume per Merchant
                  </span>
                  <span className="font-mono text-base font-bold text-cyan-400">
                    ${avgMonthlyVolume.toLocaleString()} / mo
                  </span>
                </div>
                <input
                  type="range"
                  min={10000}
                  max={150000}
                  step={5000}
                  value={avgMonthlyVolume}
                  onChange={(e) => setAvgMonthlyVolume(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-cyan-400"
                />
                <div className="mt-1 flex justify-between text-xs text-slate-500">
                  <span>$10k (Main St Retail)</span>
                  <span>$50k (Dental / HVAC)</span>
                  <span>$150k (B2B Wholesale)</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-slate-300">
                    Partner Revenue Share Split (Basis Points)
                  </span>
                  <span className="font-mono text-base font-bold text-indigo-400">
                    {revShareBps} bps ({(revShareBps / 100).toFixed(2)}%)
                  </span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={75}
                  step={5}
                  value={revShareBps}
                  onChange={(e) => setRevShareBps(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-indigo-400"
                />
                <div className="mt-1 flex justify-between text-xs text-slate-500">
                  <span>15 bps (Referral Agent)</span>
                  <span>40 bps (Co-Branded ISV)</span>
                  <span>75 bps (Full PayFac Partner)</span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-xs text-slate-400">
                <strong className="text-slate-200">
                  Total Portfolio Volume:
                </strong>{" "}
                <span className="font-mono text-emerald-300">
                  ${(totalMonthlyVolume / 1000000).toFixed(2)}M / month
                </span>{" "}
                (${((totalMonthlyVolume * 12) / 1000000).toFixed(1)}M annualized
                gross payment volume)
              </div>
            </div>

            {/* Output Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-slate-900 to-slate-950 p-8 shadow-xl shadow-emerald-950/20 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                  <DollarSign className="h-3.5 w-3.5" />
                  {prospectName
                    ? `Projected Upside for ${prospectName}`
                    : "Projected Partner Upside"}
                </span>

                <div className="mt-6">
                  <p className="text-sm text-slate-400">
                    Monthly Recurring Residual Income
                  </p>
                  <p className="mt-1 font-mono text-4xl font-extrabold text-white">
                    ${Math.round(monthlyResidual).toLocaleString()}
                    <span className="text-base font-normal text-slate-400">
                      /mo
                    </span>
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-800 pt-6">
                  <div>
                    <p className="text-xs text-slate-400">
                      Annual High-Margin ARR
                    </p>
                    <p className="mt-1 font-mono text-xl font-bold text-emerald-400">
                      ${Math.round(annualResidual).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">
                      Added SaaS Valuation (7x)
                    </p>
                    <p className="mt-1 font-mono text-xl font-bold text-cyan-400">
                      +${(addedEnterpriseValuation / 1000000).toFixed(2)}M
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/90 p-4">
                <p className="text-xs leading-relaxed text-slate-300">
                  <span className="font-semibold text-emerald-400">
                    The Pitch to Founders:
                  </span>{" "}
                  &ldquo;You already own the customer relationship. Switching
                  default checkout routing adds{" "}
                  <span className="font-semibold text-white">
                    ${Math.round(annualResidual).toLocaleString()}/yr
                  </span>{" "}
                  in pure software margin without acquiring a single new
                  user.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: AI Statement Scanner & Co-Branded Onboarding Preview */}
      <section id="ai-auditor" className="border-b border-slate-800/70 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                2. Zero-Friction Merchant Conversion
              </span>
              <h2 className="mt-2 text-3xl font-bold text-white">
                AI Statement-to-Close Engine
              </h2>
              <p className="mt-2 max-w-2xl text-slate-400">
                Every signed partner gets a dedicated onboarding URL that parses
                competitor merchant statements via LLM Vision, strips sensitive
                PII, and generates an instant Interchange-Plus savings proposal.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs">
              <span className="text-slate-500">Partner URL:</span>
              <input
                type="text"
                value={partnerSlug}
                onChange={(e) =>
                  setPartnerSlug(
                    e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "")
                  )
                }
                className="w-36 bg-transparent font-mono font-semibold text-emerald-400 focus:outline-none"
              />
              <span className="text-slate-500">.paysplitportal.com</span>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Simulated Upload Dropzone */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Co-Branded Intake Widget
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-emerald-400">
                    <Lock className="h-3 w-3" /> Auto-PII Redaction
                  </span>
                </div>

                <div className="mt-6 rounded-xl border-2 border-dashed border-slate-700 bg-slate-950/60 p-8 text-center">
                  <UploadCloud className="mx-auto h-10 w-10 text-cyan-400" />
                  <p className="mt-3 text-sm font-semibold text-white">
                    Drop Merchant Processing Statement (PDF / PNG)
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Sample loaded:{" "}
                    <span className="font-mono text-slate-300">
                      Pacific_Dental_Group_Oct2026.pdf
                    </span>
                  </p>
                  <button
                    onClick={handleSimulateScan}
                    disabled={isScanning}
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-60"
                  >
                    {isScanning ? (
                      <>
                        <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                        Parsing Interchange & Junk Fees...
                      </>
                    ) : (
                      <>
                        <Zap className="h-3.5 w-3.5" />
                        Run Instant AI Statement Audit
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-6 space-y-2 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>
                    Strips EIN, account numbers & routing details automatically
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>
                    Separates true Visa/MC interchange from processor markups
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>
                    Triggers instant DocuSign & underwriting packet via Resend
                  </span>
                </div>
              </div>
            </div>

            {/* Audit Output Comparison */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-base font-bold text-white">
                    AI Fee Extraction & Savings Brief
                  </h3>
                  <p className="text-xs text-slate-400">
                    Merchant: Pacific Dental Group • Monthly Volume: $82,400 •
                    Avg Ticket: $412
                  </p>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-xs font-bold text-emerald-300">
                  {scanComplete ? "Audit Complete (1.1s)" : "Scanning..."}
                </span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-rose-500/20 bg-rose-950/20 p-4">
                  <p className="text-xs text-rose-300">
                    Current Effective Rate
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold text-rose-400">
                    3.18%
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    $2,620/mo total fees
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/20 p-4">
                  <p className="text-xs text-emerald-300">
                    Proposed Interchange+
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold text-emerald-400">
                    2.24%
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    $1,845/mo total fees
                  </p>
                </div>

                <div className="rounded-xl border border-cyan-500/20 bg-cyan-950/20 p-4">
                  <p className="text-xs text-cyan-300">
                    Annual Merchant Savings
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold text-cyan-400">
                    $9,300
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    +$330/mo partner residual
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Flagged Junk Fees & Tiered Markups Eliminated
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between rounded-lg bg-slate-950/80 px-4 py-2.5">
                    <span className="text-slate-300">
                      Non-Qualified Tiered Surcharge (1.15% hidden spread)
                    </span>
                    <span className="font-mono font-semibold text-rose-400">
                      -$485.00 / mo
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-slate-950/80 px-4 py-2.5">
                    <span className="text-slate-300">
                      PCI Non-Compliance & Regulatory Recovery Fee
                    </span>
                    <span className="font-mono font-semibold text-rose-400">
                      -$149.00 / mo
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-slate-950/80 px-4 py-2.5">
                    <span className="text-slate-300">
                      Inflated Batch Settlement & Gateway Markup
                    </span>
                    <span className="font-mono font-semibold text-rose-400">
                      -$141.00 / mo
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Live Partner Telemetry Dashboard Preview */}
      <section id="portal-preview" className="border-b border-slate-800/70 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
                3. Partner Retention & Churn Prevention
              </span>
              <h2 className="mt-2 text-3xl font-bold text-white">
                Sub-Merchant Portfolio Telemetry
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              Sample Illustrative Book • Powered by Supabase Realtime & Webhook
              Alerts
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase text-slate-400">
                  <tr>
                    <th className="px-6 py-4">Channel Partner / ISV</th>
                    <th className="px-6 py-4">Vertical</th>
                    <th className="px-6 py-4">Active Merchants</th>
                    <th className="px-6 py-4">30-Day Volume</th>
                    <th className="px-6 py-4">Partner Residual</th>
                    <th className="px-6 py-4">Portfolio Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-slate-300">
                  <tr className="hover:bg-slate-800/30">
                    <td className="px-6 py-4 font-semibold text-white">
                      Apex Dental Practice SaaS
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-400">
                      Healthcare CRM
                    </td>
                    <td className="px-6 py-4 font-mono">412</td>
                    <td className="px-6 py-4 font-mono">$21,450,000</td>
                    <td className="px-6 py-4 font-mono font-bold text-emerald-400">
                      $85,800 / mo
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Scaling (+14%)
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-800/30">
                    <td className="px-6 py-4 font-semibold text-white">
                      SoCal Hospitality POS Group
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-400">
                      POS Reseller
                    </td>
                    <td className="px-6 py-4 font-mono">185</td>
                    <td className="px-6 py-4 font-mono">$9,820,000</td>
                    <td className="px-6 py-4 font-mono font-bold text-emerald-400">
                      $39,280 / mo
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Healthy
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-800/30">
                    <td className="px-6 py-4 font-semibold text-white">
                      Vanguard NetSuite Integrators
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-400">
                      B2B ERP Consulting
                    </td>
                    <td className="px-6 py-4 font-mono">64</td>
                    <td className="px-6 py-4 font-mono">$11,200,000</td>
                    <td className="px-6 py-4 font-mono font-bold text-emerald-400">
                      $44,800 / mo
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                        2 Accounts Volume Drop
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Automated Partner-Recruits-Partner Referral & Override Engine */}
      <section id="referral-engine" className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              4. Viral Channel Recruitment Automation
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Partner-Recruits-Partner Override Engine
            </h2>
            <p className="mt-2 text-slate-400">
              Turn signed POS dealers, ERP consultants, and ISVs into an
              automated recruiting network. Every partner receives a tracked
              affiliate link with automated basis-point overrides on sub-partners
              they refer.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-8 lg:col-span-7">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Active Partner Affiliate Handle
                  </label>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-xs text-slate-500">
                      paysplitportal.com/?ref=
                    </span>
                    <input
                      type="text"
                      value={referrerCode}
                      onChange={(e) =>
                        setReferrerCode(
                          e.target.value
                            .toLowerCase()
                            .replace(/[^a-z0-9-]/g, "")
                        )
                      }
                      className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 font-mono text-xs text-emerald-400 focus:border-emerald-400 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  onClick={handleCopyReferralLink}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
                >
                  {copiedRefLink ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      Referral Link Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Partner Invite Link
                    </>
                  )}
                </button>
              </div>

              <div className="border-t border-slate-800 pt-6">
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-slate-300">
                    Referred ISV / POS Sub-Partners Recruited
                  </span>
                  <span className="font-mono text-base font-bold text-emerald-400">
                    {referredPartnersCount} channel partners
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={20}
                  step={1}
                  value={referredPartnersCount}
                  onChange={(e) =>
                    setReferredPartnersCount(Number(e.target.value))
                  }
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-emerald-400"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-slate-300">
                    Master Referral Override Split
                  </span>
                  <span className="font-mono text-base font-bold text-cyan-400">
                    {overrideBps} bps ({(overrideBps / 100).toFixed(2)}%)
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={20}
                  step={5}
                  value={overrideBps}
                  onChange={(e) => setOverrideBps(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-cyan-400"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-indigo-500/30 bg-gradient-to-b from-slate-900 to-slate-950 p-8 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-indigo-500/15 px-2.5 py-1 text-xs font-semibold text-indigo-300">
                  <Gift className="h-3.5 w-3.5" />
                  Passive Sub-Partner Override
                </span>
                <p className="mt-5 text-sm text-slate-400">
                  Monthly Automated Override Residual
                </p>
                <p className="mt-1 font-mono text-4xl font-extrabold text-white">
                  ${Math.round(monthlyOverrideIncome).toLocaleString()}
                  <span className="text-base font-normal text-slate-400">
                    /mo
                  </span>
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  Based on {referredPartnersCount} referred partners averaging
                  $8M/mo in sub-merchant volume ($
                  {(referredPortfolioVolume / 1000000).toFixed(0)}M total
                  network volume).
                </p>
              </div>

              <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/90 p-4 text-xs text-slate-300">
                <strong className="text-indigo-300">Why It Scales:</strong>{" "}
                Webhook payouts trigger automatically upon first batch
                settlement—turning top POS dealers and ERP firms into automated
                recruiters for ExpiTrans.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-10 text-center text-xs text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <div className="flex items-center gap-2 font-semibold text-slate-300">
            <Building2 className="h-4 w-4 text-emerald-400" />
            PaySplitPortal.com — Embedded Fintech Partner Engine
          </div>
          <p>
            Architected for ISV Monetization, AI Statement Auditing & Channel
            Residual Growth
          </p>
        </div>
      </footer>

      {/* Interactive Partner Sandbox & Instant KYB Intake Modal */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
            <button
              onClick={() => setIsDrawerOpen(false)}
              className="absolute top-5 right-5 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {!appSubmitted ? (
              <>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <Zap className="h-3.5 w-3.5" />
                  60-Second White-Label Sandbox Provisioning
                </div>
                <h3 className="mt-3 text-2xl font-bold text-white">
                  Launch Your Partner Portal
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Generate a co-branded merchant onboarding link, API sandbox
                  keys, and residual agreement preview immediately.
                </p>

                <form
                  onSubmit={handleApplicationSubmit}
                  className="mt-6 space-y-4"
                >
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Company / Platform Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Pacific Dental CRM"
                      value={appCompany}
                      onChange={(e) => setAppCompany(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Partner Type
                      </label>
                      <select
                        value={appVertical}
                        onChange={(e) => setAppVertical(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none"
                      >
                        <option>Vertical SaaS / ISV</option>
                        <option>POS Reseller / Dealer</option>
                        <option>ERP / NetSuite Consultant</option>
                        <option>ISO / Referral Agent</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Est. Portfolio Volume
                      </label>
                      <select
                        value={appVolume}
                        onChange={(e) => setAppVolume(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none"
                      >
                        <option>$1M – $5M / mo</option>
                        <option>$5M – $25M / mo</option>
                        <option>$25M – $100M+ / mo</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Work Email (For API Keys & Residual Brief)
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="founder@company.com"
                      value={appEmail}
                      onChange={(e) => setAppEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
                  >
                    <Send className="h-4 w-4" />
                    Provision Sandbox & Generate Portal URL
                  </button>
                </form>
              </>
            ) : (
              <div className="py-4 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-white">
                  Partner Sandbox Provisioned!
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Co-branded onboarding environment and test API credentials
                  are ready for{" "}
                  <strong className="text-white">
                    {appCompany || "your organization"}
                  </strong>
                  .
                </p>

                <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950 p-4 text-left text-xs">
                  <p className="text-slate-500">Live Co-Branded Intake URL:</p>
                  <p className="mt-1 font-mono font-bold text-emerald-400">
                    https://
                    {(appCompany || "partner")
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")}
                    .paysplitportal.com
                  </p>
                  <p className="mt-3 text-slate-500">Sandbox Webhook Secret:</p>
                  <p className="mt-1 font-mono text-cyan-300">
                    whsec_live_expitrans_98a7f6d5c4b3
                  </p>
                </div>

                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="mt-6 w-full rounded-xl bg-slate-800 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  Return to Live Portal
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}