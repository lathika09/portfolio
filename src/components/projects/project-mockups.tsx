"use client";

import { useState } from "react";
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  FileText,
  Heart,
  Layers,
  MapPin,
  MessageSquare,
  Search,
  Star,
  Stethoscope,
  Users,
} from "lucide-react";

import { cn } from "@/lib/utils";
import type { ProjectMockupType } from "@/types";

function BrowserFrame({
  url,
  accent,
  children,
}: {
  url: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <div className="shadow-editorial relative w-full overflow-hidden rounded-2xl border border-border bg-chrome transition-colors">
      <div className="flex items-center justify-between border-b border-border bg-card/90 px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span
            className="size-2.5 rounded-full"
            style={{ backgroundColor: accent }}
          />
        </div>
        <div className="mx-3 flex-1 truncate rounded-md border border-border/80 bg-background/80 px-3 py-1 text-center font-mono text-[10px] text-muted-foreground">
          {url}
        </div>
        <span className="font-mono text-[10px] text-muted-foreground uppercase">
          UI Preview
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

function PhoneFrame({
  accent,
  title,
  children,
  className,
}: {
  accent: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "shadow-editorial relative flex w-full max-w-[232px] flex-col overflow-hidden rounded-[1.75rem] border border-border bg-device p-3 transition-colors",
        className,
      )}
    >
      <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-border" />
      <div className="mb-3 flex items-center justify-between px-1">
        <span className="font-heading text-xs font-semibold text-foreground">
          {title}
        </span>
        <span
          className="size-2 rounded-full"
          style={{ backgroundColor: accent }}
        />
      </div>
      <div className="flex-1 space-y-2.5">{children}</div>
    </div>
  );
}

