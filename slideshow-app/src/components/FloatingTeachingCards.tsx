"use client";

import { motion, useReducedMotion } from "framer-motion";

interface FloatingCard {
  label: string;
  text: string;
}

export function FloatingTeachingCards({ cards }: { cards: FloatingCard[] }) {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 hidden lg:block">
      {cards.slice(0, 3).map((card, i) => {
        const placements = [
          "left-[8%] bottom-[8%]",
          "right-[7%] top-[20%]",
          "right-[13%] bottom-[12%]",
        ];
        return (
          <motion.div
            key={`${card.label}-${card.text}`}
            className={`floating-card absolute max-w-[15rem] rounded-3xl px-5 py-4 ${placements[i]}`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22, rotate: i === 1 ? 4 : -4 }}
            whileInView={reduce ? { opacity: 0.58 } : { opacity: 0.58, y: 0, rotate: i === 1 ? 3 : -3 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: reduce ? 0.15 : 0.75, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            animate={
              reduce
                ? undefined
                : {
                    y: [0, i === 1 ? 10 : -10, 0],
                    rotate: [i === 1 ? 3 : -3, i === 1 ? 1 : -1, i === 1 ? 3 : -3],
                  }
            }
          >
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em]" style={{ color: "var(--accent)" }}>
              {card.label}
            </p>
            <p className="mt-2 text-sm font-medium leading-snug text-ink-soft">{card.text}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
