"use client";

import { motion } from "framer-motion";
import { Download, GitBranch, ArrowDown } from "lucide-react";
import { Button } from "@/shared/ui/button";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white px-4 md:px-8 lg:px-16">
      {/* Background grid decoration */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,119,198,0.08),transparent)]" />

      <div className="mx-auto w-full max-w-4xl">
        {/* Greeting badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-slate-600 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            포트폴리오에 오신 것을 환영합니다
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl"
        >
          렌더링 속도{" "}
          <span className="relative inline-block">
            <span className="relative z-10 text-indigo-600">0.1초 단축</span>
            <span className="absolute bottom-1 left-0 -z-10 h-3 w-full bg-indigo-100" />
          </span>
          에<br />
          집착하는 프론트엔드 개발자{" "}
          <span className="text-slate-400">000</span>입니다.
        </motion.h1>

        {/* Sub description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-10 max-w-2xl text-lg text-slate-500 md:text-xl"
        >
          사용자 경험을 최우선으로 생각하며, 성능과 접근성을 동시에 추구하는
          개발자입니다. Next.js와 TypeScript로 확장 가능한 프로덕트를 만듭니다.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap gap-4"
        >
          <Button size="lg" asChild>
            <a href="/resume.pdf" download className="gap-2">
              <Download className="h-4 w-4" />
              이력서 다운로드 (PDF)
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="gap-2"
            >
              <GitBranch className="h-4 w-4" />
              GitHub 보기
            </a>
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown className="h-5 w-5 text-slate-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
