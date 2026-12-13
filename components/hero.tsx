"use client";

import { heroConfig } from "@/lib/config";
import { useReducedMotion } from "@/lib/motion";
import { ArrowDownRight } from "lucide-react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef, type ReactNode, type MouseEvent } from "react";

const ease = [0.23, 1, 0.32, 1] as const;

const fadeInUp = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const PARALLAX_INTENSITY = 20;

export function Hero({ hero = heroConfig }: { hero?: typeof heroConfig }): ReactNode {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;

    if (prefersReducedMotion || window.innerWidth < 850) return;

    const rect = sectionRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const offsetX = (e.clientX - centerX) / (rect.width / 2);
    const offsetY = (e.clientY - centerY) / (rect.height / 2);

    mouseX.set(offsetX * PARALLAX_INTENSITY);
    mouseY.set(offsetY * PARALLAX_INTENSITY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      className="flex flex-col relative"
      style={{ colorScheme: "light" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="absolute inset-0 min-[850px]:inset-2.5 bg-cover bg-center bg-no-repeat -z-10 rounded-br-4xl rounded-bl-4xl min-[850px]:scale-105"
        style={{
          backgroundImage: "url(/hero-lobby.webp)",
          x,
          y,
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 min-[850px]:inset-2.5 -z-10 bg-black/55 rounded-br-4xl rounded-bl-4xl min-[850px]:scale-105"
        aria-hidden="true"
      />

      <div className="flex items-start justify-center px-6 pt-64 pb-24 max-[850px]:pt-32 max-[850px]:pb-16">
        <motion.div
          className="flex flex-col items-center max-[850px]:items-start text-center max-[850px]:text-left max-w-6xl max-[850px]:w-full"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.15, delayChildren: 0.2 }}
        >
          <h1 className="text-6xl max-[850px]:text-5xl font-medium tracking-tight leading-[1.1] mb-6 text-white whitespace-nowrap max-[1150px]:whitespace-normal">
            <motion.span
              className="block"
              variants={fadeInUp}
              transition={{ duration: 0.8, ease }}
            >
              {hero.headline.line1}
            </motion.span>
            <motion.span
              className="block"
              variants={fadeInUp}
              transition={{ duration: 0.8, ease }}
            >
              {hero.headline.line2Prefix}{" "}
              <span className="italic text-accent">
                {hero.headline.accent}
              </span>
            </motion.span>
          </h1>

          <motion.p
            className="text-lg text-neutral-200 mb-8 max-w-2xl"
            variants={fadeInUp}
            transition={{ duration: 0.8, ease }}
          >
            {hero.subheadline}
          </motion.p>

          <motion.a
            href={hero.cta.href}
            className="group relative cursor-pointer inline-flex items-center max-[850px]:w-full"
            variants={fadeInUp}
            transition={{ duration: 0.8, ease }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="absolute right-0 inset-y-0 w-[calc(100%-2rem)] max-[850px]:w-full rounded-xl bg-accent" />
            <span className="relative z-10 px-6 py-3 rounded-xl bg-white text-neutral-900 font-medium max-[850px]:flex-1">
              {hero.cta.text}
            </span>
            <span className="relative -left-px z-10 w-11 h-11 rounded-xl flex items-center justify-center text-black">
              <ArrowDownRight className="w-5 h-5 transition-transform duration-300 group-hover:-rotate-45" />
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