function VolunteerConnectMockup({ accent }: { accent: string }) {
  const [role, setRole] = useState<"volunteer" | "ngo">("volunteer");

  return (
    <BrowserFrame url="volunteerconnect.app/dashboard" accent={accent}>
      <div className="space-y-4">
        {/* Role toggle bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface p-3">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg border border-highlight/35 bg-highlight/10 text-highlight">
              <Users className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-heading text-xs font-semibold text-foreground">
                Role-Based Access
              </p>
              <p className="font-mono text-[10px] text-muted-foreground">
                PostgreSQL · React · Tailwind
              </p>
            </div>
          </div>

          <div className="flex rounded-lg border border-border bg-background p-0.5 font-mono text-[10px]">
            <button
              type="button"
              onClick={() => setRole("volunteer")}
              className={cn(
                "rounded-md px-2.5 py-1 uppercase transition-colors",
                role === "volunteer"
                  ? "bg-highlight font-semibold text-highlight-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Volunteer
            </button>
            <button
              type="button"
              onClick={() => setRole("ngo")}
              className={cn(
                "rounded-md px-2.5 py-1 uppercase transition-colors",
                role === "ngo"
                  ? "bg-highlight font-semibold text-highlight-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              NGO Admin
            </button>
          </div>
        </div>

        {/* Dynamic content */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-2.5 rounded-xl border border-border bg-card/70 p-3.5">
            <p className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
              {role === "volunteer" ? "Participation Log" : "Activity Manager"}
            </p>
            {(role === "volunteer"
              ? ["Community Cleanup Drive", "Education Support Session"]
              : ["Publish New Activity", "Review Participation Records"]
            ).map((label) => (
              <div
                key={label}
                className="flex items-center justify-between gap-2 rounded-lg border border-border/80 bg-background/70 px-3 py-2"
              >
                <span className="text-xs text-foreground">{label}</span>
                <CheckCircle2
                  className="size-3.5 shrink-0 text-highlight"
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-xl border border-highlight/30 bg-highlight/[0.06] p-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-wider text-highlight uppercase">
                Certificate Module
              </span>
              <Award className="size-4 text-highlight" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="font-heading text-sm font-semibold text-foreground">
                {role === "volunteer"
                  ? "Digital Certificate Ready"
                  : "Issue Verified Certificates"}
              </p>
              <p className="font-mono text-[10px] text-muted-foreground">
                Linked to verified participation records
              </p>
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function IndiaCorporatesMockup({ accent }: { accent: string }) {
  return (
    <div className="relative flex flex-col items-center gap-4 sm:flex-row sm:items-end">
      <BrowserFrame url="indiacorporates — public web UI" accent={accent}>
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-lg border border-border bg-surface px-3 py-2">
            <span className="font-heading text-xs font-semibold text-foreground">
              IndiaCorporates
            </span>
            <div className="flex gap-2 font-mono text-[10px] text-muted-foreground">
              <span>Tools</span>
              <span>Services</span>
              <span className="text-accent">Figma → UI</span>
            </div>
          </div>

          <div className="rounded-xl border border-accent/25 bg-accent/[0.08] p-4">
            <p className="font-mono text-[10px] tracking-wider text-accent uppercase">
              SharpSuite · Previous Project
            </p>
            <p className="mt-1 font-heading text-base font-semibold text-foreground">
              Home · About · Services · Tools
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {["Tools", "Services", "Pages"].map((block) => (
                <div
                  key={block}
                  className="rounded-lg border border-border bg-card/90 p-2 text-center font-mono text-[10px] text-muted-foreground"
                >
                  {block}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card/60 p-2.5">
              <Layers className="size-3.5 text-accent" aria-hidden="true" />
              <span className="font-mono text-[10px] text-foreground">
                Design Fidelity
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card/60 p-2.5">
              <CheckCircle2
                className="size-3.5 text-highlight"
                aria-hidden="true"
              />
              <span className="font-mono text-[10px] text-foreground">
                Multi-viewport
              </span>
            </div>
          </div>
        </div>
      </BrowserFrame>

      {/* Paired mobile viewport frame */}
      <PhoneFrame
        accent={accent}
        title="Mobile View"
        className="hidden shrink-0 sm:mb-[-12px] sm:-ml-16 sm:flex sm:w-[156px]"
      >
        <div className="rounded-lg border border-accent/30 bg-accent/10 p-2">
          <p className="font-mono text-[9px] text-accent uppercase">
            Responsive
          </p>
          <p className="mt-0.5 text-[10px] font-medium text-foreground">
            Tools &amp; Services
          </p>
        </div>
        <div className="space-y-1.5">
          <div className="h-2.5 w-full rounded bg-border/80" />
          <div className="h-2.5 w-3/4 rounded bg-border/60" />
          <div className="h-8 rounded-lg border border-border bg-card/80" />
        </div>
      </PhoneFrame>
    </div>
  );
}

function RestEZMockup({ accent }: { accent: string }) {
  return (
    <div className="bg-tech-grid-fine shadow-editorial flex items-center justify-center gap-4 rounded-2xl border border-border bg-chrome p-6 transition-colors sm:gap-6 sm:p-8">
      <PhoneFrame accent={accent} title="RestEZ Map">
        <div className="bg-tech-grid-fine relative h-32 overflow-hidden rounded-xl border border-primary/30 bg-surface p-2">
          <div className="absolute top-5 left-6 flex items-center gap-1 rounded-full border border-highlight/50 bg-background px-2 py-0.5 font-mono text-[9px] text-highlight">
            <MapPin className="size-2.5" aria-hidden="true" />
            <span>Near You</span>
          </div>
          <div className="absolute right-5 bottom-6 size-3 rounded-full bg-primary shadow-[0_0_16px_#7C3AED]" />
          <div className="absolute bottom-3 left-4 size-2.5 rounded-full bg-accent" />
        </div>
        <div className="rounded-lg border border-border bg-card/90 p-2.5">
          <p className="font-heading text-[11px] font-semibold text-foreground">
            Live Geolocation
          </p>
          <p className="font-mono text-[9px] text-muted-foreground">
            Flutter · Dart · Firebase
          </p>
        </div>
      </PhoneFrame>

      <PhoneFrame
        accent="#3FFFA3"
        title="Reviews"
        className="hidden sm:flex sm:translate-y-4"
      >
        <div className="space-y-2 rounded-xl border border-border bg-card/90 p-2.5">
          <div className="flex items-center gap-1 text-highlight">
            {[1, 2, 3, 4].map((s) => (
              <Star
                key={s}
                className="size-3 fill-current"
                aria-hidden="true"
              />
            ))}
            <Star className="size-3 text-border" aria-hidden="true" />
          </div>
          <p className="text-[10px] leading-relaxed text-muted-foreground">
            Facility details, ratings &amp; community reviews synced with
            Firebase.
          </p>
        </div>
        <div className="space-y-1.5 rounded-xl border border-border bg-surface p-2.5 font-mono text-[9px] text-muted-foreground">
          <div className="flex justify-between">
            <span>Info Panel</span>
            <span className="text-highlight">Synced</span>
          </div>
          <div className="flex justify-between">
            <span>Platform</span>
            <span className="text-foreground">Android</span>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}

function MediWiseMockup({ accent }: { accent: string }) {
  return (
    <div className="bg-tech-grid-fine shadow-editorial flex items-center justify-center gap-4 rounded-2xl border border-border bg-chrome p-6 transition-colors sm:gap-6 sm:p-8">
      <PhoneFrame accent={accent} title="Patient View">
        <div className="flex items-center gap-2 rounded-xl border border-sky-400/30 bg-sky-400/10 p-2.5">
          <Calendar className="size-4 text-sky-400" aria-hidden="true" />
          <div>
            <p className="font-heading text-[11px] font-semibold text-foreground">
              Appointments
            </p>
            <p className="font-mono text-[9px] text-muted-foreground">
              Structured scheduling
            </p>
          </div>
        </div>
        <div className="space-y-1.5 rounded-xl border border-border bg-card/90 p-2.5">
          <div className="flex items-center gap-1.5 font-mono text-[9px] text-sky-300 uppercase">
            <FileText className="size-3" aria-hidden="true" />
            <span>Prescriptions</span>
          </div>
          <div className="h-2 w-full rounded bg-border/80" />
          <div className="h-2 w-4/5 rounded bg-border/60" />
        </div>
      </PhoneFrame>

      <PhoneFrame
        accent="#7C3AED"
        title="Doctor View"
        className="hidden sm:flex sm:translate-y-4"
      >
        <div className="flex items-center gap-2 rounded-xl border border-primary/35 bg-primary/10 p-2.5">
          <Stethoscope className="size-4 text-primary" aria-hidden="true" />
          <div>
            <p className="font-heading text-[11px] font-semibold text-foreground">
              Care Flows
            </p>
            <p className="font-mono text-[9px] text-muted-foreground">
              Patient interactions
            </p>
          </div>
        </div>
        <div className="space-y-1.5 rounded-xl border border-border bg-surface p-2.5">
          <div className="flex items-center justify-between font-mono text-[9px]">
            <span className="text-muted-foreground">Records</span>
            <span className="text-highlight">Accessible</span>
          </div>
          <div className="flex items-center justify-between font-mono text-[9px]">
            <span className="text-muted-foreground">Platform</span>
            <span className="text-foreground">Android</span>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}

function LatZioMockup({ accent }: { accent: string }) {
  return (
    <BrowserFrame url="latzio — social web application" accent={accent}>
      <div className="grid gap-3 sm:grid-cols-12">
        <div className="space-y-2 rounded-xl border border-border bg-surface p-3 sm:col-span-4">
          <div className="flex items-center gap-2">
            <span
              className="size-7 rounded-full border border-purple-400/50 bg-purple-500/20"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <div className="h-2 w-16 rounded bg-foreground/80" />
              <div className="h-1.5 w-10 rounded bg-muted-foreground/50" />
            </div>
          </div>
          <div className="space-y-1.5 pt-2 font-mono text-[10px] text-muted-foreground">
            <div className="rounded bg-card px-2 py-1 text-foreground">
              Feed
            </div>
            <div className="px-2 py-1">Profile</div>
            <div className="px-2 py-1">Connections</div>
          </div>
        </div>

        <div className="space-y-2.5 sm:col-span-8">
          <div className="space-y-2.5 rounded-xl border border-purple-400/25 bg-card/85 p-3.5">
            <div className="flex h-14 items-end rounded-lg border border-border/80 bg-gradient-to-br from-primary/20 via-surface to-accent/15 p-3">
              <span className="font-mono text-[10px] text-purple-200 uppercase">
                Social Feed Concept View
              </span>
            </div>
            <div className="flex items-center gap-4 text-muted-foreground">
              <Heart className="size-3.5 text-purple-400" aria-hidden="true" />
              <MessageSquare className="size-3.5" aria-hidden="true" />
              <span className="ml-auto font-mono text-[10px]">Web App</span>
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function LibraryMockup({ accent }: { accent: string }) {
  const rows = [
    { id: "BK-01", title: "Book Catalog Entry", state: "Indexed" },
    { id: "ST-02", title: "Student Record Record", state: "Active" },
    { id: "TX-03", title: "Issue / Return Flow", state: "Tracked" },
  ];

  return (
    <BrowserFrame url="python library_system.py" accent={accent}>
      <div className="space-y-3 font-mono text-xs">
        <div className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-muted-foreground">
          <Search className="size-3.5 text-accent" aria-hidden="true" />
          <span className="text-[11px]">
            search book_records &amp; student_ids...
          </span>
        </div>

        <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card/70">
          {rows.map((row) => (
            <div
              key={row.id}
              className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-[11px]"
            >
              <div className="flex items-center gap-2.5">
                <BookOpen className="size-3.5 text-accent" aria-hidden="true" />
                <span className="text-muted-foreground">{row.id}</span>
                <span className="font-sans text-xs text-foreground">
                  {row.title}
                </span>
              </div>
              <span className="rounded border border-accent/35 bg-accent/10 px-2 py-0.5 text-[10px] text-accent">
                {row.state}
              </span>
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

function InvoCretoMockup({ accent }: { accent: string }) {
  return (
    <BrowserFrame url="invocreto.com" accent={accent}>
      <div className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface px-4 py-3">
          <div className="space-y-0.5">
            <p className="font-mono text-[10px] tracking-[0.14em] text-highlight uppercase">
              Software Developer · Current Project
            </p>
            <p className="font-heading text-sm font-semibold text-foreground">
              Invocreto — Invoicing &amp; Business Software
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-highlight/35 bg-highlight/10 px-2.5 py-1 font-mono text-[10px] text-highlight uppercase">
            <span className="size-1.5 rounded-full bg-highlight" />
            Current
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { label: "UI & Frontend", value: "From Figma" },
            { label: "Company", value: "SharpSuite" },
            { label: "Exposure", value: "Microservices" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-border bg-card p-3.5"
            >
              <p className="font-mono text-[10px] text-muted-foreground uppercase">
                {item.label}
              </p>
              <p className="mt-1 truncate font-heading text-sm font-semibold text-foreground">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-highlight/25 bg-highlight/[0.06] p-3.5 font-mono text-[11px] text-muted-foreground">
          Built UI from Figma · API integration · Microservices backend
          exposure.
        </div>
      </div>
    </BrowserFrame>
  );
}

export function ProjectMockup({
  type,
  accent,
}: {
  type: ProjectMockupType;
  accent: string;
}) {
  switch (type) {
    case "invocreto":
      return <InvoCretoMockup accent={accent} />;
    case "volunteerconnect":
      return <VolunteerConnectMockup accent={accent} />;
    case "indiacorporates":
      return <IndiaCorporatesMockup accent={accent} />;
    case "restez":
      return <RestEZMockup accent={accent} />;
    case "mediwise":
      return <MediWiseMockup accent={accent} />;
    case "latzio":
      return <LatZioMockup accent={accent} />;
    case "library":
      return <LibraryMockup accent={accent} />;
  }
}
