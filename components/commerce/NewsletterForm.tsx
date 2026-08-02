"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/editorial/SectionHeader";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="bg-[var(--color-background)] px-6 py-16 md:px-12 md:py-24">
      <div className="mx-auto flex max-w-[507px] flex-col items-center">
        <SectionHeader
          align="center"
          eyebrow="Stay in the weekend"
          title="New drops, resort weekends, and quiet court notes."
        />
        <form
          className="mt-8 w-full max-w-[420px]"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <div className="flex border border-[var(--color-divider)] bg-[var(--color-background-secondary)]">
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Your email address"
              className="min-w-0 flex-1 bg-transparent px-[18px] py-3 font-[family-name:var(--font-body)] text-[14px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-disabled)] outline-none"
            />
            <Button type="submit" className="shrink-0 px-6">
              Subscribe
            </Button>
          </div>
          <p className="mt-2.5 text-center font-[family-name:var(--font-body)] text-[12px] text-[var(--color-text-muted)]">
            {submitted
              ? "Thanks — subscription capture is UI-only for now."
              : "No spam. Unsubscribe any time."}
          </p>
        </form>
      </div>
    </section>
  );
}
