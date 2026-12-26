"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/lib/site";

export default function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="border-t border-slate-200">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-question-${index}`;
        const panelId = `${baseId}-answer-${index}`;

        return (
          <div key={item.question} className="border-b border-slate-200">
            <h4>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="group flex w-full items-start justify-between gap-5 py-5 text-left sm:gap-8 sm:py-6"
              >
                <span className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-1 font-mono text-xs font-semibold tracking-[0.06em] text-slate-400"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1.02rem] font-semibold leading-snug tracking-[-0.005em] text-ink transition-colors group-hover:text-accent-700">
                    {item.question}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? "rotate-45 border-ink bg-ink text-white"
                      : "border-slate-300 text-ink group-hover:border-slate-500"
                  }`}
                >
                  <Plus className="h-4 w-4" strokeWidth={2.2} />
                </span>
              </button>
            </h4>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-6 sm:pl-9 sm:pr-14"
            >
              <p className="text-pretty text-[0.97rem] leading-[1.8] text-body">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
