"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect } from "react";
import Link from "next/link";

export function Hero() {

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20">
      {/* Dynamic Spotlight Background */}
      <div className="absolute inset-0 -z-10 opacity-10 bg-gradient-to-br from-primary via-background to-background" />

      <div className="absolute inset-0 -z-20 bg-grid-white/[0.02]" />

      <div className="container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-flex items-center space-x-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            <span>Available for new opportunities</span>
          </motion.div>

          <div className="space-y-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-sm font-bold uppercase tracking-[0.3em] text-muted-foreground"
            >
              Software Development Engineer (DevOps)
            </motion.h2>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-6xl font-black tracking-tighter sm:text-8xl lg:text-9xl"
            >
              <span className="inline-block bg-gradient-to-b from-foreground to-foreground/40 bg-clip-text text-transparent">
                AUTOMATING
              </span>
              <br />
              <span className="text-primary uppercase">Systems.</span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl md:text-2xl leading-relaxed"
          >
            I specialize in automating cloud-native infrastructures and optimizing CI/CD pipelines, 
            leveraging <span className="text-foreground font-semibold">Python</span>, 
            <span className="text-foreground font-semibold"> Terraform</span>, and <span className="text-foreground font-semibold">AWS</span> — while building <span className="text-foreground font-semibold">Gen AI Agents</span> and LLM evaluation frameworks for enterprise-grade solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0 pt-6"
          >
            <Link
              href="#projects"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-primary px-10 py-4 font-bold text-primary-foreground transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-2xl shadow-primary/20"
            >
              Explore Projects
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <div className="flex items-center space-x-4">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border-2 border-primary/20 bg-transparent px-10 py-4 font-bold text-primary transition-all hover:bg-primary/5 hover:border-primary/40"
              >
                Contact
              </Link>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border-2 border-foreground bg-foreground px-10 py-4 font-bold text-background transition-all hover:bg-foreground/90"
              >
                Resume
              </a>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
