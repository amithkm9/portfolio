"use client";

import Counter from "@/components/ui/Counter";
import Frame from "@/components/ui/Frame";
import { Reveal, RevealText } from "@/components/ui/Reveal";
import { CONTAINER } from "@/components/ui/Section";
import { leadership } from "@/lib/site";

/**
 * A single beat between the stack and the close. No section number — it isn't
 * part of the technical narrative, it's the other half of the person.
 */
export default function Leadership() {
  return (
    <section className="relative overflow-hidden border-y border-line py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-2/3 opacity-70"
        style={{ background: "radial-gradient(ellipse at 10% 50%, var(--bloom-blue), transparent 62%)" }}
      />

      <div className={`relative ${CONTAINER}`}>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Frame label="Unité" caption="NCC · IAF" className="inline-block border border-line px-6 py-8 sm:px-8">
              <Counter
                value={leadership.count}
                className="display block text-[length:var(--text-mega)] leading-[0.8] text-text"
              />
              <p className="label mt-5 text-blue">Cadets Led</p>
            </Frame>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <RevealText
              as="h2"
              lines={["NCC CAPTAIN", "— INDIAN AIR FORCE"]}
              className="display text-[clamp(1.5rem,3.4vw,2.6rem)] text-text"
            />

            <Reveal delay={0.12}>
              <p className="mt-7 max-w-[54ch] text-base leading-relaxed text-muted">{leadership.detail}</p>
              <p className="label mt-6 text-dim">{leadership.unit}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
