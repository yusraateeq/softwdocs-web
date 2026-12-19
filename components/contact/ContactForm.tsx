"use client";

import React, { useMemo, useState } from "react";
import { Check, Copy, Mail, RotateCcw, Send } from "lucide-react";
import { EXPERTISE_ITEMS } from "@/data/services";
import { getVerifiedContactEmail } from "@/lib/constants";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [selectedArea, setSelectedArea] = useState<string>(
    EXPERTISE_ITEMS[0]?.title ?? "Software Engineering"
  );
  const [challenge, setChallenge] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const verifiedEmail = getVerifiedContactEmail();

  const formattedBrief = useMemo(() => {
    return [
      "SOFTWDOCS — ENGINEERING BRIEF",
      `Name: ${name.trim() || "Not provided"}`,
      `Email: ${email.trim() || "Not provided"}`,
      `Organization / Product: ${organization.trim() || "Not specified"}`,
      `Primary Discipline: ${selectedArea}`,
      "",
      "Problem & Intended Outcome:",
      challenge.trim() || "Not provided",
    ].join("\n");
  }, [name, email, organization, selectedArea, challenge]);

  const mailtoHref = verifiedEmail
    ? `mailto:${verifiedEmail}?subject=${encodeURIComponent(
        `Project Inquiry — ${selectedArea} (${organization.trim() || name.trim()})`
      )}&body=${encodeURIComponent(formattedBrief)}`
    : null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!challenge.trim() || challenge.trim().length < 15) {
      setError("Please describe your problem or goal (at least 15 characters).");
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          organization: organization.trim(),
          selectedArea,
          challenge: challenge.trim(),
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok || !data?.ok) {
        throw new Error(data?.error || "Could not send your message right now. Please try again.");
      }

      setSubmitted(true);
    } catch (err) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : "Could not send your message right now. Please try again.";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setOrganization("");
    setSelectedArea(EXPERTISE_ITEMS[0]?.title ?? "Software Engineering");
    setChallenge("");
    setError(null);
    setCopied(false);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <section
        aria-live="polite"
        className="contact-form-surface border border-[#D92D45]/35 bg-[#111317] p-6 sm:p-8 lg:p-10"
      >
        <div className="flex items-center gap-2.5">
          <span className="crimson-beacon h-2 w-2 rounded-full" aria-hidden="true" />
          <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
            Brief Sent
          </p>
        </div>

        <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#F5F5F5]">
          Your engineering brief has been sent
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#A1A1A1]">
          Thanks for reaching out. Your message was delivered to the SoftwDocs team and we&apos;ll review it shortly.
        </p>

        <pre className="mt-5 overflow-x-auto rounded-xl border border-white/10 bg-[#080808] p-4 text-xs leading-relaxed text-[#C5C5C5]">
          <code>{formattedBrief}</code>
        </pre>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {mailtoHref && (
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 border border-white/15 bg-[#121212] px-4 py-3 text-xs font-semibold text-[#E4E4E4] transition-colors hover:border-[#FF1724]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
            >
              <Mail aria-hidden="true" className="h-3.5 w-3.5" />
              Send a copy via email
            </a>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 border border-white/15 bg-[#121212] px-4 py-3 text-xs font-semibold text-[#E4E4E4] transition-colors hover:border-[#FF1724]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
          >
            {copied ? (
              <>
                <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#FF1724]" />
                Copied to clipboard
              </>
            ) : (
              <>
                <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                Copy brief
              </>
            )}
          </button>

          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-1.5 px-3 py-3 text-xs font-medium text-[#A1A1A1] transition-colors hover:text-white"
          >
            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
            Send another brief
          </button>
        </div>
      </section>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="contact-form-surface border border-[#25272D] bg-[#111317] p-6 sm:p-8 lg:p-10"
    >
      <div className="border-b border-white/[0.08] pb-5">
        <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
          Project Inquiry Form
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F5F5] sm:text-2xl">
          Share your engineering brief
        </h2>
      </div>

      <div className="mt-6 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5C5C5]"
            >
              Your Name <span className="text-[#FF1724]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ayesha Khan"
              className="mt-2 w-full rounded-lg border border-white/12 bg-[#101216] px-3.5 py-3 text-sm text-[#F5F5F5] placeholder:text-[#666666] transition focus:border-[#FF1724] focus:outline-none focus:ring-2 focus:ring-[#FF1724]/15"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5C5C5]"
            >
              Email Address <span className="text-[#FF1724]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="mt-2 w-full rounded-lg border border-white/12 bg-[#101216] px-3.5 py-3 text-sm text-[#F5F5F5] placeholder:text-[#666666] transition focus:border-[#FF1724] focus:outline-none focus:ring-2 focus:ring-[#FF1724]/15"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-org"
            className="block font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5C5C5]"
          >
            Organization / Product Name
          </label>
          <input
            id="contact-org"
            name="organization"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="e.g. Operations Team, SaaS Venture, Manufacturing Unit"
            className="mt-2 w-full rounded-lg border border-white/12 bg-[#101216] px-3.5 py-3 text-sm text-[#F5F5F5] placeholder:text-[#666666] transition focus:border-[#FF1724] focus:outline-none focus:ring-2 focus:ring-[#FF1724]/15"
          />
        </div>

        <div>
          <span className="block font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5C5C5]">
            Primary Discipline
          </span>
          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {EXPERTISE_ITEMS.map((item) => {
              const active = selectedArea === item.title;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedArea(item.title)}
                  aria-pressed={active}
                  className={`rounded-sm border px-3 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724] ${
                    active
                      ? "border-[#FF1724]/70 bg-[#FF1724]/10 text-[#F5F5F5]"
                      : "border-white/10 bg-[#101216] text-[#A1A1A1] hover:border-white/30 hover:text-[#F5F5F5]"
                  }`}
                >
                  <span className="mr-2 font-bold text-[#FF1724]">{item.number}</span>
                  {item.title}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-challenge"
            className="block font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5C5C5]"
          >
            Problem, Systems &amp; Intended Outcome <span className="text-[#FF1724]">*</span>
          </label>
          <textarea
            id="contact-challenge"
            name="challenge"
            required
            rows={5}
            value={challenge}
            onChange={(e) => setChallenge(e.target.value)}
            placeholder="Describe the workflow or system you want to build or modernize, existing tools involved, and any key constraints..."
            className="mt-2 w-full rounded-lg border border-white/12 bg-[#101216] px-3.5 py-3 text-sm leading-relaxed text-[#F5F5F5] placeholder:text-[#666666] transition focus:border-[#FF1724] focus:outline-none focus:ring-2 focus:ring-[#FF1724]/15"
          />
        </div>

        {error && (
          <p
            role="alert"
            className="border-l-2 border-[#FF1724] bg-[#FF1724]/10 px-3.5 py-2.5 text-xs font-medium text-[#FF9EA4]"
          >
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
          <p className="text-xs text-[#8A8A8A]">
            No spam. Your brief goes directly to the SoftwDocs team.
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="cta-button cta-button--primary crimson-gloss-surface specular-sweep inline-flex items-center gap-2 rounded-sm border border-[#FF7A82]/45 px-6 py-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? "Sending..." : "Submit Brief"}
            <Send aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </form>
  );
}
